# MB Akshay Kumar — Portfolio (Frontend Only)

A fully static React portfolio — no backend, no database. All your content
lives in one editable file, and the contact form opens the visitor's email
client with a pre-filled message (no server required).

```
portfolio/
├── public/
│   └── profile.jpg          ← put your photo here
├── src/
│   ├── content.js           ← edit your info here
│   ├── components/
│   └── index.css
└── index.html
```

## 1. Add your photo

Drop a square image into:

```
public/profile.jpg
```

(or `profile.png` — if you use png, update the path in `src/content.js`).
If you skip this step, a fallback avatar with your initials is shown automatically.
Files in `public/` are served at the site root, so the photo works in both dev and
the production build.

## 2. Edit your content

Open `src/content.js` and update:
- `profile` — name, role, summary, email, GitHub/LinkedIn links
- `stack` — your technologies, grouped by category
- `projects` — your real projects, links, and tags
- `experience` — your work history

No other files need to change for content updates.

## 3. Run it locally

```bash
npm install
npm run dev
```

Visit the URL Vite prints (usually `http://localhost:5173`).

## 4. Build for production

```bash
npm run build
```

This creates a `dist/` folder with the final static site — that's what you deploy.

Before building, you can run the linter:

```bash
npm run lint
```

## 5. Deploy

Any static host works. Two easy options:

### Vercel
1. Push this project to a GitHub repo.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework preset: Vite (auto-detected). No environment variables needed.
4. Deploy.

### Netlify
1. Push this project to a GitHub repo.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → import the repo.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

You can also drag-and-drop the `dist/` folder directly onto Netlify's dashboard
for a one-off deploy with no Git required.

## About the contact form

Submitting the form opens the visitor's default email app with a pre-filled
message addressed to the email in `profile.email` (in `src/content.js`).
Nothing is stored or sent automatically — it relies on the visitor's device
having an email client configured, which is true for most people but worth
knowing.

If you'd rather have messages land somewhere without opening an email client,
swap in a free form backend like [Formspree](https://formspree.io) or
[Web3Forms](https://web3forms.com) — both give you a POST endpoint to fetch to
from `src/components/Contact.jsx`, with no server of your own required.
