# ArcadisGPT prototype

A clickable prototype of the ArcadisGPT redesign concept, built for a portfolio case study. The idea behind it is **Ask, Check, Deliver**: ask a question with clear sources, check the evidence before you trust it, and turn the answer into a document you can send.

**Live:** https://arcadis-gpt-prototype.vercel.app

All people, projects, numbers and answers are fictional. No real AI is called: answers are scripted so the flows can be tested end to end.

## What you can try

- **Ask with sources.** Pick where the answer comes from (Web, My files, Arcadis knowledge) in the Sources pill. References list publisher, type and year, put official sources first and flag anything older than five years.
- **Weak evidence.** Ask "Greywater savings in Dutch offices?". The answer says it found no reliable figure and offers three ways forward instead of inventing a number.
- **Data class guard.** Type a message with a contract value (for example "The contract value is €2.4m"). You get a warning and a one-click switch to a Confidential chat, which turns web search off.
- **Turn into a document.** Under any answer with sources, build a client memo or bid section. The editor runs "Check before you send" on vendor numbers and old sources, then exports to Word.
- **Documents.** Upload (with a simulated error), select files, then ask, evaluate against a brief, summarise or outline.
- **Prompts and assistants.** Type `/` in the composer, run a saved prompt, pin an assistant, or create one. Confidential knowledge files block sharing with everyone.
- **Footprint.** Every answer shows an estimated CO2e, with a monthly breakdown.

Use **Reset the demo** in the user menu (bottom left) to start again.

## Structure

```
index.html        page shell
styles.css        components and layouts
app.js            views, scripted answers, state and events (plain JavaScript)
assets/tokens.css design tokens, mirrored from the Figma file
assets/icons.js   line icons (Lucide-based, ISC licence) and the placeholder logo
```

No build step. Open `index.html` through any static server, for example `python3 -m http.server`. State is kept in `localStorage`.

Desktop only: it is designed for screens at least 1100 px wide.
