---
title: Redirects
---

Redirect settings control where a user goes after logout.

Go to **Settings → Inactive Logout → Redirection Settings**.

## Enable Redirection

Check **Enable Redirection** to choose a logout destination.

## Logout Redirect Page

Choose:

- An existing WordPress page or post
- **External Page Redirect** and enter a valid URL

This destination is used after idle logout and other tracked logout flows covered by the plugin.

## Automatic vs manual redirect

By default, the redirect happens automatically after logout. If you check **Turn off Automatic Redirect**, the user stays on the logout screen until they click **OK**, then the redirect runs.

## Role-based redirects

Use [role-based settings](/free/role-based-settings/) to define a different logout redirect for each role.

:::note[Pro extension]

Pro adds the global **Login Redirect** field to the same Redirection tab and saves it through the shared form. The free plugin exposes the `ina_redirection_settings_fields` hook so add-ons can add fields without owning a separate settings screen.
:::
