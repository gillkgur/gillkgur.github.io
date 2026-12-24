---
title: "Exxtensity"
summary: "Checking suspicious browser extensions and finding the one that logs keystrokes."
kind: walkthrough
type: endpoint
platform: BTLO
level: easy
verdict: "True positive. The lab's copy of Privacy Badger was logging keystrokes."
tools: [Wireshark, ExtAnalysis, Registry Editor]
techniques:
  - { id: T1176.001, name: Browser extensions }
  - { id: T1056.001, name: Keylogging }
---

## Scenario

Browser extensions are a persistent mechanism to access victim's system. The company decided to check all of the browser extensions in use in the employees' devices to make sure they are not using any malicious browser extension. We have kept some of the suspicious extension in the Desktop. Please analyze them and report to us.

**Reading material:**

- [Preventing installation of browser extensions on Windows](https://cleanbrowsing.org/guides/prevent-installation-of-browser-extensions-add-ons-windows/)
- [Your first WebExtension](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Your_first_WebExtension)

## Investigation

### 1. What is the name of the subkey in the registry preventing installation of browser extensions in Google Chrome?

**Answer:** `ExtensionInstallBlacklist`

I pulled up the Registry Editor and went to **Software > Policies > Google > Chrome**, where there's a key for `ExtensionInstallBlacklist`.

### 2. Enable installation of browser extensions in Mozilla Firefox and install the extension 'Quote of the Day'. What is the log of the day?

**Answer:** `Climb the Leaderboard`

### 3. Employee's passwords were seen on network logs. It could be a malicious extension. Where are the key logs sent?

**Answer:** `113.62.33.199`

I looked through the `manifest.json` files for content scripts. Privacy Badger has them, specifically `utils.js`.

> **My thinking:** The `file:///*/*` pattern looks like it's injecting into local URLs.

### 4. What file has the malicious keylogger code?

**Answer:** `utils.js`

This is the content script I found in Privacy Badger in the last question.

### 5. Analyze the "AdBlock Plus" extension using ExtAnalysis. How many unique domains are found?

**Answer:** `80`

This one was pretty straightforward. I ran the Python file to start ExtAnalysis, then uploaded the `.xpi` file for AdBlock Plus in its interface. Once it loads, it gives you all the info.
