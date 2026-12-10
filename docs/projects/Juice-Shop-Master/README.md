# OWASP Juice Shop – Pentest Challenge Write-ups

This repository collects solved security challenges from OWASP Juice Shop. Each solved challenge has its own detailed write-up in a dedicated folder, covering methodology, tools used, and risk assessment. This main README serves only as an overview and entry point.

:::warning[Educational use only]

The entire content of this documentation is for educational and training purposes only, as part of a controlled penetration testing exercise against the intentionally vulnerable OWASP Juice Shop. The techniques described must only be applied against your own or explicitly authorized test systems.

:::

## Table of Contents

- [Prerequisites](#prerequisites)
- [Quickstart](#quickstart)
- [Solved Challenges](#solved-challenges)
- [Tools](#tools)

## Prerequisites

:::info

- A running OWASP Juice Shop instance (local or in an authorized test environment)
- Kali Linux VM or a comparable testing environment
- Burp Suite and a standard web browser

:::

## Quickstart

1. Start OWASP Juice Shop locally or in the test environment.
2. Configure Burp Suite as a proxy between the browser and the target application.
3. Open the write-up for the challenge you're interested in below for full details.

## Solved Challenges

| Challenge | Category | Summary |
|---|---|---|
| [Reset Bjoern's Password](./Reset-Bjoerns-Password/README.md) | Broken Authentication | Password reset via a guessable security question, answered using OSINT research. |
| [Server-side XSS Protection](./Server-side-XSS-Protection/README.md) | Cross-Site Scripting (XSS) | Persisted XSS via a nested-tag payload that bypasses a non-recursive server-side sanitizer. |

## Tools

- **Kali Linux** (VM environment)
- **Burp Suite** (Proxy, Repeater)
- Standard web browser
- Web search / OSINT research
