# Maya Chen Yoga — GitHub Pages Static Site

This is the GitHub Pages-friendly version of the yoga instructor website.

It uses only:

- HTML
- CSS
- JavaScript
- Images/SVG files

There is no Flask, no Python server, no Jinja, and no backend requirement.

## File Structure

```text
index.html
about.html
classes.html
pricing.html
book.html
contact.html
faq.html
404.html
static/
  css/styles.css
  js/main.js
  images/
data/
  reference JSON files from the old Flask version
.nojekyll
```

## How to Preview Locally

You can open `index.html` directly in your browser.

For the most accurate local preview, run a simple static server from this folder:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## How to Deploy to GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root.
3. Go to the repository's **Settings**.
4. Go to **Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select your branch, usually `main`, and the root folder `/`.
7. Save.

GitHub will publish the site after the Pages build finishes.

## Important Form Note

GitHub Pages is static hosting. It cannot save form submissions by itself.

The homepage form is currently a front-end sample form. It shows a confirmation message but does not email or store submissions.

Before publishing, either:

- Replace the homepage form with an embedded form from Google Forms, Tally, Jotform, Typeform, Calendly, or Acuity.
- Use a static form service such as Formspree.
- Paste your real scheduler embed into `book.html` where the comment says: `Paste your embed code here.`

## Replacing Images

The homepage uses these image files:

```text
static/images/home-banner.svg
static/images/home-private.svg
static/images/home-group.svg
static/images/home-mobility.svg
static/images/home-session.svg
```

To use your own images, replace those files with your own images and update the file extensions in `index.html` if needed.

Example:

```html
<img src="static/images/home-banner.jpg" alt="...">
```

## Editing Content

Since this is static HTML, edit the page files directly:

- Homepage: `index.html`
- About page: `about.html`
- Classes: `classes.html`
- Pricing: `pricing.html`
- Booking page: `book.html`
- Contact page: `contact.html`
- FAQ page: `faq.html`

The `data/` folder is included only as a reference from the old Flask version. GitHub Pages does not automatically rebuild pages from those JSON files.
