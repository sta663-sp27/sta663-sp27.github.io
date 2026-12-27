# Course Website

https://sta663-sp27.github.io/

Two modules each end with an in-class exam. Five homework assignments map to the modules through the exam numbers in `data/assessments.yaml`. In `data/schedule.yaml`, use `project` to label milestones. The project line runs from the first labeled meeting through the last.

## Presentation planning

With 41 students in teams of 2–5, plan for 9–20 teams. Split teams evenly between groups A and B for each progress round. Each team presents once per round and once during the final exam period. These suggested slots include questions and transitions.

| Teams | Progress slot per team (75 minutes per group) | Final slot per team (180 minutes total) |
| --- | --- | --- |
| 9–14 | 10 minutes | 12 minutes |
| 15–20 | 7 minutes | 8 minutes |

## Where to edit

Run `hugo` to rebuild `public/` or `hugo server` for a live preview.

| File | Contents |
| --- | --- |
| `config.yaml` | Site title, copyright, navigation, homepage section order and Hugo settings |
| `data/course.yaml` | Course code, semester, contact details, class meetings and institutional links |
| `data/assessments.yaml` | Homework dates, lab assignments, tracks, exam schedule and exam weights |
| `data/schedule.yaml` | Lectures, labs, readings, slide links and lecture-to-homework mappings |
| `data/syllabus.yaml` | Grading breakdown, policy settings, syllabus sections and text |
| `data/resources.yaml` | Textbook and supplementary resource links with optional descriptions |

## Slides and deployment

Put each lecture in `static/slides/` and use the shared theme in the QMD header.

```yaml
format:
  revealjs:
    theme: slides.scss
    self-contained: true
    code-line-numbers: false
```

`slides.scss` imports `_bootstrap-utilities.scss` for spacing and layout classes. Language tags on code fences select the code badge and color. Wrap a chunk in a div with `.wrap-output` to wrap just the output, `.wrap-code` to wrap all code, or `.code-narrow` to give the output more room with `output-location: column`.

The Makefile runs Quarto through `uv run` using this project’s Python environment. Run `make html` for slide previews or `make build` to render slides, PDFs and the website locally. Changes to either stylesheet trigger a rebuild of all active decks. Include the QMD, HTML, PDF and any supporting assets together when committing a lecture.

On pushes to `main`, GitHub Actions runs `make check`, builds the Hugo site with the supplied slides and deploys `public/` to Pages. The generated `public/` directory is ignored locally.

## Checking configuration

Run `hugo` to validate the data and rebuild the site. To check without publishing files, use `make check`. A failed build reports the invalid field, date, or reference.

- Use one meeting per date, including exams. Homework releases and deadlines can share meeting dates.
- Use unique homework IDs, existing exam and lab numbers, and six-digit hex colors. Use `labs: []` if no labs are assigned.
- Enter exam weights as numbers and fixed syllabus weights as percentages. The combined assessment weights must total 100%.
- Deadlines near exams, labs outside homework windows, blank lecture topics, TBD entries, and unavailable slide files are allowed.

## Updating the course schedule

- In `data/assessments.yaml`, list `exams` in exam order. Hugo inserts each exam on its configured date. Set the shared deadline time with `homework_due_time`.
- Each entry in `homework` sets an ID, release and due dates, lab numbers, exam number, track number, and hex color. Quote dates and colors. Exam and track numbers start at 1. Tracks run from the earliest associated date through the last, including the exam. Assignments may reuse a track if their ranges do not overlap.
- In `data/schedule.yaml`, week 0 starts on `startdate` (Sunday). Monday is day 1. Add `homework: [HW3]` to a lecture to mark it on that track. A lecture can list multiple IDs. Hugo numbers labs chronologically and uses the lab numbers in the homework configuration to place their markers.
- Set `slides: Lec01` on a lecture to link available files in `static/slides/` with that basename and the extensions `.html`, `.pdf`, and `.qmd`. The optional `ext_html`, `ext_pdf`, and `ext_qmd` fields provide fallback URLs. Missing formats display inactive icons.

## Editing the syllabus

The syllabus lives in `data/syllabus.yaml`. Edit the entries in `sections` to change headings, reorder sections, or remove a policy. For a new text section, add an entry like this at the desired position.

```yaml
  - title: Getting help
    text: |-
      Bring questions to **office hours**.

      Include a small reproducible example when asking about code.
```

- Use Markdown in `text` and `after`. The latter appears after any table or list. Reference a URL in the `links` section of `data/course.yaml` with Markdown such as `[DukeHub][dukehub]`.
- Edit `values` for repeated settings such as team size or quiz drops. Use `{team_size}` or another value name in the text. Hugo derives `{exam_count}` from the exam list in `data/assessments.yaml`. The coursework section uses `single_exam_policy` for one exam.
- Use `undergraduate` and `graduate` in place of `text` for level-specific policies. The first number in the course `code` in `data/course.yaml` selects the graduate version at or above `graduate_minimum` (500 by default).
- Keep `kind` on structured sections. The contact, meetings, coursework, and assessment sections read the shared course and assessment data and the `assignments` list in the syllabus. Office hours can be a list of `day`, `time`, and `loc` entries under `hours`, or a single `hours_note`.
- Set each exam’s numeric `weight` in percentage points in `data/assessments.yaml`. The assessment row with `value_from: exams` sums those weights automatically.
- Quote percentage strings and dates. Table captions, column labels, and date formats are set in their respective sections.
