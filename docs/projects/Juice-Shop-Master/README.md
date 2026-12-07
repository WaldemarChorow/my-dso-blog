OWASP Juice Shop – Pentest Challenge Write-ups

This repository collects solved security challenges from OWASP Juice Shop. Each solved challenge has its own detailed write-up in a dedicated folder, covering methodology, tools used, and risk assessment. This main README serves only as an overview and entry point.

⚠️ Note: The entire content of this documentation is for educational and training purposes only, as part of a controlled penetration testing exercise against the intentionally vulnerable OWASP Juice Shop. The techniques described must only be applied against your own or explicitly authorized test systems.

Table of Contents
Quickstart
Solved Challenges
Tools
Quickstart
Start OWASP Juice Shop locally or in the test environment.
Configure Burp Suite as a proxy between the browser and the target application.
Open the write-up for the challenge you're interested in below for full details.
Solved Challenges
Challenge	Category	Summary
Reset Bjoern's Password	Broken Authentication	Password reset via a guessable security question, answered using OSINT research.
Server-side XSS Protection	Cross-Site Scripting (XSS)	Persisted XSS via a nested-tag payload that bypasses a non-recursive server-side sanitizer.
Tools
Kali Linux (VM environment)
Burp Suite (Proxy, Repeater)
Standard web browser
Web search / OSINT research