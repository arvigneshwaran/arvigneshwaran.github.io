# A R Vigneshwaran — Portfolio

Live site: https://arvigneshwaran.github.io

## How to update the site

All content lives in **`js/data.js`**. Edit that one file and the site updates by itself in 1–2 minutes.

**From the GitHub website or app (phone works too):**
1. Open `js/data.js` in this repository.
2. Tap the pencil icon (Edit).
3. Change the text you want, keeping the quotes `"..."` and commas.
4. Tap **Commit changes**.

**Common edits**
- Add a project: copy one `{ ... }` block inside `projects: [ ... ]`, paste it after the last one (add a comma between blocks), and change the values.
- Show a GitHub / Live Demo button on a project: put the link in `github: ""` or `demo: ""`.
- Add LinkedIn: put your link in `linkedin: ""` under `profile`.
- Replace the resume: upload a new PDF to `assets/` with the same name, `A_R_Vigneshwaran_Resume.pdf`.
- Contact form inbox: `contactFormEmail` under `integrations`. A new address must be activated once from the email FormSubmit sends.
- New pictures: upload them to `assets/img/` and point `src` to them.

## Files
- `index.html` — page structure
- `css/style.css` — design (light + dark mode)
- `js/data.js` — **all content (edit this)**
- `js/main.js` — animations, project pop-ups, theme toggle
- `assets/` — resume PDF and images
