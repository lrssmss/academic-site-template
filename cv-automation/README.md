# The CV automation (advanced track, entirely optional)

**Read the honest version first.** Everything else in this repository works with
nothing but a web browser. This folder does not. It needs a machine where you
can run commands, and it needs three programs installed. If that sentence does
not appeal, close this folder and never open it again: your website will work
perfectly without it. Export a PDF from Word, name it `CV.pdf`, drop it next to
`index.html`, done.

## What problem it solves

Not "making a CV". Making the *same* CV in three places without them drifting.

The usual state of affairs: a Word CV you edit, a PDF you exported from it in
March, and a website that links to the PDF from last year. Three versions, one
of them public and wrong.

This makes one file the master and generates the rest:

```
CV-Master.md   (you edit this, and only this)
      |
      |  build-cv.js  (Node + the 'docx' library)
      v
CV-Master.docx (styled, for people who ask for a Word CV)
      |
      |  LibreOffice, headless
      v
CV.pdf         (copied into the website folder, ready to commit)
```

It also hashes the master, so re-running it when nothing has changed does
nothing and costs a second. And it timestamps the old `.docx` into `archive/`
before overwriting, so you can always see what your CV said in 2024.

## What it requires

| Program | Why | If missing |
|---|---|---|
| `bash` | Runs `update-cv.sh` | Built in on macOS and Linux. On Windows, use WSL or Git Bash. |
| `node` + `npm` | Renders the DOCX | Install from nodejs.org. The script installs the one library it needs on first run. |
| LibreOffice (`soffice`) | Converts DOCX to PDF | The script warns and stops after the DOCX; export the PDF by hand from Word. Nothing breaks. |

There is no way around the command line here. If you want the automation
without a terminal, the realistic answer is to have an AI assistant with file
and shell access (Claude in Cowork mode, for example) run it for you. That is
how the original author does it. It is a real answer, not a dodge, but it does
make this track depend on a tool you may not have.

## Setup

1. Copy `cv-config.env.example` to `cv-config.env` and edit the two paths at the
   top: where your Markdown master lives, and where your website folder is.
2. Copy `CV-Master-EXAMPLE.md` to your `CV_DIR`, rename it `CV-Master.md`, and
   replace its contents with your CV. Keep the patterns; they are what the
   script recognises.
3. Make the script executable, once: `chmod +x update-cv.sh`
4. Run it: `./update-cv.sh`

Then commit the new `CV.pdf` to your repository through the GitHub web interface
like any other file. **The script does not touch git.** That is deliberate: it
means it can never push something to your public site that you have not looked
at first.

## Running it

```bash
./update-cv.sh           # rebuild only if CV-Master.md has changed
./update-cv.sh --force   # rebuild regardless
```

## Changing how the CV looks

Open `build-cv.js`. The design lives in the first thirty lines: three colours, a
font name, and a set of small functions that each build one kind of paragraph
(`sectionHeading`, `entryTitle`, `bullet`, and so on). You do not need to
understand the rest of the file to change the look. Change `ACCENT` and rerun.

## Running it on a schedule

If you have an assistant or a scheduler that can run a command daily, point it
at `update-cv.sh`. Because of the hash check, a daily run is nearly free: it
exits immediately unless you actually edited the master. The original author
runs it as a daily task, so the PDF is never more than a day behind the master.
A `cron` entry does the same job:

```
0 7 * * *  /path/to/cv-automation/update-cv.sh >> /tmp/cv.log 2>&1
```

## Known rough edges, stated rather than hidden

- **LibreOffice must not be open.** The headless converter fails if a
  LibreOffice window is running. The script tells you so.
- **The Markdown dialect is small and undocumented beyond the example.**
  `CV-Master-EXAMPLE.md` is the specification. If you invent a pattern the
  script does not know, it becomes a plain paragraph rather than an error.
- **The section names `PUBLICATIONS` and `CONFERENCES` are magic.** Any section
  whose name contains those strings is laid out as a reference list. This is the
  one place where renaming a heading changes the layout.
- **It was written for one person's CV.** It is decoupled from his paths and his
  filenames now, but it has only ever been tested against CVs shaped like the
  example. Yours will find a corner it does not handle. Send a pull request.
