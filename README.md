# academic-site-template

A personal website for an academic. Eight pages, one stylesheet, no framework,
no build step, no maintenance.

**[Read the guide (English)](GUIDE.md)** · **[Lire le guide (français)](GUIDE.fr.md)**

*Also available as Word documents, for printing or emailing:
[GUIDE.docx](GUIDE.docx) · [GUIDE.fr.docx](GUIDE.fr.docx). The Markdown versions
above are the ones kept up to date.*

---

## What this is

```
index.html          Home: name, photo, short bio, roles
research.html       Research statement: past / current / future
publications.html   Publications, fed live from your ORCID record
teaching.html       Teaching, courses, doctoral supervision
cv.html             Short CV, plus a link to a PDF
engagement.html     Open access, recordings, media
ai.html             How you use AI in your work (optional, read the guide)
contact.html        Contact details
style.css           The whole design, in one file
pubs.js             The ORCID feed. One line to configure.
fonts/              Three self-hosted OFL fonts, no third-party requests
hero.jpg            Placeholder banner image. Replace it.
headshot.jpg        Placeholder portrait. Replace it.

cv-automation/      Optional. Needs a terminal. Ignore it if that is not you.
GUIDE.md            The guide. Delete it once you are set up, if you like.
```

The pages sit at the top level because GitHub Pages publishes only from the
repository root or from `/docs`. That is also why there is nothing to configure:
name your repository `yourusername.github.io` and it publishes as it stands.

It is plain HTML. To change a page, you read it and edit the words. There is
nothing between you and the file: no theme, no generator, no dependency, no
version to keep current. It will still work in ten years because there is
nothing in it that can stop working.

The publications page is the exception, and the reason to bother: it reads your
ORCID record in the visitor's browser, so it updates itself whenever you deposit
a publication. You configure it by changing one line, once.

## Start here

1. Click **Use this template** above, and name your new repository exactly
   `yourusername.github.io`.
2. Open **[GUIDE.md](GUIDE.md)** and follow it. About ninety minutes to a live
   site, most of it spent writing your own prose.

The guide assumes no HTML, no GitHub, and no command line. It is written for law
academics, not developers.

## Two tracks

**Basic**: the website. Browser only. Nothing to install, ever. This is almost
certainly the one you want.

**Advanced**: adds a CV pipeline (one Markdown master generates your Word CV and
the PDF the site links to, so they cannot drift). Needs a terminal and three
programs. Entirely separate: see [`cv-automation/README.md`](cv-automation/README.md).

## Before you publish

Search your files for `EDIT`, `Your Name`, `0000-0000-0000-0000`,
`referral_token`, `utm_`, and `example.org`. Then do it again. Part 5 of the
guide explains why that second pass is not paranoia.

## Licence

MIT, see [LICENSE](LICENSE). Copy it, change it, publish it, no need to ask.
Fonts are under the SIL Open Font License: see
[`fonts/FONT-LICENSES.md`](fonts/FONT-LICENSES.md).

Built from a working site by [Lukas Rass-Masson](https://lukas.rass-masson.eu).
