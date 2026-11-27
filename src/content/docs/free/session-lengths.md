---
title: Session Lengths
---

Session Length controls how long the WordPress authentication cookie remains valid. It is separate from the [idle timeout](/free/idle-logout/).

- **Idle timeout** ends a session after inactivity.
- **Session length** caps the total login lifetime, even if the user stays active.

You can find both settings under **Settings → Inactive Logout → Idle Logout Settings → Session Length Settings**.

## Session Length

Applies when **Remember Me** is not checked.

- Enter a value in hours.
- Allowed range: 0–8760 hours.
- Leave `0` to use the WordPress default, normally 48 hours.

## Remember Me Session Length

Applies only when the user checks **Remember Me** at login.

- Enter a value in days.
- Allowed range: 0–365 days.
- Leave `0` to use the WordPress default, normally 14 days.

:::note[Upgrading to 3.7.0]

The old `ina_change_login_exp_time` filter was removed. Use the Session Length settings page instead. Custom integrations can still use the WordPress `auth_cookie_expiration` filter when they need code-level control.
:::
