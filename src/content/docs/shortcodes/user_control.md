---
title: User Controls Shortcode
---

:::caution[Pro required]

This shortcode requires Inactive Logout Pro with an active license. It also requires the free plugin at 3.7.0 or newer.
:::

The `[ina_user_controls]` shortcode lets users customize their own inactive logout idle timeout from the frontend. User-based settings take precedence over role-based settings.

## Syntax

```text
[ina_user_controls roles="role1,role2,..." fields="idle_timeout,popup_countdown"]
```

## Parameters

| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `roles` | string | No | A comma-separated list of user roles that can access the form. Only users with the specified roles will see the content. Leave it blank to show the form to all roles. |
| `fields` | string | No | A comma-separated list of field names to display. If omitted, all available fields are shown. |

## Example screenshot

![User Control Settings](/img/user_control.png)

## Usage examples

### Subscribers only

```text
[ina_user_controls roles="subscriber"]
```

### Subscribers and administrators

```text
[ina_user_controls roles="subscriber,administrator"]
```

### All user roles

```text
[ina_user_controls]
```

### All roles, idle timeout only

```text
[ina_user_controls fields="idle_timeout"]
```

## Important notes

- Role names should be lowercase and match WordPress role slugs.
- Field names should be lowercase and match the supported field names.
- This shortcode is a Pro feature; it does nothing on a free-only installation.
