OWASP Juice Shop – Pentest Challenge Write-ups

This documentation collects solved security challenges from OWASP Juice Shop, including methodology, tools, and risk assessment. The goal is to practically explore and document common vulnerability classes (Broken Authentication, XSS, and others). One representative, fully solved challenge is documented per vulnerability category.

⚠️ Note: The entire content of this documentation is for educational and training purposes only, as part of a controlled penetration testing exercise against the intentionally vulnerable OWASP Juice Shop. The techniques described must only be applied against your own or explicitly authorized test systems.

Table of Contents
Quickstart
Broken Authentication
Reset Bjoern's Password
XSS
Server-side XSS Protection
Tools
Quickstart
Start OWASP Juice Shop locally or in the test environment (here reachable at http://10.0.2.4:3000).
Configure Burp Suite as a proxy between the browser and the target application.
Follow the individual challenges below — each includes the vulnerability, methodology, and payload used.
Successfully solved challenges are confirmed on the Score Board (/#/score-board) of the application.
Broken Authentication
Reset Bjoern's Password

Difficulty: ⭐⭐⭐⭐⭐
Objective: Reset the password of Bjoern's internal user account (bjoern@juice-sh.op) via the "Forgot Password" function using the original answer to his security question.

Vulnerability: Knowledge-based security question used as the sole factor for identity verification during password reset. The answer is discoverable through multi-step OSINT research combined with domain knowledge of historical German postal codes — Bjoern additionally obfuscated the answer, which raises the difficulty but does not fix the underlying weakness.

Steps:

Navigated to /#/forgot-password, entered the email bjoern@juice-sh.op
Displayed security question: "Your ZIP/postal code when you were a teenager?"
OSINT research revealed Bjoern's hometown: Uetersen, Germany
Tested the current ZIP code (25436) as the answer → incorrect
Further research into historical West German postal codes (prefix "W-", 1989–1993) revealed W-2082 → also incorrect in short form
Used the spelled-out variant West-2082 as the answer → correct
Set a new password → reset confirmed

Tools: Web search/OSINT, historical postal code research, standard web browser.

Risk: High — despite obfuscation, the security question remains based on static, researchable facts ("security through obscurity" is no substitute for real protection).

Recommendation: Eliminate knowledge-based security questions; replace with a time-limited one-time link via email and/or MFA.

XSS
Server-side XSS Protection

Difficulty: ⭐⭐⭐⭐
Objective: Perform a persisted XSS attack with the payload <iframe src="javascript:alert(xss)">, bypassing a server-side security mechanism.

Vulnerability: The server uses an outdated version of the sanitize-html library (v1.4.2), which performs only a single, non-recursive sanitization pass. After a disallowed tag is removed, the resulting output is not re-checked.

Steps:

Identified the Contact/Feedback form (/#/contact) as the target (data is persisted and sanitized server-side)
Entered the following payload in the Comment field: <<script>Foo</script>iframe src="javascript:alert(xss)">
The sanitizer removed <script>Foo</script> in a single pass, leaving the unsanitized payload <iframe src="javascript:alert(xss)"> intact
Submitted the feedback
Visited /#/about → alert from the Customer Feedback slideshow confirmed execution
Visited /#/administration → a second alert from the feedback table confirmed persistence

Tools: Standard web browser (payload construction only, no request tampering required).

Risk: High — persisted code execution, including in the context of administrative users.

Recommendation: Upgrade the sanitize-html library; apply sanitization repeatedly/recursively until the output no longer changes; additionally enforce a strict Content Security Policy as a defense-in-depth layer.

Tools
Kali Linux (VM environment)
Burp Suite (Proxy, Repeater)
Standard web browser
Web search / OSINT research