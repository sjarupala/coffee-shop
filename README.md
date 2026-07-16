# Bean & Bloom — Signup Flow Prototype

A functioning (clickable, typeable) sign-in and "join the club" signup flow for a
coffee-shop loyalty app. Built with HTML, Tailwind (via CDN), and a small JS
behavior file — no build step.

Generated with the **web-prototype-starter** skill.

## Files
| File         | Job                                                    |
|--------------|--------------------------------------------------------|
| `index.html` | Structure + the coffee-themed design system (tokens)   |
| `app.js`     | Behavior: toggle, validation, password strength/show   |

## Design system
All colors, fonts, radii, and shadows are named once in the `tailwind.config`
block in `index.html` — warm roast browns and latte cream. Change a token there
and the whole UI updates.

## Run it
No build step. Open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Features
- Toggle between **Sign in** and **Join the club**
- Inline validation (email, password length, name, terms)
- Show / hide password, live password-strength meter
- Success toast on valid submit
- Responsive and keyboard-accessible

> Front-end prototype only — not connected to a server.
