# Copias locales de terceros

Se sirven desde aquí para que ningún sitio ajeno pueda cambiar el código de la página.

| Archivo | Origen (npm) |
|---|---|
| `supabase.js` | `@supabase/supabase-js@2.121.0` → `dist/umd/supabase.js` (MIT) |
| `fontawesome.css`, `webfonts/` | `@fortawesome/fontawesome-free@6.4.0` → `fontawesome.min.css` + `solid.min.css` (CC BY 4.0 / OFL / MIT) |

`../tailwind.css` se genera desde `frontend/` (repetir al cambiar clases):

```bash
npx tailwindcss@3 -c tailwind.config.cjs -o tailwind.css --minify
```
