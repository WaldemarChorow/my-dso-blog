# Server-side XSS Protection

**Category:** Cross-Site Scripting (XSS)
**Difficulty:** ⭐⭐⭐⭐

> ⚠️ For educational/training purposes only, against the intentionally vulnerable OWASP Juice Shop.

LINK to LOOM Video:
https://www.loom.com/share/9a3f8b333053412a92a1d1d8d2ec1b9c

**Objective:** Perform a persisted XSS attack with the payload `<iframe src="javascript:alert(`xss`)">`, bypassing a server-side security mechanism.

**Vulnerability:** The server uses an outdated version of the `sanitize-html` library (v1.4.2), which performs only a single, non-recursive sanitization pass. After a disallowed tag is removed, the resulting output is not re-checked.

**Steps:**

1. Identified the Contact/Feedback form (`/#/contact`, `POST /api/Feedbacks/`) as a candidate target, since submitted comments are persisted in the database and are displayed back to all users later (`/#/about`, `/#/administration`) — a prerequisite for *persisted* XSS.
2. Intercepted the feedback submission with Burp Suite to inspect the raw request/response pair instead of only relying on what the frontend displayed.
3. Sent a baseline probe payload `<script>test</script>` as the comment. The `201 Created` response returned `"comment":" (anonymous)"` — the entire tag, including its enclosed content, was stripped. Nothing of `<script>test</script>` survived.
4. Sent the actual target payload `<iframe src="javascript:alert(`xss`)">` on its own as a second probe. The response again returned `"comment":" (anonymous)"` — fully stripped as well.
5. **Deduction from these two observations:** the server-side sanitizer recognizes a tag's opening and closing markers (or, for a self-closing-style tag like `<iframe ...>`, up to the next `>`), and deletes everything from the opening marker to the closing marker as a single block in one pass. Crucially, it does not re-scan the resulting (concatenated) string afterwards for newly-formed tags — a classic non-recursive sanitizer flaw.
6. **Constructing the bypass from that deduction:** since a `<script>...</script>` block is reliably recognized and deleted as a whole, it can be used as "scaffolding" placed *inside* the target tag. Splitting the intended payload `<iframe src="javascript:alert(`xss`)">` right after its leading `<` and inserting a disposable `<script>...</script>` block at that exact point yields:
   `<<script>Foo</script>iframe src="javascript:alert(`xss`)">`
   (the content between `<script>` and `</script>` — here `Foo` — is arbitrary and irrelevant, as confirmed by step 3; only the tag boundaries matter to the sanitizer.)
7. Submitted this crafted payload as the comment via Burp. The sanitizer located and removed only the `<script>Foo</script>` portion in its single pass; the leading `<` and the trailing `iframe src="javascript:alert(`xss`)">` were concatenated back together, reconstituting `<iframe src="javascript:alert(`xss`)">` — a tag the sanitizer never evaluated as such, because at scan time it did not yet exist in that form.
8. Verified in the response that the `comment` field now contained the unmodified `<iframe src="javascript:alert(`xss`)">` tag.
9. Visited `/#/about` → alert from the Customer Feedback slideshow confirmed execution.
10. Visited `/#/administration` → a second alert from the feedback table confirmed persistence and execution in an administrative context.

**Tools:** Burp Suite (Repeater, to isolate and compare request/response pairs for each probe payload), standard web browser (final verification of execution).

**Risk:** High — persisted code execution, including in the context of administrative users.

**Dangers of this vulnerability class:** Persisted (stored) XSS means the malicious script is saved on the server and automatically executes in the browser of every user who later views the affected page — no interaction or social engineering is required beyond the initial, one-time injection. Because it runs in the victim's authenticated browser session, it inherits that user's privileges and can read or manipulate anything the page itself can access (cookies, session tokens, DOM content, form data).

**Broader consequences of being susceptible:** A stored XSS payload can be used to hijack sessions (session token/cookie theft), perform actions on behalf of the victim (e.g. placing orders, changing account details), deface or manipulate displayed content, redirect users to phishing pages, or — as demonstrated here by the second alert firing on `/#/administration` — specifically target administrators to escalate from a low-privilege foothold to full administrative compromise of the application. Since the payload persists in the database, the impact is not a one-off event but recurs for every subsequent visitor until the stored data is cleaned, making stored XSS one of the most severe XSS variants in terms of blast radius and duration.

**Recommendation:** Upgrade the sanitize-html library; apply sanitization repeatedly/recursively until the output no longer changes; additionally enforce a strict Content Security Policy as a defense-in-depth layer.
