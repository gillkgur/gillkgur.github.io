---
title: "Invoice Overdue"
summary: "A macro document, then a beacon twelve minutes later."
platform: BTLO
type: phishing
level: medium
sample: true
verdict: "True positive. Isolate the host."
tools: [CyberChef, oletools, Event Viewer, Wireshark]
techniques:
  - { id: T1566.001, name: Spearphishing attachment }
  - { id: T1059.001, name: PowerShell }
  - { id: T1053.005, name: Scheduled task }
  - { id: T1071.001, name: Web protocols }
timeline:
  - { time: "08:12", event: "Email with a macro document arrives" }
  - { time: "08:19", event: "User opens it and PowerShell starts" }
  - { time: "08:21", event: "A scheduled task gives persistence" }
  - { time: "08:24", event: "First beacon leaves the host" }
---

## Scenario

A finance employee reported that an invoice "did nothing" when opened. I was given the email, a set of Windows event logs and a packet capture, and asked to confirm whether the host was compromised.

## Start with the email

The display name said Accounts, but the sending domain was not one the company deals with, and SPF failed. The attachment was a `.docm`, so I checked it for macros without opening it in Word.

```bash
olevba invoice_4471.docm
```

`AutoOpen` launched PowerShell with an encoded command. I decoded it in CyberChef using From Base64, then Decode text as UTF-16LE.

## Confirm it ran

An email alone doesn't prove execution, so I moved to the logs and looked for Word as a parent process.

| Time | Event | Why it matters |
|---|---|---|
| 08:19 | Sysmon 1 | `winword.exe` started `powershell.exe` |
| 08:21 | Security 4698 | A scheduled task was created |
| 08:24 | Sysmon 3 | `powershell.exe` connected out |

## Follow the traffic

I filtered the capture on the address from the Sysmon event:

```
ip.addr == 203.0.113.40 && http.request
```

The requests repeated at a steady 60 seconds, which fits a beacon and not a person browsing.

## How I'd detect it next time

Alert when an Office application starts a script interpreter. It's rare in normal use, and it would have fired five minutes before the first beacon.

## What I'd do differently

I spent too long on the macro before checking whether it had run. Next time I'll confirm execution first, then go deep on the sample.
