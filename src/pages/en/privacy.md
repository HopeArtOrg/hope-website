---
layout: ../../layouts/reading-layout.astro
title: "Privacy Policy"
description: "Read the Privacy Policy for Hope:RE. Learn how the static website, optional analytics, and local desktop app handle data."
publishDate: 2026-12-16
---

**Last Updated:** December 16, 2026

This Privacy Policy explains how the **Hope Art** project ("we", "us") handles information in connection with the **Hope:RE** desktop application and the website at [https://hope-art.app](https://hope-art.app). Hope:RE is free, open-source software released under the MIT License.

## 1. Summary

- **Hope:RE desktop app:** runs locally on your device. It does not include telemetry, analytics, accounts, or usage reporting, and it does not send your artwork or usage data to us.
- **Website:** is a static site hosted on GitHub Pages. It has no accounts, login, contact forms, newsletter, comments, checkout, or payment processing.
- **Optional analytics:** GoatCounter loads only after you click "Accept analytics". It sets no cookies, and its script only stores an optional `skipgc` preference in `localStorage` if you use its `#toggle-goatcounter` hash opt-out. We load it with session tracking and automatic event binding disabled.
- **Local preferences:** your theme and analytics choice are stored only in your browser's `localStorage`.
- **No sale of data:** we do not sell, rent, or share personal information for advertising or marketing.

## 2. Information We Process

### Voluntary communications

If you email us, open a GitHub issue, or submit a pull request, we receive the information you choose to provide, such as your name, email address, GitHub username, message content, and any attachments. Public GitHub issues and pull requests are visible to everyone and are also processed by GitHub under GitHub's own terms and privacy statement. Please do not send sensitive personal information.

### Optional GoatCounter analytics

If you accept analytics in the consent banner or from "Cookie preferences" in the footer, your browser loads the GoatCounter script from `https://gc.zgo.at/count.js` and sends a page-view request to `https://noahtran.goatcounter.com/count`.

- **Provider:** GoatCounter.com, operated by Martin Tournoij (Ireland), with data stored on servers at Hetzner Online GmbH in Finland and Germany.
- **Data sent by the browser script:** page path, page title, referrer, screen width, query string, a bot-detection signal, and standard HTTP request metadata (IP address and user agent) that GoatCounter processes to derive aggregate browser, operating system, language, and approximate country.
- **Privacy settings:** we load the script only after consent and configure GoatCounter with no automatic page load, no event binding, and no session tracking (`no_session`). TODO(PRIVACY): Verify in the GoatCounter account that individual page-view collection remains disabled; this account-side setting cannot be confirmed from this repository.
- **Cookies and storage:** GoatCounter's public privacy policy states that GoatCounter sets no cookies and stores no analytics identifiers in your browser. Its script can set an optional local `skipgc` flag only if you manually visit a URL with the `#toggle-goatcounter` fragment after accepting analytics.
- **What is retained:** according to GoatCounter's public privacy documentation, GoatCounter stores aggregate counts and does not store IP addresses, full user-agent headers, or tracker IDs. Some data may remain in backups for up to 30 days. See [GoatCounter's privacy policy](https://www.goatcounter.com/help/privacy) for details.
- **Withdrawal:** rejecting or withdrawing consent stops future page-view requests and removes the script element on the current page. You can withdraw at any time using "Cookie preferences" in the footer.

### Browser local storage

The website stores two first-party preference keys in `localStorage`: `hope-theme` (selected color theme) and `hope-analytics-consent` (your analytics choice). GoatCounter may additionally set the optional `skipgc` key described in the Cookie Policy. These are functional preferences, not tracking identifiers. See the [Cookie Policy](/en/cookie-policy) for details and how to clear them.

### Hosting and third-party requests

- **GitHub Pages:** the site is hosted on GitHub Pages. GitHub may process technical information such as IP addresses, request headers, and logs to deliver and secure the service. We do not receive or control GitHub Pages server logs. See the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **GitHub API:** the landing page requests the public Hope:RE repository metadata from `api.github.com` to show a star count. GitHub receives the request and standard connection metadata.
- **YouTube embeds:** blog posts may embed videos using `youtube-nocookie.com` privacy-enhanced mode. Loading the embed contacts Google/YouTube and may transmit connection metadata such as your IP address; Google may also set or read storage when you play a video. See [Google's Privacy Policy](https://policies.google.com/privacy).
- **External links:** links to GitHub, Google Forms, social media, support pages, and author portfolios are only contacted when you open them. Their own privacy policies apply.
- **Downloads:** Hope:RE releases are distributed through GitHub Releases; GitHub processes download requests.

### Feedback form

The footer links to an external Google Form for feedback. We do not embed the form or receive data until you open it, and Google's terms and privacy policy apply to your use of Google Forms. Please do not include sensitive personal data.

## 3. How We Use Information

We use information only to:

- respond to questions, feedback, and contributions;
- maintain, secure, and improve the project and website;
- understand aggregate website traffic if you have accepted analytics; and
- comply with applicable legal obligations.

We do not sell, rent, or use personal information for advertising.

## 4. Legal Bases

Where data protection laws such as the GDPR or UK GDPR apply, we rely on: (a) our legitimate interests in responding to communications, maintaining the project, and protecting against abuse; (b) your consent for optional GoatCounter analytics, which you may withdraw at any time; and (c) legal obligations where applicable.

## 5. Retention

Voluntary correspondence and public repository contributions are kept as long as needed to handle the request or maintain the project's public history. Local preferences remain in your browser until you clear them. Analytics aggregates are retained according to the GoatCounter account settings, with backups potentially retained for up to 30 days as described in GoatCounter's public documentation.

## 6. Your Rights

Depending on your location, you may have rights to access, correct, delete, restrict, or object to processing of personal data, to data portability, to withdraw consent, and to lodge a complaint with your local supervisory authority. Because the website collects very little data and GoatCounter aggregates statistics without storing IP addresses or tracker IDs, we may not be able to identify individual analytics records. To make a request, email us at [trananhquan1009@gmail.com](mailto:trananhquan1009@gmail.com).

## 7. International Transfers

Our service providers (GitHub, GoatCounter, Google/YouTube) may process data in countries other than your own. Where required, transfers rely on the safeguards described by those providers. We do not control their infrastructure.

## 8. Children's Privacy

The website and software are not directed to children under 13. We do not knowingly collect personal information from children under 13 through the website. If you believe a child has sent us personal information, contact us and we will take steps to delete it. The applicable age threshold may be higher in some jurisdictions.

## 9. Changes to This Policy

We may update this Privacy Policy to reflect changes in our practices, providers, or legal requirements. We will post the revised version on this page with an updated date. Material changes will be highlighted on this page before or when they take effect.

## 10. Contact

- **Email:** [trananhquan1009@gmail.com](mailto:trananhquan1009@gmail.com)
- **Website:** [https://hope-art.app](https://hope-art.app)
- **Application source code:** [https://github.com/HopeArtOrg/hope-re](https://github.com/HopeArtOrg/hope-re)
- **Website source code:** [https://github.com/HopeArtOrg/hope-website](https://github.com/HopeArtOrg/hope-website)

## Open Items Requiring Verification

This policy reflects the current implementation and is not legal advice. The following items require confirmation from the project owner or legal counsel:

- TODO(BUSINESS): Add verified legal business name, registered address, and tax or registration details if required.
- TODO(LEGAL): Confirm governing law, jurisdiction, age threshold, data retention, and any required disclosures for the target jurisdictions.
- TODO(PRIVACY): Confirm the analytics legal basis, GoatCounter data processing terms, any international transfer safeguards for the target jurisdictions, and verify in the GoatCounter account that individual page-view collection remains disabled.
- TODO(COPYRIGHT): Verify provenance and licenses for demo samples, author photos, app screenshots, landing SVGs, and public logo and favicon assets.
