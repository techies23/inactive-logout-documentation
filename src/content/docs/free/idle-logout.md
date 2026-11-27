---
title: Idle Logout
---

Idle logout ends a logged-in user's WordPress session after a period of inactivity. It applies in wp-admin and on the front end.

## Idle Timeout

Go to **Settings → Inactive Logout → Idle Logout Settings** and set **Idle Timeout** in minutes. The allowed range is 1–1440 minutes, and the default is 15 minutes.

When role-based settings are enabled, the timeout configured for the user's role takes precedence.

## Countdown behavior

The plugin can warn users before ending the session:

- **Countdown popup** shows a modal with a countdown before logout.
- **Timeout Countdown Period** controls the grace period in seconds. If left empty or set to 0, it uses 10 seconds.
- **Disable Timeout Countdown** skips the grace period and logs the user out as soon as the idle timeout is reached.
- **Enable Countdown?**, labeled `ina_enable_debugger` in settings, shows a bottom-bar countdown in wp-admin and on the front end.

## Warning messages

You can customize:

- Idle message content
- Session logout message
- Warning message content for wake-up mode
- Popup heading and button text under the popup localization settings

The wake-up message supports the `{wakup_timout}` placeholder, which is replaced with the configured idle timeout in minutes.

## Wake-Up Mode

Enable **Show Popup Message Only** to display the warning without logging the user out. This is useful for reminders on shared or kiosk-style screens.

Use **Show Popup Behaviour** to choose who sees the wake-up popup:

- **Only to Authenticated Users**
- **To all Users (Non Authenticated users as well)**

Logged-out visitors only see the popup when Wake-Up Mode is enabled and behaviour is set to all users. No logout occurs for logged-out visitors.

## Exclusions

Use [role-based settings](/free/role-based-settings/) to disable idle logout for specific roles. Pro also supports disabling idle logout on selected pages, post types, and mobile devices.

## Multisite

In Network Admin, enable **Override for all sites** to apply the configured idle settings across the network.
