Challenge: Reset Bjoern's Password ⭐⭐⭐⭐⭐ (Category: Broken Authentication)

Objective: Reset the password of Bjoern's internal user account (bjoern@juice-sh.op) via the "Forgot Password" function using the original answer to his security question.

Vulnerability: Knowledge-based security question used as the sole factor for identity verification during password reset. The answer is discoverable through multi-step OSINT research combined with domain knowledge of historical German postal codes — Bjoern additionally "obfuscated" the answer, which raises the difficulty but does not fix the underlying weakness.

Steps:

1. Navigated to http://10.0.2.4:3000/#/forgot-password
2. Entered target email: bjoern@juice-sh.op
3. Displayed security question: "Your ZIP/postal code when you were a teenager?"
4. OSINT research on Bjoern Kimminich revealed his hometown: Uetersen, Germany
5. Tested the current ZIP code of Uetersen (25436) as the answer → incorrect
6. Further research via Google search "Postleitzahl Uetersen 1990" revealed the old ZIP code of Uetersen: W-2082 → also incorrect as a plain numeric/short form
7. Used the spelled-out variant as the answer: West-2082 → correct
8. Set new password, reset confirmed successful

Tools: Web search/OSINT (e.g. Google, Facebook), hometown lookup, standard web browser.

Risk Rating: High
Despite the user's additional obfuscation, the security question is ultimately based on publicly researchable, static personal facts (place of birth/residence during youth). A motivated attacker with patience and knowledge of historical data formats can bypass this safeguard. This also demonstrates that "security through obscurity" (an unusual answer format) is no substitute for genuine security.

Recommendations:

- Eliminate knowledge-based security questions as a password reset mechanism entirely
- Replace with a time-limited one-time link via email and/or MFA (TOTP, WebAuthn)
- If security questions are unavoidable: use dynamic, self-chosen questions instead of a fixed question catalog, combined with rate limiting and an additional factor