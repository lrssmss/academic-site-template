# How to build your own academic website from this template

A guide for law academics. It assumes you have never used GitHub, do not know
what HTML is, and have no intention of learning to program. None of that is a
problem. You will be editing text files that happen to have angle brackets in
them.

Budget: **about ninety minutes** to a live site with your name on it, spread
over a coffee and an afternoon. Most of that is writing your own prose, which is
the part nobody can do for you.

---

## What you are getting

Eight pages, one stylesheet, three fonts, and no machinery.

There is no framework, no build step, no server, no database, no plugins, no
themes, no npm, no updates to install, nothing to maintain, and nothing to
break. It is HTML files sitting in a folder. When you open `research.html`, you
see your research statement in the middle of some tags, and you can edit it. In
ten years it will still open, still work, and still not have been hacked.

This is the whole reason it is worth sharing. Every other way of making an
academic website eventually asks you to care about it. This one does not.

**The one clever part:** the publications page writes itself. It reads your
ORCID record live, in the visitor's browser. You deposit a publication once, in
HAL or wherever your institution requires; that pushes to ORCID; the page shows
it. You never edit your website when you publish something. Set it up once and
it keeps working while you forget it exists.

**The one deliberate awkwardness:** the navigation bar is copied into all eight
pages. Add a page and you edit eight files. That is the price of having no build
step, and it is a price worth paying: a build step would mean tooling, and
tooling rots.

---

## Two tracks. Pick one now.

**The basic track** gets you the website. Browser only. No terminal, no
installing anything, no command line, ever. **This is the track you want.**
Read Parts 1 to 6 and stop.

**The advanced track** adds a CV pipeline: one Markdown master file that
generates the Word CV and the PDF your site links to, so the three can never
drift apart. It needs a terminal and three programs installed. It lives in
`cv-automation/` with its own README.

The tracks do not touch. If you never open `cv-automation/`, nothing in your
website notices. The CV page just links to a PDF; how that PDF came to exist is
its own business. **If you are on the basic track, you can stop reading at the
end of Part 6 and you will never encounter the word LibreOffice.**

---

## On Claude, and on doing this by hand

This template was built with Claude, and this guide is written for someone using
Claude alongside it, because that is markedly faster: the tedious parts of this
job are exactly the parts an assistant is good at, and the interesting parts
(what your research statement says) are exactly the parts it is not.

Wherever Claude helps, you will see a box like this:

> **With Claude.** What to ask for, and what to check afterwards.

**Every one of those boxes is optional.** The step above it always contains a
complete way of doing the same thing yourself with a browser and your fingers.
There is no point in this guide where the manual path runs out. If you do not
use Claude, ignore the boxes and follow the numbered steps; the guide still
works end to end.

One warning that applies to every box: **check what it produces.** These are
your pages, under your name, making claims about your work. An assistant that
confidently invents a publication you never wrote has cost you more than it
saved. Read the diff.

---

## Part 1 — Get a copy of the template

1. Make a free account at [github.com](https://github.com) if you have none. Use
   your institutional email; you will not be asked for a card.
2. Go to the template repository.
3. Click the green **Use this template** button, then **Create a new
   repository**.
4. Name it **exactly** `yourusername.github.io`, replacing `yourusername` with
   your GitHub username, lowercase. If your username is `mcurie`, the repository
   is `mcurie.github.io`. This exact name is what makes GitHub publish it for
   free.
5. Set it to **Public**. It has to be public to be published. There is nothing
   secret in it.
6. Click **Create repository**.

You now have your own copy, with its own history starting today. Nothing you do
to it affects the template or its author.

> **Note on "Use this template" vs "Fork".** Use the template button. A fork
> keeps a visible link back to the original and inherits its commit history;
> a template copy is genuinely yours from the first commit.

---

## Part 2 — Publish it, before you have written a word

Counter-intuitive, but do this now. It takes two minutes, and having a live URL
to refresh makes every later step immediate rather than theoretical.

1. In your new repository, click **Settings** (top bar).
2. Click **Pages** (left sidebar).
3. Under **Source**, choose **Deploy from a branch**.
4. Branch: `main`. Folder: `/ (root)`. Click **Save**.
5. Wait a minute or two. Reload the Settings > Pages screen.

Your site is live at `https://yourusername.github.io`. It says "Your Name" and
is full of the word EDIT. That is correct. It is on the internet.

If Pages was already switched on when you arrived, that is normal too: for a
repository named `yourusername.github.io`, GitHub often enables it by itself.

**A note on how this works, since it will save you confusion later.** Every time
you save a change to a file on GitHub, GitHub rebuilds the site and republishes
it, in about a minute. There is no "publish" button and no upload step. Editing
the file *is* publishing. This is why the guide keeps telling you to look at
what you are about to save.

**Why the pages sit at the top level.** GitHub Pages will only publish from the
root of the repository or from a folder called `/docs`, and nothing else. So
`index.html` and its companions live at the root, next to this guide and the
licence. Those extra files are served too, harmlessly: nobody will ever visit
`yourname.eu/GUIDE.md`. Once you have finished setting up, you can delete
`GUIDE.md`, `GUIDE.fr.md`, the two `.docx` copies, `LICENSE` and
`cv-automation/` if you prefer a tidy repository. Nothing on the site depends on
them.

---

## Part 3 — Editing a file, which is the only skill you need

The whole of the basic track is this one motion, repeated:

1. Click a file in your repository, for example `index.html`.
2. Click the **pencil icon** at the top right of the file view.
3. Change the text.
4. Scroll to the bottom. Write a short note in **Commit changes** saying what
   you did, for example "add my bio". This is not ceremony: it is how you will
   find your way back if you break something.
5. Click **Commit changes**.

That is it. Wait a minute and reload your site.

**What to change, and what to leave.** In every file you will find lines like:

```html
<p class="lede">Your Title<br>Your University<br>Your faculty or research unit</p>
```

The parts in angle brackets, `<p class="lede">` and `<br>` and `</p>`, are
instructions to the browser. Leave them alone. The words between them are
yours. Change them.

And lines like this, which are notes to you and are invisible to visitors:

```html
<!-- EDIT: one sentence. This is what search engines show under your name. -->
```

Anything between `<!--` and `-->` is a comment. Read them; they tell you what
each section is for. Delete them once you have followed them, or leave them;
they cost nothing.

**If you break the page**, and you will, GitHub keeps every version. Click the
file, click **History**, find yesterday's version, and copy the text back. You
cannot lose anything permanently. This is worth knowing before you start rather
than after.

> **With Claude.** Ask it to read a page and explain what each block does before
> you touch it. Or paste it your CV and ask it to fill in the Roles section in
> the existing shape. What it cannot do from this session is commit to your
> repository: it hands you the text, you paste it into the GitHub editor. That
> gap is a feature. Nothing reaches your public site without passing your eyes.

---

## Part 4 — The eight pages, and what each one is for

Work in this order. It goes from mechanical to hard, so momentum is on your side.

### 4.1 `contact.html` — start here, it is the easiest

Your institutional email, your faculty's postal address, your profile links.
Ten minutes.

**Two rules.** Use your **institutional email**, not a personal one: it is
already in the university directory, so publishing it costs you nothing you
still had, and it outlives any webmail account. Use your **faculty's postal
address**, never your home address, even if you work from home. This page is
indexed, scraped and copied.

Delete any profile link you do not have. A link to an empty SSRN page is worse
than no link.

### 4.2 `index.html` — the home page

Your name, title, a photograph, a short paragraph, and your roles.

The short paragraph is worth more effort than its length suggests. It is what a
colleague reads before deciding whether to email you. Two or three sentences
about what you actually work on, not a list of your posts: the Roles section
underneath already does that.

**Images.** Two files: `headshot.jpg` (square, about 400x400) and
`hero.jpg` (wide, about 1600x600). Both are currently grey placeholders
saying REPLACE ME. To swap one: click it in the repository, click the pencil,
and upload yours; or drag your file into the repository with the same
filename. Keep them under about 300 KB each, or your page will be slow on a
phone in a lecture theatre.

To remove the hero image entirely, delete the whole `<div class="hero-banner">`
block. To remove the headshot, delete the `<img class="avatar" ...>` line. The
layout is built to cope with either.

**Profile and interest links.** Replace `0000-0000-0000-0000` with your ORCID,
`YOUR_SCHOLAR_ID` with your Google Scholar id, and so on. The comments in the
file say where each one comes from. Note that your ORCID appears in the footer
of all eight pages too.

### 4.3 `research.html` — the research statement

Past, current, future. This shape is borrowed from a job file or an HDR dossier,
and it works: a reader sees a trajectory rather than a pile.

The **Future research** section is the one colleagues actually read and the one
almost every academic website leaves out. Write it.

> **A trap, and the reason this guide exists at all.** Slide and video hosts
> (Prezi, SlideShare, Canva) append a tracking parameter to the link they hand
> you:
>
> ```
> https://prezi.com/view/AbCdEf/?referral_token=XXXXXXXXXXXX
> ```
>
> That token is tied to **whoever generated the link**. Copy a colleague's link
> and change only the slide id, and every visitor who clicks it is credited to
> their account. Paste your own links, and **delete everything from the `?`
> onwards**. The slides open exactly the same. Same rule for the `utm_...`
> parameters that appear when you copy a link out of a newsletter.
>
> This is not hypothetical. It is the single most common thing to survive a
> copy-paste from someone else's site.

### 4.4 `publications.html` and `pubs.js` — the page that maintains itself

**You do not list publications on this page.** Open `pubs.js` and change
exactly one line:

```js
const ORCID_ID = "0000-0000-0000-0000";   // <-- EDIT: your ORCID iD
```

Save. Reload your publications page. Your works appear, grouped by year, linked
to their DOIs, sorted newest first. That is the entire configuration.

**Then set up the chain that feeds it**, so it stays true without you:

*If you deposit in HAL (most French institutions require it anyway):*

1. Sign in to HAL, open **Mon espace > Mon profil** (AuréHAL).
2. Find the ORCID section, connect your ORCID iD, authorise HAL when ORCID asks.
3. Turn on sending your HAL deposits to ORCID.

*As a backstop, whether or not you use HAL:*

1. Sign in at [orcid.org](https://orcid.org).
2. Under **Account settings > Trusted parties**, authorise **Crossref Metadata
   Search**.
3. New articles Crossref indexes under your ORCID are then proposed to your
   record automatically.

The result: you deposit once, and your website follows. Menu labels on both
sites change every year or two; the shape of the task does not.

**The fallback list.** Further down `pubs.js` is a short `FALLBACK` list, shown
only if ORCID is unreachable (it goes down occasionally, and some university
networks block it). Its job is to stop the page ever being blank in front of a
reader. Put three or four of your main works there and forget it.

**If your publications never appear**, the usual cause is that your ORCID works
are set to private. ORCID defaults some records to "Only me". Open your ORCID
record, find the visibility setting on the works section, and set it to
**Everyone**. The page can only read what the world can read.

### 4.5 `teaching.html`

Programmes, courses, supervision.

**One thing here is not like the others.** Everything else on this site is your
data, yours to publish. The names of your doctoral candidates are *their* data.
Ask each of them before listing them, and take a name down when asked, without
discussion. In the EU this is a GDPR question and not only a courtesy one,
though the courtesy is the better reason.

The **Prospective doctoral candidates** section is the highest-value paragraph
on the whole site. Say what you look for and what you will not supervise. It
saves you a term of correspondence and saves them a year.

### 4.6 `cv.html`

A short CV in date-and-content rows, plus a link to a PDF.

To add a row, copy three lines. To remove one, delete three lines. That is the
whole mechanism:

```html
<div class="cv-row">
  <div class="when">Since 2020</div>
  <div class="what">Professor of Law, Your University</div>
</div>
```

The **Download CV (PDF)** button points at `CV.pdf`. Export a PDF from your
Word CV, name it `CV.pdf`, and upload it into the repository. Done. (The advanced track
automates precisely this step, and nothing else. If you are not doing the
advanced track, exporting a PDF twice a year is not a problem worth solving.)

If you have no PDF, delete the button line.

### 4.7 `engagement.html`

Open access, recordings, media. The same tracking-parameter trap as the research
page applies to every link you paste here.

### 4.8 `ai.html` — think before you keep this page

The most interesting page and the only one that can do you harm.

The case for it: you use these tools, your students certainly do, and a public
account of where you draw the line is worth more than a policy nobody reads. It
also binds you to it.

The case against: it is a public commitment about your own practice, in a debate
that is not settled and is sometimes hostile. If you would not defend each
sentence to a colleague who disagrees with you about AI, do not publish the
sentence.

**Do not have a language model write this page.** Not a matter of taste: a
statement about your practice that you did not write is a false statement about
your practice, published under your name. If you want the page, write it
yourself, badly if necessary.

To drop the page: delete `ai.html` and remove the `<a href="ai.html">` line
from the nav in the seven other files.

---

## Part 5 — Before you tell anyone: check twice

The single most likely failure of this whole exercise is that something of
somebody else's is still in your files. Assume you have missed something,
because on the first pass everyone does.

**In your repository, use the search box at the top and search for each of:**

| Search for | Why |
|---|---|
| `EDIT` | Every placeholder note. There should be none left, or only ones you chose to keep. |
| `Your Name` | The template's placeholder name. |
| `0000-0000-0000-0000` | The placeholder ORCID. It appears in the footer of all eight pages and in `pubs.js`. |
| `referral_token` | **The important one.** Any slide link crediting somebody else. |
| `utm_` | Tracking parameters from copied links. |
| `example.org` | Placeholder links that go nowhere. |
| `YOUR_SCHOLAR_ID`, `your-idhal`, `0000000` | Placeholder profile ids. |

**Then look at the site itself, not the code:**

- [ ] Open all eight pages on your phone. The nav collapses and the images
      shrink; if something looks wrong, it is wrong.
- [ ] Click every link, including the profile chips. One of them goes to the
      wrong person's Scholar profile. It always does.
- [ ] Check the footer of each page: the ORCID there is easy to forget.
- [ ] Confirm the postal address is your faculty's, not your home's.
- [ ] Read `ai.html` and `research.html` aloud once. They make claims about you.

> **With Claude.** This is where it genuinely earns its place: point it at your
> repository and ask it to find every remaining placeholder, every tracking
> parameter, and every link pointing at a domain that is not yours. It is better
> at exhaustive, boring pattern-matching than you are at 6pm. Then do the manual
> searches above anyway. Two passes by different methods is the point.

---

## Part 6 — A custom domain (optional, about €10 a year)

`yourusername.github.io` is a perfectly respectable address and you can stop
here permanently.

If you want `yourname.eu`:

1. Buy the domain from any registrar (OVH, Gandi, Namecheap).
2. In your repository: **Settings > Pages > Custom domain**, enter the domain,
   Save. GitHub tells you which DNS records to create.
3. At your registrar's DNS panel, create those records. For an apex domain
   (`yourname.eu`), that is four `A` records pointing at GitHub's addresses. For
   `www`, a single `CNAME` pointing at `yourusername.github.io`.
4. Wait. DNS changes take between ten minutes and a day. Nothing is broken; it
   is just slow.
5. When GitHub confirms the domain, tick **Enforce HTTPS**. GitHub issues the
   certificate free and renews it for ever.

Set up both the apex and `www`, with one redirecting to the other, so people
reach you either way.

**You are done.** Everything past this line is the advanced track.

---

## Part 7 — The advanced track: the CV pipeline

Only worth reading if the following annoys you: a Word CV you edit, a PDF you
exported from it in March, and a website linking to last year's PDF. Three
versions of your CV, one of them public and wrong.

The pipeline makes one Markdown file the master and generates the other two.
Edit `CV-Master.md`, run one command, get a styled `.docx` and the `CV.pdf` your
site links to, with the previous `.docx` timestamped into an archive.

**What it costs, plainly:** a terminal, and three programs (`bash`, Node, and
LibreOffice). There is no browser-only version of this and I will not pretend
otherwise. If you do not have a terminal and do not want one, the realistic
alternative is an AI assistant with shell access (Claude in Cowork mode) running
it for you, which is how the author does it. That is a real answer, but it makes
this track depend on a tool you may not have and may not want.

Full instructions, requirements, and an honest list of the rough edges are in
**[`cv-automation/README.md`](cv-automation/README.md)**. It was written for one
person's CV, has been decoupled from his paths and filenames, and has been
tested against nothing else. Yours will find a corner it does not handle.

---

## When something goes wrong

| What you see | What it is |
|---|---|
| Site does not appear at all | Repository name is not exactly `yourusername.github.io`, or it is Private, or Pages source is not set. Check Settings > Pages. |
| Changes not showing | Wait two minutes and hard-reload (Ctrl/Cmd + Shift + R). GitHub rebuilds on every commit, but your browser caches. |
| Page looks unstyled, plain black on white | `style.css` was renamed or moved. It must sit beside the HTML files. |
| Publications page stuck on "Loading…" | ORCID iD wrong in `pubs.js`, or your ORCID works are set to private. |
| Publications show the fallback list | ORCID unreachable, or the iD is still the placeholder. |
| An image is missing | Filename mismatch. `Headshot.JPG` is not `headshot.jpg`. Case matters. |
| You broke a page | File > History > earlier version. Nothing is ever lost. |

---

## What to do once a year

Put it in your calendar for September, with your other beginning-of-year jobs.

- Re-read the research statement. It ages faster than you think.
- Update roles on `index.html` and `cv.html`.
- Re-run the placeholder searches from Part 5. Things creep back in.
- Check your doctoral candidates still consent to being listed.

Publications need nothing: that is the point of Part 4.4.

---

*Built from a working site by Lukas Rass-Masson. MIT licensed: copy it, change
it, publish it, no need to ask. Fonts are under the SIL Open Font License, see
`fonts/FONT-LICENSES.md`. If you improve something, a pull request is
welcome but not expected.*
