Challenge: Server-side XSS Protection ⭐⭐⭐⭐ (Category: XSS)

Objective: Perform a persisted XSS attack with <iframe src="javascript:alert(`xss`)"> 
bypassing a server-side security mechanism.

Vulnerability: The server uses an outdated version of the sanitize-html library 
(v1.4.2) to sanitize user input before persisting it. This version performs only 
a single, non-recursive sanitization pass — it removes disallowed tags once but 
does not re-check the resulting output for newly-formed malicious markup.

Steps:
1. Navigated to the Contact Us page (/#/contact)
2. Submitted the following payload in the Comment field:
   <<script>Foo</script>iframe src="javascript:alert(`xss`)">
3. Selected a rating and submitted the feedback
4. The sanitizer removed the <script>Foo</script> block in a single pass, leaving 
   the remaining markup reassembled into a valid, unsanitized tag: 
   <iframe src="javascript:alert(`xss`)">
5. Visited /#/about — the stored payload executed, confirmed by a JavaScript 
   alert box from the Customer Feedback slideshow
6. Visited /#/administration — a second alert confirmed the payload also 
   executed from the admin feedback table (proving persistence across contexts)

Tools: Standard web browser (no Burp Suite required — exploitation via the 
standard UI input field).

Risk Rating: High! Persisted XSS allows arbitrary JavaScript execution in the 
browser context of any user (including administrators) who views the affected 
page, enabling session hijacking, credential theft, or further attacks.

Recommendations:
- Upgrade sanitize-html to a current, patched version
- Apply sanitization repeatedly/recursively until the output no longer changes, 
  or use a sanitizer with built-in recursive/iterative processing
- Apply defense in depth: output encoding at render time in addition to input 
  sanitization
- Enforce a strict Content Security Policy (CSP) as an additional mitigation 
  layer against XSS execution