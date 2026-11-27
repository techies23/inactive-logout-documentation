---
title: Role-Based Settings
---

Role-based settings let you apply different rules to different WordPress roles.

Go to **Settings → Inactive Logout → Role Based**.

## Enable role rules

1. Check **Multi-Role Timeout**.
2. Choose the roles to configure.
3. Each role appears as a card with its own settings.
4. Save changes.

A **No role assigned** option is available for users without a WordPress role.

## Available free controls

For each role you can set:

- **Timeout** in minutes
- **Logout Redirect** URL or page
- **Disable** to exclude that role from idle logout
- **Multiple Logins** to opt that role into login-limit enforcement when the global toggle is enabled

Role cards also show whether idle logout is active and whether multiple-logins enforcement is enabled.

## Precedence

Role settings override the global idle timeout and the global login-limit toggle for users who match that role.

With Pro installed, user-based settings take precedence over role-based settings.

:::note[Pro extensions]

Pro adds per-role controls through the free settings shell, including:

- Numeric **Limit Logins** value
- Per-role login redirect
- Ability to disable browser-close logout for a role

Pro's **User Based** screen adds per-user cards and a frontend shortcode for self-service timeout controls.
:::
