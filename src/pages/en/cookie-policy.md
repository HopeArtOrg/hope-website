---
layout: ../../layouts/reading-layout.astro
title: "Cookie Policy"
description: "Cookie Policy for hope-art.app. Learn which local storage keys the site uses, how optional GoatCounter analytics works, and how to accept, reject, or withdraw consent."
publishDate: 2026-12-16
---

**Last Updated:** December 16, 2026

This Cookie Policy explains the cookies and browser storage used by the static website at [https://hope-art.app](https://hope-art.app). It should be read together with our [Privacy Policy](/en/privacy).

## 1. Summary

- The website does **not** set first-party cookies.
- We do **not** use advertising cookies, marketing pixels, cross-site trackers, session recording, or social media cookies.
- The only optional analytics service is **GoatCounter**, and it loads **only after you click "Accept analytics"**.
- The site stores two first-party functional preferences in `localStorage`: `hope-theme` and `hope-analytics-consent`. GoatCounter's script may additionally set an optional `skipgc` key only if you use its `#toggle-goatcounter` hash opt-out after accepting analytics. None of these keys is a tracking identifier.

## 2. Browser Storage We Use

| Key                      | Category                | Purpose                                                                                                                | Values                       | Retention                     |
| ------------------------ | ----------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ----------------------------- |
| `hope-theme`             | Functional / preference | Remembers your selected color theme so the page does not flash the wrong theme                                         | `light`, `dark`, or `system` | Until cleared in your browser |
| `hope-analytics-consent` | Functional / preference | Remembers whether you accepted or rejected optional analytics                                                          | `granted` or `denied`        | Until cleared in your browser |
| `skipgc`                 | Optional functional     | Set by GoatCounter's script only if you manually open a URL containing `#toggle-goatcounter` after accepting analytics | `t`                          | Until cleared in your browser |

We do not use `sessionStorage`. Clearing site data in your browser removes these keys; deleting `hope-analytics-consent` will cause the consent banner to appear again on your next visit.

## 3. Optional Analytics: GoatCounter

GoatCounter is a privacy-focused, cookie-free analytics service. When you accept analytics:

- your browser loads the script from `https://gc.zgo.at/count.js`;
- the script sends a single page-view request to `https://noahtran.goatcounter.com/count` containing the page path, page title, referrer, screen width, query string, a bot signal, and standard request metadata (IP address and user agent) that GoatCounter processes into aggregate browser, operating system, language, and approximate country statistics;
- we configure it with no automatic page load, no event binding, and no session tracking (`no_session`). TODO(PRIVACY): Verify in the GoatCounter account that individual page-view collection remains disabled; this account-side setting cannot be confirmed from this repository;
- according to GoatCounter's public privacy policy, GoatCounter sets no cookies and stores no analytics identifiers in your browser (its script can set the optional `skipgc` opt-out key described above), and it does not store IP addresses, full user-agent headers, or tracker IDs;
- aggregate data is stored by GoatCounter.com (operated by Martin Tournoij, Ireland) on Hetzner Online GmbH servers in Finland and Germany, with backups potentially retained for up to 30 days as described in [GoatCounter's privacy policy](https://www.goatcounter.com/help/privacy).

If you reject analytics, the GoatCounter script is not loaded. If you withdraw consent later, the script is removed and future page-view requests are disabled on the current page; future page loads will not load analytics unless you opt in again. GoatCounter has no access to your device beyond this request and does not receive any information from the Hope:RE desktop app.

## 4. How to Accept, Reject, or Withdraw

Use the consent banner shown on your first visit, or open **"Cookie preferences"** in the footer at any time. The banner has equally prominent **"Accept analytics"** and **"Reject non-essential"** buttons, and rejecting analytics does not reduce website functionality.

You can also block or delete site storage in your browser settings. Blocking storage may reset your theme preference and cause the consent banner to appear again, but the website remains usable.

## 5. Third-Party Services and Embeds

- **Hosting:** GitHub Pages delivers the site and may process technical request data under the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **GitHub API:** the landing page requests public repository metadata from `api.github.com`; GitHub receives standard connection metadata.
- **YouTube:** blog video embeds use `youtube-nocookie.com` privacy-enhanced mode. Loading an embed contacts Google/YouTube and may transmit connection data such as your IP address; Google may set or read storage when you play a video. See [Google's Privacy Policy](https://policies.google.com/privacy).
- **External links:** links to Google Forms, GitHub, social media, support pages, and author portfolios are only contacted when you click them; those sites may set their own cookies or storage under their own policies.

## 6. Changes and Contact

We will update this page if our storage or third-party practices change, with a new "Last Updated" date. Questions can be sent to [trananhquan1009@gmail.com](mailto:trananhquan1009@gmail.com).

- **Website:** [https://hope-art.app](https://hope-art.app)
- **Application source code:** [https://github.com/HopeArtOrg/hope-re](https://github.com/HopeArtOrg/hope-re)
- **Website source code:** [https://github.com/HopeArtOrg/hope-website](https://github.com/HopeArtOrg/hope-website)

## Open Items Requiring Verification

This policy reflects the current implementation and is not legal advice. The following items require confirmation from the project owner or legal counsel:

- TODO(BUSINESS): Add verified legal business name, registered address, and tax or registration details if required.
- TODO(LEGAL): Confirm governing law, jurisdiction, age threshold, data retention, and any required disclosures for the target jurisdictions.
- TODO(PRIVACY): Confirm the analytics legal basis, GoatCounter data processing terms, any international transfer safeguards for the target jurisdictions, and verify in the GoatCounter account that individual page-view collection remains disabled.
