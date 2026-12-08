# Reset Bjoern's Password

**Category:** Broken Authentication
**Difficulty:** ⭐⭐⭐⭐⭐

> ⚠️ For educational/training purposes only, against the intentionally vulnerable OWASP Juice Shop.

LINK to LOOM Video:
https://www.loom.com/share/5f13771d35d34dc79f8a6bbff19670a5

**Objective:** Reset the password of Bjoern's internal user account (`bjoern@juice-sh.op`) via the "Forgot Password" function using the original answer to his security question.

**Vulnerability:** Knowledge-based security question used as the sole factor for identity verification during password reset. The answer is discoverable through multi-step OSINT research combined with domain knowledge of historical German postal codes — Bjoern additionally obfuscated the answer, which raises the difficulty but does not fix the underlying weakness.

**Steps:**
1. Navigated to `/#/forgot-password`, entered the email `bjoern@juice-sh.op`
2. Displayed security question: *"Your ZIP/postal code when you were a teenager?"*
3. OSINT research revealed Bjoern's hometown: Uetersen, Germany
4. Tested the current ZIP code (`25436`) as the answer → incorrect
5. Further research into historical West German postal codes (prefix "W-", 1989–1993) revealed `W-2082` → also incorrect in short form
6. Used the spelled-out variant **`West-2082`** as the answer → correct
7. Set a new password → reset confirmed

**Tools:** Web search/OSINT, historical postal code research, standard web browser.

**Risk:** High — despite obfuscation, the security question remains based on static, researchable facts ("security through obscurity" is no substitute for real protection).

**Dangers of this vulnerability class:** Broken authentication mechanisms allow an attacker to take over a user account without ever knowing the real password — identity verification is reduced to information that is often publicly available or guessable (birthdates, pet names, hometowns, answers shared in interviews or social media). Unlike a brute-forced password, a knowledge-based answer usually cannot be rotated or strengthened easily, and many users reuse the same answers across multiple services.

**Broader consequences of being susceptible:** A successful account takeover can cascade far beyond the single account: access to stored personal/payment data, impersonation of the victim toward other users or customers, use of the compromised account as a pivot point for further attacks (e.g. if the account has administrative privileges, as with Bjoern's), reputational damage, and potential regulatory consequences (e.g. GDPR) if customer data is exposed as a result. Because recovery flows are often treated as a "side feature," they are frequently under-tested and become a weaker link than the primary login itself.

**Recommendation:** Eliminate knowledge-based security questions; replace with a time-limited one-time link via email and/or MFA.
