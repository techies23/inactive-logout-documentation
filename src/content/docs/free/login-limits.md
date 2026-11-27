---
title: Login Limits
---

Login Limits controls how many simultaneous sessions an account can have. It is available in the free plugin as of 3.7.0 and is configured under **Settings → Inactive Logout → Login Limits**.

## Enable enforcement

Check **Prevent Multiple Logins** to turn on enforcement. It is off by default.

Role-based settings can override this global setting. A matching role setting with **Multiple Logins** checked enforces limits for that role; an unchecked role is exempt. Per-user overrides and numeric limits per role are Pro features.

## When the login limit is reached

Choose one of three modes:

- **Logout Oldest** destroys the oldest sessions until the account is under the configured limit.
- **Logout All** ends every other active session for that account. The numeric limit field is hidden for this mode because it does not use the limit value.
- **Block New** refuses the new login when the account already has the configured number of active sessions.

The default numerical limit is 1 if no value has been saved.

## Login Limit field

The **Login Limit** field is the number of active sessions an account can have at the same time. It applies to **Logout Oldest** and **Block New**.

:::tip[Pro extension]

Pro extends this area with per-role and per-user numeric limits, custom blocked-login messages, email alerts, account locks, and self-service unlock.
:::

## Developer hooks

The free Login Limits tab fires `ina_login_limits_concurrent_settings` so Pro can render its own fields in the same settings section. The enforcer also exposes hooks such as:

- `ina_concurrent_login_enabled`
- `ina_concurrent_login_allow_user`
- `ina_concurrent_login_limit_for_user`
- `ina_concurrent_login_blocked`
- `ina_concurrent_blocked_message`
- `ina_concurrent_blocked_title`

These hooks let add-ons change enforcement without duplicating the free settings UI.
