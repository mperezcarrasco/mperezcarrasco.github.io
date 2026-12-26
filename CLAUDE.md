# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website for Manuel Pérez Carrasco, hosted on GitHub Pages (mperezcarrasco.github.io). It's a static HTML/CSS/JavaScript site showcasing research projects, academic work, and professional experience in machine learning and data science.

## Site Structure

The website consists of multiple standalone HTML pages:

- **index.html** - Landing page: one project list, each project with its papers, plus a `<dialog>` with its details
- **academia.html** - Preprints, publications, conferences, teaching and education
- **industry.html** - CDIA and Deep-Hub
- **about.html** - Personal bio
- **methanesat/** - Standalone MethaneSAT report with its own styles, linked from the Methane Detection project
- **CV/** - Directory containing CV PDF

## Architecture

**Static Site with No Build Process**: This is a traditional static website with no build tools, bundlers, or package managers. All HTML, CSS, and JavaScript are written directly in the files.

**Styling**: `css/site.css` styles the four main pages; change a color once, in its `:root`. The font is Hanken Grotesk (Google Fonts), the only external dependency. When you change `site.css`, raise the `?v=` number of its link in the four pages, so browsers do not keep the old copy.

**JavaScript**: `js/site.js` opens and closes the project details. Only index.html loads it.

**Legacy**: every other file in `/css/` and `/js/`, and all of `/scss/`, belongs to an old template and is unused.

## Key Design Patterns

**Rows and entries**: `.row` is a picture beside content (projects, organizations). `.entry` is date | title | links or role (papers, courses, degrees). Use these two for new content.

**Repeated content**: the sidebar and footer are copied in the four pages, and papers appear in both index.html and academia.html. Edit every copy.

## Common Development Tasks

**Editing Content**: Since there's no build process, directly edit HTML files. Changes are immediately visible when files are served.

**Adding New Projects**:
1. Copy a `<div class="row">` in the project list of index.html and add its papers as `.entry` blocks, newest first
2. Copy a `<dialog>` at the end of index.html, give it a unique `id`, and use that id in the `data-dialog` of both buttons of the project
3. Add the project image to `/images/`

**Testing Locally**: Open HTML files directly in browser, or use a simple HTTP server:
```bash
python -m http.server 8000
# or
python3 -m http.server 8000
```

**Deploying**: Push changes to GitHub. The site is hosted via GitHub Pages, so commits to the master branch are automatically deployed.

## Asset Management

- **/images/** - Project images, photos, backgrounds, logos
- **/CV/** - PDF curriculum vitae
- **/posters/** - Conference posters (the MethaneSAT ones are in /methanesat/assets/)
- **/bib/** - BibTeX citation files for academic papers
- **/fonts/** - Font files of the old template, unused

## Important Notes

- No package.json, no build tools, no dependencies to install
- Site is deployment-ready as-is - all files are production assets
- Git repository is set up for GitHub Pages hosting on master branch
