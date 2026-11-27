---
title: Getting Started
description: User documentation for the free Inactive Logout plugin and Inactive Logout Pro.
---

![Inactive Logout](https://ps.w.org/inactive-logout/assets/banner-1544x500.png?rev=3133765)


Inactive Logout helps protect WordPress accounts from abandoned sessions and credential sharing. The free plugin handles idle logout, login limits, redirects, session lengths, role-based rules, and the sortable **Last Active** user column. Inactive Logout Pro adds deeper tracking, cross-browser session sync, per-user controls, forced logouts, and advanced admin tools.

## Requirements

- WordPress 6.6 or newer
- PHP 7.4 or newer
- For Pro: the free plugin at 3.7.0 or newer, Pro 2.15.0 or newer, and an active license

## Quick start

1. Install and activate **Inactive Logout**.
2. Go to **Settings → Inactive Logout**. On multisite, use **Network Admin → Settings → Inactive Logout** to override settings for all sites.
3. Review the defaults. Idle logout is active with a **15-minute** idle timeout.
4. Adjust idle timeout, session lengths, login limits, redirects, and role-based rules.
5. Save changes.

:::note[Using Pro?]

Update both plugins together. Older Pro versions are deliberately gated out of the current settings views until Pro is updated.
:::

## Free plugin

The free plugin includes:

- [Idle logout and warning modes](/free/idle-logout/)
- [Login and Remember Me session lengths](/free/session-lengths/)
- [Login Limits with Logout Oldest, Logout All, and Block New](/free/login-limits/)
- [Logout redirects](/free/redirects/)
- [Role-based rules and exclusions](/free/role-based-settings/)
- A sortable **Last Active** column on the WordPress Users screen
- Optional idle and manual logout toast notifications

Start with [Installation](/free/getting-started/).

## Pro plugin

Inactive Logout Pro extends the free plugin with:

- Session sync across tabs and browsers
- Browser-close logout with a configurable timer
- Full user activity and session history with filtering, export, print, and bulk logout
- Mini Track Sessions panel and dashboard widget
- Per-user overrides, per-role/per-user login limits, and frontend shortcodes
- Account locks, email alerts, and self-service unlock
- Modal customizer, scheduled logout, import/export settings, logs, and WP-CLI commands

See [Pro Features](/pro/features/) and [Pro Requirements](/pro/requirements/).

## Shortcodes

Both shortcodes require Pro:

- [User Controls](/shortcodes/user_control/)
- [User Login History](/shortcodes/user_login_history/)

:::caution[Version compatibility]

As of free 3.7.0 / Pro 2.15.0, **Login Limits** and **Last Active** are owned by the free plugin. Pro extends them through hooks instead of rendering its own duplicate controls. The removed `ina_change_login_exp_time` filter has been replaced by the Session Length settings page.
:::
