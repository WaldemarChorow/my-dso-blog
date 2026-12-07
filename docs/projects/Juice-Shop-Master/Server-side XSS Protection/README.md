XSS
Server-side XSS Protection

Category: Cross-Site Scripting (XSS)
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

Dangers of this vulnerability class: Persisted (stored) XSS means the malicious script is saved on the server and automatically executes in the browser of every user who later views the affected page — no interaction or social engineering is required beyond the initial, one-time injection. Because it runs in the victim's authenticated browser session, it inherits that user's privileges and can read or manipulate anything the page itself can access (cookies, session tokens, DOM content, form data).

Broader consequences of being susceptible: A stored XSS payload can be used to hijack sessions (session token/cookie theft), perform actions on behalf of the victim (e.g. placing orders, changing account details), deface or manipulate displayed content, redirect users to phishing pages, or — as demonstrated here by the second alert firing on /#/administration — specifically target administrators to escalate from a low-privilege foothold to full administrative compromise of the application. Since the payload persists in the database, the impact is not a one-off event but recurs for every subsequent visitor until the stored data is cleaned, making stored XSS one of the most severe XSS variants in terms of blast radius and duration.

Recommendation: Upgrade the sanitize-html library; apply sanitization repeatedly/recursively until the output no longer changes; additionally enforce a strict Content Security Policy as a defense-in-depth layer.