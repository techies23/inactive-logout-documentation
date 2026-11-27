---
title: Pro Requirements
---

Inactive Logout Pro is the paid add-on to the free Inactive Logout plugin. It does not run standalone.

## Required versions

- WordPress 6.6 or newer
- PHP 7.4 or newer
- Free Inactive Logout 3.7.0 or newer
- An active Pro license

:::caution[Keep both plugins updated]

Free 3.7.0 and Pro 2.15.0 ship together as a compatible pair:

- Login Limits, concurrent login modes, and the Last Active column are owned by the free plugin.
- Pro migrates legacy login-limit settings once and then extends the free enforcer through hooks.
- Pro no longer renders duplicate Login Limits controls.
- Compatible Pro installs own the Track Sessions tab. Free shows a preview/upgrade tab when Pro is not active or compatible.
:::

If Pro is active but older than 2.15.0, the free plugin keeps outdated Pro integrations out of the settings views and shows an update notice. The Pro plugin is not deactivated, but its views are skipped until it is updated.
