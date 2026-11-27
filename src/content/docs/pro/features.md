---
title: Pro Features
---

Inactive Logout Pro extends the [free plugin](/) with advanced session control, activity history, per-user overrides, and admin tools. See [Pro Requirements](/pro/requirements/) before installing or updating.

## Session sync

- **Sync Logout Across Tabs & Browsers:** an idle logout destroys the user's remaining WordPress sessions. Open tabs in other browsers are redirected on their next session check.
- **Forced logout announcements:** logouts triggered from the Users screen are announced to the user's open tabs.
- **Forced Logout Tracking:** show a custom message to users who were logged out by an administrator or another privileged user.

## Browser-close logout

- Log users out after their browser or tab has been closed for a configured duration.
- Browser Close Logout Timer can be set up to 10 minutes.
- Disable browser-close logout for mobile users.
- Disable the heartbeat tracker if you do not need browser-close, online-status, forced-logout messaging, or open-tab sync.

## Activity and session history

- Track login time, logout time, active session duration, IP address, browser, operating system, role, and online status.
- Filter and search the full Track Sessions history.
- Export history to CSV and print the report.
- Bulk logout users from the history table.
- Use the **Mini Track Sessions** panel on the settings screen for role, IP, date range, and online-status filters, plus a link to full history.
- View a **Recent User Logins** dashboard widget.

## Force logout tools

- Log out a single user from the Users screen.
- Select multiple users and log them out in bulk.
- Log out all users.
- Log out users from WP-CLI:

```bash
wp inactive-logout session username
wp inactive-logout session --all
```

## Per-user and role-based control

- User-based cards for individual overrides.
- User-based settings take precedence over role-based settings.
- Numeric per-role and per-user login limits.
- Per-user logout redirects.
- Frontend user controls through the [User Controls shortcode](/shortcodes/user_control/).
- Frontend login history through the [User Login History shortcode](/shortcodes/user_login_history/).

## Login-limit security

- Lock an account when the login limit is reached.
- Email admins and users when an account is blocked.
- Customize blocked-login and unlock-confirmation messages.
- Offer a self-service unlock form with expiring email links.

## Modal and popup styling

- Visual Modal Customizer for timeout and wake-up popups.
- Disable WordPress's native session-expiration popup.

## Scheduling and targeting

- Daily Logout by UTC/WordPress timezone, with excluded days and role filters.
- Disable idle logout on selected pages and post types.
- Disable idle logout for mobile users.

## Admin maintenance

- Export and import settings as JSON. Exported settings include general, addon, role-based, and modal customizer settings; user-based settings are not exported.
- Enable diagnostic logs and view them under the Logs tab.
- Automatically delete old login-history records.
- Optionally delete the Pro history table on deactivation.
