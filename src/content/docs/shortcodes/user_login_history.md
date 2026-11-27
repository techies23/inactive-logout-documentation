---
title: User Login History Shortcode
---

:::caution[Pro required]

This shortcode requires Inactive Logout Pro with an active license. It also requires the free plugin at 3.7.0 or newer.
:::

The `[ina_user_login_history]` shortcode displays the logged-in user's own login and logout activity. It is the frontend equivalent of the Pro session history available to administrators.

## Syntax

```text
[ina_user_login_history enable_logout="no"]
```

## Parameters

| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `enable_logout` | string | No | Use `yes` or `no`. When set to `yes`, each row includes a logout button so the user can end old or unwanted sessions. |

## Usage examples

### Show the current user's activity

```text
[ina_user_login_history]
```

### Show a logout button on each row

```text
[ina_user_login_history enable_logout="yes"]
```

## Important notes

- This shortcode only shows activity for the currently logged-in user.
- Use it when you want users to review their own login/logout history without giving them access to the backend Track Sessions screen.
- This shortcode is a Pro feature; it does nothing on a free-only installation.
