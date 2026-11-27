---
title: Installation
---

## Install the free plugin

1. In WordPress, go to **Plugins → Add New** and search for **Inactive Logout**, or upload the plugin ZIP.
2. Activate the plugin.
3. Go to **Settings → Inactive Logout**.
4. On multisite, go to **Network Admin → Settings → Inactive Logout** if you want one configuration to apply across the network.

## What happens after activation

Idle logout is active immediately. The default idle timeout is **15 minutes**, and default warning, wake-up, and post-logout messages are seeded on activation. You do not have to set a timeout before the plugin starts working.

If you do not want automatic logout, either increase the timeout, disable idle logout for a role, or enable **Show Popup Message Only** so the plugin shows a reminder without ending the session.

## Recommended first-time setup

1. Set **Idle Timeout** to the number of minutes your security policy requires. The allowed range is 1–1440 minutes.
2. Choose the warning behavior:
   - Keep the countdown popup for a graceful warning.
   - Set the countdown period, which defaults to 10 seconds.
   - Check **Disable Timeout Countdown** to log users out immediately when the idle timeout is reached.
3. Set [session lengths](/free/session-lengths/) if you need login or Remember Me sessions to expire sooner than WordPress defaults.
4. Configure [Login Limits](/free/login-limits/) if the same account should not stay signed in on multiple devices.
5. Configure [redirects](/free/redirects/) if users should land on a specific page after logout.
6. Use [role-based settings](/free/role-based-settings/) for different rules per role or to exclude roles from idle logout.

## Data stored by the plugin

Inactive Logout stores its settings in WordPress options. For logged-in users, it stores a `__ina_last_active_session` timestamp in user meta so the **Last Active** column can show relative activity. When toast notifications are enabled, the plugin sets a short-lived signed cookie for one request so the logout message can be shown after redirect.

Deactivating the plugin does not remove settings or user meta. The free plugin does not include an uninstall cleanup routine.

## Upgrading to 3.7.0

- Session Length settings replace the removed `ina_change_login_exp_time` filter.
- Login Limits and the Last Active column are now free-owned features.
- If Inactive Logout Pro is installed, update it to 2.15.0 or newer to keep the integrated settings views.
