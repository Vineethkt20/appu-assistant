# Appu — Portfolio Assistant

Appu is a small, friendly puppy assistant I built for my data analyst
portfolio. Visitors tap the puppy in the bottom-right corner and can ask
about my skills, projects, experience, education, certifications and
contact details.

**Live on my portfolio:** https://vineethkt20.github.io

## What it does

- Floating puppy button (original inline SVG, navy/teal to match the site)
- Animated avatar: blinking eyes, moving ears, wagging tail
- "Watching" state — Appu's eyes follow the cursor and your typing
- "Reading" state — head tilt while you type a question
- "Thinking" state — thinking dots before each answer
- Suggested question chips for quick answers
- Rule-based answers written from my portfolio — skills, the Retail Sales
  & Operations KPI Dashboard ($875,906 sales, 32.0% margin, 6.1% return
  rate), experience at Invisor Global, education, certifications,
  location/relocation, resume, GitHub/LinkedIn and availability
- Mobile friendly, keyboard accessible (Escape closes, focus states)

## Tech

- Plain HTML, CSS and JavaScript — no frameworks, no build step
- No external APIs and no large language model: answers are rule-based,
  so Appu only states facts from my portfolio and points people to my
  email (vineethviviz@gmail.com) for anything else
- CSS keyframe animations + a little JavaScript for eye tracking and
  chat states; respects `prefers-reduced-motion`

## Files

- `index.html` — standalone demo page
- `appu.css` — widget styles and puppy animations
- `appu.js` — widget markup, chat logic and answer rules

## Run it

Open `index.html` in a browser, or drop `appu.css` and `appu.js` into any
page:

```html
<link rel="stylesheet" href="appu.css">
<script src="appu.js"></script>
```

## Screenshot

_Add a screenshot of the chat panel here (`screenshots/appu-chat.png`)
after publishing — open the widget on the live portfolio and capture it
on mobile and desktop._
