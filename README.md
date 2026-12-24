# Google Ads Managed Component

Find out more about Managed Components [here](https://blog.cloudflare.com/zaraz-open-source-managed-components-and-webcm/) for inspiration and motivation details.

[![Released under the Apache license.](https://img.shields.io/badge/license-apache-blue.svg)](./LICENSE)
[![PRs welcome!](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![code style: prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg?style=flat-square)](https://github.com/prettier/prettier)
[![All Contributors](https://img.shields.io/github/all-contributors/managed-components/snapchat?color=ee8449&style=flat-square)](#contributors)

## 🚀 Quickstart local dev environment

1. Make sure you're running node version >=18.
2. Install dependencies with `npm i`
3. Run unit test watcher with `npm run test:dev`

## ⚙️ Tool Settings

> Settings are used to configure the tool in a Component Manager config file

### Conversion ID `string` _required_

`conversionId` - Google Ads conversion tags help to build reports that show you what happens after a customer clicks on your ads.

### Enable Conversion Linker `boolean`

`conversionLinker` - Enables the conversion linker for this Google Ads component.

## 🧱 Fields Description

### Event Type `string` _required_

`event` the type of event can be one of:

- Conversion
- Remarketing

Its value will determine how Google Ads will process it.

### Label `string`

`label` - The Conversion Label identifies the specific conversion. [Learn more](https://support.google.com/google-ads/answer/6095821)

### Google Analytics Account `string` _required_

`gaAccount` - Enter your Google Analytics tracking ID to link to the conversion to your Google analytics account.

### Once-per-page `boolean`

`zrzOncePerPage` - Use to avoid firing tag more than once.

### Domains `string`

`domains` - Expects a comma separated list of domains to set up cross-domain measurement. [Learn more](https://developers.google.com/tag-platform/devguides/cross-domain)

### Custom fields

Any other field, such as `ecomm_prodid`, `ecomm_pagetype`, `ecomm_totalvalue` or `google_business_vertical` for dynamic remarketing, is sent in the `data` query parameter as `key=value;key=value`, the same way gtag.js sends event parameters. Fields named like a query parameter gtag.js sends outside `data` (for example `label`, `value`, `currency_code`, `oid`, `gclid` or consent parameters such as `gcd`) stay separate query parameters, as do `currency`, `transaction_id` and `items`. If an action already has a non-empty `data` field, its value is kept and the other custom fields are added after it.

## 📝 License

Licensed under the [Apache License](./LICENSE).

## 💜 Thanks

Thanks to everyone contributing in any manner for this repo and to everyone working on Open Source in general.

## Contributors ✨

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!
