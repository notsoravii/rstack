# Checklist, by OWASP Top 10:2025

Use this to notice what you skipped. Each line is something to try or look up.

**A01 Broken access control**
- Change an id in the address, the body and nested objects. Call admin routes as an ordinary user.
- Row-level rules: is there one for each table and each operation, and does the server key bypass them?
- Can the server be made to fetch an address you choose, including internal ones and cloud metadata? Redirects count.
- Do file downloads and signed links check the person, and do they expire?

**A02 Security misconfiguration**
- Debug mode, default accounts, open storage buckets, admin panels on the internet.
- CORS that echoes any origin together with credentials. Missing `Secure`, `HttpOnly`, `SameSite` on session cookies.

**A03 Software supply chain failures**
- Lockfile committed and used in CI. Packages that are unknown, new or look like others.
- CI actions pinned to a commit. Can a pull request from outside read secrets?

**A04 Cryptographic failures**
- Passwords with a slow hash made for them (Argon2id, scrypt, bcrypt). Tokens from a secure random source.
- Home-made encryption, fixed keys or nonces, comparing secrets with `==`.

**A05 Injection**
- Text joined into SQL, shell, HTML, templates, regular expressions, headers or logs.
- `innerHTML`, `dangerouslySetInnerHTML`, `eval`, `shell=True`, raw query helpers.

**A06 Insecure design**
- What can be done a thousand times: sign in, send a code, use a coupon, call something costly?
- Can a step be skipped, repeated or done with a negative amount?

**A07 Authentication failures**
- Reset links that are guessable, reusable or never expire. Sessions that survive a password change.
- OAuth: `state` checked, exact redirect address, email confirmed before accounts are linked.

**A08 Software or data integrity failures**
- Webhooks accepted without checking the signature. Updates downloaded without a check.
- Unsafe loading of data: `pickle`, `yaml.load`, native deserialisers.

**A09 Security logging and alerting failures**
- Would anybody notice a thousand failed sign-ins or a full export? Are secrets or personal data in the logs?

**A10 Mishandling of exceptional conditions**
- When a check throws or times out, is the answer "no"? What does an unexpected type or a huge input do?
- Do errors reveal queries, paths, versions or whether an account exists?

Source: https://owasp.org/Top10/2025/
