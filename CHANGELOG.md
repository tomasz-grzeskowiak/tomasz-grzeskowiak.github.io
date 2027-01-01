# Changelog

## v0.3.2
My Story is embedded on the homepage. Click the preview to play; keyboard navigation is scoped to the player. Project detail pages remain available.

## v0.4.0 — visual refresh
- Real web fonts (Inter Variable + JetBrains Mono for labels) instead of the Arial fallback.
- Sticky, blurred header with a pill nav that highlights the section in view.
- Scroll-in reveal animations (respect "reduce motion"), cursor spotlight and animated art on project cards.
- Hero stat card now shows three figures; story poster shows a mini timeline instead of repeating the portrait.
- Story player: chapter progress segments, large chapter number, "Explore portfolio" on the last scene.
- Experience as a timeline; toolkit as chips; contact card shows the email address.
- Project pages: icon case cards, highlighted "My contribution", icon architecture steps, anonymised-case notice, previous/next navigation.
- Code split into `src/components` and `src/pages`; homepage content (stats, experience, skills) moved into `src/data.ts`.
- Favicon, Open Graph tags, per-page titles, light-theme contrast fixes.

## v0.5.0 — screenshots
- Project pages show a screenshot gallery (`galleries` in `src/data.ts`, images in `public/shots/`).
- Plantify and D&D Monster Dex: captured from the apps running locally with sample data; VIA Calendar, VIA Hotel and VIA Pets: taken from the project reports.
- No screenshots of professional/internship projects.

## v0.6.0 — deeper project pages
- VIA Pets, VIA Hotel and VIA Calendar: system diagram with protocols, "What it does" features and "Engineering highlights", written from the project reports (`deepDives` in `src/data.ts`). Report screenshots removed.
- D&D Monster Dex: monster list screenshot added.

## v0.7.0 — professional case studies
- The four professional projects get the same depth as study projects (conceptual diagram, features, engineering highlights), written at a general level: no internal names, code, screenshots, data, configuration or metrics.

## v0.8.0
- Wind Energy Analytics: full case write-up (audience-first approach, data separation, six report pages, full-system proposal). No case data or company details.
- Experience and toolkit updated from the CV (Always On, SSIS/SSRS, Azure SQL, languages).
- Square portrait as `public/og.jpg` for link previews. For previews on LinkedIn etc., change `og:image` in `index.html` to the absolute URL once the site is live.

## v0.9.0 — clearer sections and micro-animations
- New "Current internship" block under the hero (`internship` in `src/data.ts`).
- Project cards: real screenshot thumbnails (`thumb`) and pulsing badges (`badge`).
- Experience and "How I work" side by side; Skills is its own section (also in the nav).
- Micro-animations: hand-drawn underlines that draw on scroll, rotating orbits around the play button and on the contact card, count-up stats. All respect "reduce motion".

## v1.0.0 — covers and Plantify deep dive
- Every project card and project header has a cover: Plantify (photo + dashboard collage), D&D (screenshot), the rest custom SVG illustrations in `public/covers/`.
- Large cards stack the cover above the text.
- Plantify: system diagram, features, engineering highlights (items from my report sections tagged "My part"), plus build photos and a watering test clip in the gallery.

## v1.1.0
- Internship shown as Siemens Gamesa · Siemens Energy · Omterra.
- Roles simplified to "Group project" where no individual split is documented; Scrum Master / coordinator roles from the process reports for VIA Hotel and VIA Pets.
- "My story" shortened from 16 to 9 scenes.
- The three documentation and design projects are one compact row under the other projects.

## v1.2.0 — new "My story" presentation
- `src/components/Story.tsx`: a fixed 1600×900 stage that scales to fit, nine chapters with step-by-step reveals (click, arrow keys or Next), animated illustrations, chapter dots and full screen.
- The poster shows the photo in a rotating orbit, chips and a chapter timeline.
- Scene content lives in the `S` array inside `Story.tsx`.

## v1.3.0 — overall polish
- Hero: GitHub / LinkedIn / email icons; the duplicate presentation teaser is replaced by a "Right now" card (interning, studying, building).
- Work comes before My story; sections renumbered.
- Scroll progress bar, page transitions, copy-to-clipboard email, richer footer.
- Project pages: quick facts strip (type, year, team, role, stack) and previous/next cards with covers.

## v1.4.0 — hero with About me and profile card
- Left: headline, intro, actions, socials and an "About me" card. Right: profile card with a round photo and rotating arcs, name, roles, technologies and focus areas (`src/components/ProfileCard.tsx`).
- Fixed: footer navigation showing at the top of the page on mobile.

## v1.5.0 — clear numbered sections
- 01 About me · 02 Presentation · 03 Current internship · 04 Projects · 05 Experience & education · 06 Skills · 07 Contact, matching the menu.
- Section headers get a divider with an accent mark; stats moved into a strip under About me; the "Right now" card was removed (its content is in About me and the internship section).

## v1.6.0 — new section order
- 01 About me · 02 Skills (grouped, inside the profile card under the photo) · 03 Presentation · 04 Current internship · 05 Experience & education · 06 Projects · 07 Contact.
- Stats strip moved under About me (2×2).

## v1.7.0 — data, AI and enterprise automation first
- Hero: "Reliable data & automation solutions", intro built on enterprise experience; no "Junior" or "in the making".
- Profile: roles "Digitalization Developer · Siemens Gamesa" and "Former SQL Server DBA · Atos"; focus on data, AI and enterprise automation; skills reordered (Data, AI & ML, Automation first).
- About me now includes Education.
- Current internship: three short highlights.
- New 05 Previous experience: SQL Server DBA at Atos with stats and nine task tiles (`dba` in `src/data.ts`). The separate Experience & education section was removed.

## v1.8.0 — one Experience timeline and micro-animations
- 04 Experience merges the internship and Atos into one timeline (`src/components/Career.tsx`): Now → 2024 back to university → 2019 Atos. The line fills as you scroll and the year markers stay in view next to each card.
- 05 Projects: filter chips (All, Data & AI, Automation, Software, Documentation) that dim projects outside the chosen area; featured layout with the Self-Service platform large and Wind Energy Analytics and Plantify beside it; projects are picked by id (`areas`, `badge` in `src/data.ts`).
- "More work" row with four items: two documentation projects, design guidelines and D&D Monster Dex.
- Animations: hero headline slides in line by line, section accent lines grow in, the active menu item slides between links, the profile card tilts slightly with the cursor and its skills appear one by one, icons wiggle on hover, the background glow drifts slowly.
- Floating back-to-top button with a scroll progress ring.
- All animations respect "reduce motion".
- Copy and meta: contact, footer, page title and descriptions now say data, AI and enterprise automation.

## v1.9.0 — CV in PDF
- Two-page A4 CV in the portfolio style: `public/Tomasz_Grzeskowiak_CV.pdf`, downloadable from the hero ("Download CV") and the contact section.
- Source in `cv/cv.html`. To rebuild after editing: `npx playwright install chromium` once, then `node cv/build.mjs` (needs `npm i -D playwright`), or open `cv/cv.html` in Chrome → Print → Save as PDF (A4, margins none, background graphics on).
- No phone number in the public CV.

## v1.10.0 — Machine Learning notebooks
- New project "Machine Learning Notebooks" (Data & AI): six Machine Learning 1 assignments done with Mario Iliescu, with a cover (`covers/ml.svg`), result charts, workflow diagram, the six notebooks and engineering highlights, and a "View the code on GitHub" button (`repo` field on a project).
- Study projects shown as a 2×2 grid of wide cards: Machine Learning Notebooks, VIA Calendar, VIA Pets, VIA Hotel.
- Gallery charts are shown whole on a white background (`chart: true` on a shot).
- CV: GitHub link in the header; Machine Learning Notebooks replaces VIA Pets among the selected projects.

## v1.10.1 — one employer name everywhere
- Every mention of the employer reads "Siemens Gamesa · Siemens Energy · Omterra": hero intro, profile card, presentation, page meta and the CV.

## v1.10.2
- Profile card: removed the "Former SQL Server DBA · Atos" line; Atos is covered in Experience.

## v1.11.0 — ready for GitHub Pages
- Public README; version history moved to CHANGELOG.md.
- Open Graph tags point to https://tomasz-grzeskowiak.github.io/ so link previews show the portrait.
- Deploy workflow on current action versions (checkout v5, setup-node v5, upload-pages-artifact v5, deploy-pages v5).
- CV: portfolio address in the header.

## v1.12.0 — Bestiary for D&D 5e
- D&D Monster Dex replaced by Bestiary for D&D 5e, my own rewrite: new description, case study and screenshots from the live app.
- Project pages can link to a live demo next to the GitHub repository (demo in src/data.ts).

## v2.0 to v2.4 — four pages and two data projects (December 2026)
- Four hash-routed pages: Home, Projects, Experience (CV at the top) and About me, plus one page per project.
- Light phthalo-green theme by default, dark theme on request; larger, centred photo on a phthalo banner; a "Right now" box; gentle animations that respect reduced motion.
- Projects ordered: my own projects first, then work, then study projects; study projects use project names only.
- Danish Power Watch: live dashboard screens, why and how in plain words, forecast error chart.
- DK Offshore Watch: new project page with cover, website screens, pipeline and case study; the two Watch projects lead the Projects page.
- Galleries fall back to one column on phones; project overviews can have several paragraphs.
- README rewritten with screenshots of the site.

## v3.0 — editorial redesign (December 2026)
- New look: white ground, navy ink, brass accent and sand details; headings in Newsreader (serif), text in Inter. The phthalo green theme is gone; the dark theme is the same palette at night.
- Light header with the name in serif instead of the dark bar and TG monogram.
- Home rebuilt: large name, role ("Software Engineer, specialising in Machine Learning & AI Engineering"), degree line, short intro and plain links (GitHub — LinkedIn — Download CV — Email) next to a softened portrait; four numbered areas (Data engineering, Automation, Machine learning, Dashboards); a full-width dark case-study band for Danish Power Watch; then the three Explore tiles.
- The profile card, "Right now" box and "How I work" section left the home page.
- Project colour fields, contact card, profile banner and the My story stage moved to the new palette.
- Employer is now Omterra everywhere: site, page meta, README and the CV (PDF and thumbnail rebuilt).
- Playwright is a dev dependency for `node cv/build.mjs`; README screenshots retaken.

## v3.1 — new CV in the site style
- The CV is now a Word document in the portfolio style (white, navy, brass; Georgia headings), built by `cv/build.cjs` and saved as PDF by Word (`npm run cv`). It replaces the HTML CV (`cv/cv.html`, `cv/build.mjs`).
- Downloadable as PDF and Word on the Experience page and in the contact card; new thumbnail.
- Content: Omterra internship, five selected projects (DK Offshore Watch, Danish Power Watch, Self-Service Platform, Plantify, ML notebooks), grouped skills. The public CV has no phone number.

## v3.2 — Certifications & Training
- New "Certifications & Training" section on the Experience page: AZ-900 with its Credly badge, 85 Microsoft Learn certificates and 14 Siemens Energy / Skillsoft courses, grouped by topic. Every certificate opens as an image in the browser; none is downloaded.
- The CV is offered as PDF only; the Word download is gone (`npm run cv` still writes both files).

## v3.3 — ReBite
- New project: ReBite, a food diary for takeaway orders (React, TypeScript, Supabase, PWA). Card first in "My own projects", with a cover, case study, system diagram, features and engineering highlights, plus links to the live app and the MIT-licensed code.
- Gallery with screenshots from the app's demo mode and animated WebP: logging a meal from start to finish, the chef's reactions and the sticker set. Gallery images marked `anim` switch to a still frame with Reduce motion.
- An odd last card in "My own projects" spans the full row.
- Fix: on phones the Previous/Next pager on project pages no longer covers the page header.

## v3.4 — How I work
- About me has a "How I work" section: six traits from my Predictive Index and Praice soft-skill assessments, each backed by something I have done, and an "At my best with" strip.
- The four work-style tags left the "Beyond work" card; the unused home-page `traits` list is replaced by `howIWork`.

## v3.5 — BrickOps
- New project: BrickOps, a project support kit for a fictional manufacturing project (Excel, Power BI, governance, Power Platform designs, an interactive case study). First card in "My own projects", with a cover, case study, system diagram, features, engineering highlights and links to the live site and code.
- Gallery from the live site, the Excel workbook, the Power BI report and the deck, with an animated Material Flow Lab (still frame with Reduce motion).
- On dark project cards the "Open the live demo" button is brass so it stands out.

## v3.6 — project order
- "My own projects": BrickOps and ReBite as the large pair on top, Danish Power Watch and DK Offshore Watch side by side below, then Bestiary and Plantify.
- Fix: large project pairs stack on phones instead of squeezing into two narrow columns.

## v3.7 — Witch & Whiskers
- New project: Witch & Whiskers, a cosy turn-based roguelike in pixel art, playable in the browser.
- Cover from the game's title art, eight-image gallery with a recording of real play, case study and deep dive.

## v3.8 — Witch & Whiskers 1.1
- The game's page follows version 1.1: the Little Witch, four endings by name, the Daily Cellar, English and Polish, the split kitchen shop, a 700 KB file and the v1.1.0 release.
- Gallery retaken from the new version, with a Daily Cellar screenshot in place of the title screen, and the gameplay clip recorded as browser video so the new board motion shows.
- Balance text: gentle, mighty and mixed players now need about the same number of tries.

## v3.9 — Witch & Whiskers in more detail
- Five new pictures in the game's gallery, made by the game's own screenshot tool: eight rooms with their tricks, a sheet of everyone who lives in the cellar, the twelve items, the skill choice between a charm and a hex, and the game in Polish.
- Two more features on the page: charms and hexes, and things to find.
- A short dedication at the end of the project overview.
- Witch & Whiskers credits reworded: my design, development and play-testing first, AI-assisted development named once as the way it was built.

## v3.10 — Daffy
- Witch & Whiskers: Daffy, a little lost mutt, in the overview, the features and the gallery (a new picture of what he does), and the gallery retaken from the new version of the game.

## v3.11 — Easier to share, quicker to load
- Home: three selected projects under "What I do" (BrickOps, ReBite and Witch & Whiskers), a "See my work" button and a "Download CV" button in the hero, and an up-to-date text on the Projects card.
- Omterra is named as "Omterra (formerly Siemens Gamesa · Siemens Energy)" in the hero, on the Experience page, in About me, in the presentation, in the page description and in the CV (PDF, Word file and the thumbnail made again).
- Link previews: a 1200 × 630 picture for the site (photo, name and role) instead of the square photo, and one for every project in `public/og/`, drawn by `npm run og`.
- Share pages: every project has a link at `/p/<id>/` that shows its own title, description and picture in LinkedIn, Slack, Teams and messengers, then opens the project. A "Copy link to share" button on each project page copies it.
- Fonts: the serif font is cut down to the weights and letters the site uses (`scripts/subset-fonts.py`). A first visit loads 157 KB of fonts instead of 432 KB, and the text looks the same.

## v3.12 — My story, rebuilt
- My story (About me) plays by itself in about 1½ minutes. A click or the space bar pauses it, Back, Next and the chapter dots still work, and a thin line shows when the next step comes. With "reduce motion" turned on, it waits for Play.
- Eight chapters instead of nine, each labelled "Chapter N · years". Documentation and design guidelines are now part of the Omterra chapter.
- Real project covers instead of the smiley boxes: VIA Pets, VIA Hotel, VIA Calendar and Plantify in chapter 4, and a new chapter 6 with my own projects (Danish Power Watch, DK Offshore Watch, BrickOps, ReBite, the D&D bestiary and Witch & Whiskers).
- The last slide has buttons: See my projects, Download CV and Email me.
- A text version: the default on phones, and "Read as text" on bigger screens, with the project covers as links. The words of both versions come from `story` in `src/data.ts`.
- The play button on the poster no longer covers the photo.
- Link preview for the site (`public/og/portfolio.jpg`): the word "Portfolio", the field and three project covers, instead of the photo.

## v3.13 — Work history in full
- Physiotherapy (2016 — 2019) has its own card in the work timeline, under Atos: a hospital, two rehabilitation centres and my own practice, often several at the same time, each with its years and what I did there.
- Every job card has the same header: years and type of work, then the job title, then the employer and city. The second Atos role, SQL Capacity Coordinator, sits under it.
- Employers link to their websites, in a new tab: Omterra, Atos, MSWiA Hospital, Kinesis and Neuron. Sites only in Polish say so.
- "Earlier experience" is now "Other work": the warehouse and shop jobs. The REMA 1000 job is called Pick Packer, as on LinkedIn.
- CV: the same physiotherapy entry, and the same order in every job (title, employer, type of work). Still two pages; the picture of page 1 on the Experience page is redrawn.

## v3.14 — Witch & Whiskers: new bosses
- Witch & Whiskers: three new bosses (Mother Fluff, Lady Earl Grey with her knight Sir Kettle, and Baron Von Wardrobe), a miniboss (Lady Looking Glass) and new monsters; 22 rooms instead of 20.
- The picture of everyone in the cellar is now two, Enemies and Friends, each one plain grid; Daffy sits among the friends, without a picture of his own.
- New pictures from the game: the rooms, the board, Grimble, the cards, the stranger and the Daily Cellar.
- The download is the game's new v1.2.0 release, and the game file is about 900 KB.

## v3.15 — Witch & Whiskers: a tidier cast
- New pictures of the enemies, the things to find and the rooms after the rework of the game's cast: doubles removed, an alarm clock, counting sheep and a union cupcake added, books and wisps drawn as families.
- Fifteen things to find instead of twelve; captions updated.
- The download is the game's new v1.3.0 release.

## v3.16 — Project filter
- Choosing an area on the Projects page moves its projects to the top, under a heading with their number; the rest follow below, faded, under "Other projects". The cards glide to their new places (they jump there with "reduce motion").
- Home: Plantify is the first card under "Selected work", and BrickOps has the big case-study section instead of Danish Power Watch.

## v3.17 — BrickOps Handbook
- New project: the BrickOps Handbook, the MkDocs documentation of BrickOps, with its own cover, screenshots and system diagram.
- A project page can point to a related project (`related` in `src/data.ts`); BrickOps and its handbook link to each other.

## v3.18 — SQL Server Reliability Lab
- New project: a SQL Server that is broken on purpose every night, recovered and measured, with its own cover, screenshots of the results page and system diagram. First card under the energy projects, in Automation and Data & AI.

## v3.19 — Home: the eye-catchers first
- Witch & Whiskers, playing by itself, has the big dark section (a still picture with "reduce motion"); Plantify, Danish Power Watch and the SQL Server Reliability Lab are the three cards.
- BrickOps, ReBite and DK Offshore Watch are the covers on the Projects tile.

## v3.20 — Projects: new order
- The SQL Server Reliability Lab and ReBite come first, BrickOps and its handbook share the second row, the energy projects follow.
- BrickOps and the handbook belong to the same areas, and stay side by side with a filter on too.

## v3.21 — Better descriptions, many more pictures
- Machine Learning Notebooks: new description built around the six questions, and seventeen charts and code cells in place of three.
- VIA Calendar, VIA Hotel and VIA Pets have galleries again: two recordings of the running apps, every main screen, the database and class diagrams, and the request routing I wrote for VIA Calendar.
- Bestiary (a recorded walkthrough, dark theme, phone), SQL Server Reliability Lab (dark mode, earlier runs) and BrickOps Handbook (search, data model, two guides) got more pictures.
- Longer, clearer overviews for Plantify, the three VIA projects and four work case studies. Work projects still have no screenshots on purpose.

## v3.22 — VIA Pets without screenshots
- The VIA Pets page keeps its description, system diagram and case study; the screenshot gallery is removed.

## v3.23 — Query Clinic
- New project: Query Clinic, a check-up for T-SQL queries that runs in the browser, with its own cover, screenshots and system diagram. First card under the energy projects, in Software and Data & AI; its page points to the SQL Server Reliability Lab.

## v3.24 — 404: Dinner not found
- New project: 404: Dinner not found, real recipes for what is in your fridge, with its own cover, screenshots and system diagram. Next to Query Clinic, in Software and Data & AI; its page points to ReBite.

## v3.25 — BrickOps Handbook recording
- The BrickOps Handbook page starts with a recording: from a number on a report page, through its measures, to the column behind it. New picture of the home page.

## v3.26 — Projects caught up
- ReBite: the live link opens the demo, with no account; data isolation tests described.
- SQL Server Reliability Lab: a replay of the lost-server drill opens the gallery; runbooks mentioned.
- Bestiary: similar monsters (k-NN), with a picture and an honest check of the method.
- Danish Power Watch: the late publications and the fix, with a new picture of the accuracy section.
- 404: Dinner not found: remembers the last list. Test numbers updated everywhere.

## v3.27 — Query Clinic and BrickOps, measured
- Query Clinic: a recording, the measurements on SQL Server 2025, and corrected scores of the model trial (the first count was too lenient).
- BrickOps: results of real AI runs on four meeting notes, with what the validator caught and what it could not.

## v3.28 — Witch & Whiskers, measured
- Witch & Whiskers: the balance chart from 600 bot players, and the 67 browser tests that run before every release.

## v3.29 — So, What’s the Plan?
- New project: So, What’s the Plan?, a planner for outings in Aarhus on a map lit by the real sun, with a recording of one evening, four pictures of plans on a computer and a phone, and the results of its four trials.

## v3.30 — Dinner not found: wild card and Polish
- 404: Dinner not found: the wild card (a dish invented by AI and checked by a program), the Polish version, two new pictures and the results of both trials.

## v3.31 — DK Offshore Watch, confirmed on another year
- DK Offshore Watch: the wave limit checked on 306 days of 2024 (1.51 m, against 1.45 m in the same months of 2025), a new picture, and corrected numbers for the plain S-curve and the tests.

## v3.32 — A new order
- Home: DK Offshore Watch, SQL Server Reliability Lab and So, What’s the Plan? are the selected work.
- Projects: SQL Server Reliability Lab and So, What’s the Plan? first, then BrickOps with its handbook, then the two energy projects. Both pairs stay side by side under every filter. The apps, the game and the study project are below.

## v3.33 — The SQL projects together
- Projects: SQL Server Reliability Lab and Query Clinic share the first row, and So, What’s the Plan? moves next to 404: Dinner not found.
- So, What’s the Plan? is marked as work in progress on its card, its page and in the README.

## v3.34 — Dinner not found: checked translations
- 404: Dinner not found: how the page catches wrong amounts when Chrome translates a recipe, and 36 tests.

## v3.35 — Company logos in Experience
- Experience: company logos on the job cards. Omterra, with its earlier names Siemens Gamesa and Siemens Energy marked as "formerly", and Atos.

## v3.36 — The rest of the logos
- Experience: logos of the MSWiA Hospital, Kinesis and Neuron next to each job in the physiotherapy card, and of VIA University College at the return to university.

## v3.37 — English, Polish and Danish
- The whole site in Polish and Danish too, with a switcher in the top bar: pages, case studies, captions, technical details and the presentation. English stays the default. The choice is remembered, and a link with `?lang=pl` or `?lang=da` opens in that language.
- `npm run i18n` checks that every text is translated, with the same numbers. The build runs it.

## v3.38 — SLAVA and a Games category
- SLAVA: milk and honey, a real-time strategy game in Godot 4: case study with four films, nine pictures, a diagram and engineering notes, in English, Polish and Danish.
- Projects: a new filter, Games, and the games in a group of their own at the end of the page.

## v3.39 — The plain address is always English
- The site no longer remembers the last language: the plain address opens in English for everybody. Polish and Danish stay one click away, and links with `?lang=pl` or `?lang=da` work as before.

## v3.40 — One wording for authorship
- Every own project names the author and the AI support in the same way: on the project page, in the contribution card and in the README of its repository. Team projects keep the credit of the team.

## v3.41 — Applied Skills and SQL training
- Experience: two more highlighted certificates under AZ-900: Microsoft Applied Skills in Power Automate, with a link to verify it, and a 40-hour course in SQL database administration (PSinf, 2019). Both are in the education section too.
- Power Platform: a new learning path with three modules. The Microsoft Learn totals are up to date.

## v3.42 — Applied in practice
- Certifications & Training: the SQL course, Data & Analytics, AI & Machine Learning and Cloud & Data Fundamentals now say where the skills were used, like Power Platform already did. Project names open their case studies.

## v3.43 — Games right after my own projects
- Projects: the games moved from the end of the page to just below my own projects, above the work from industry. The filters use the same order.

## v3.44 — Applied Skills in practice
- Certifications & Training: the Applied Skills card in Power Automate says that the skill is used in the internship at Omterra.

## v3.45 — Links to the schools
- Experience: the three universities in the education section link to their websites.
- Experience: the word "formerly" is gone from the row of company logos. The company line above it still says it.

## v3.46 — Power Apps, and Azure in practice
- Certifications & Training: the AZ-900 card says that the knowledge was used at Atos, with Azure SQL databases.
- Certifications & Training: a second Microsoft Applied Skills card, canvas apps with Power Apps, with a link to verify it.
- Power Platform: a new learning path in canvas apps with three modules, and the one in automated processes opens its certificate. The Microsoft Learn totals are up to date.

## v3.47 — Both physiotherapy degrees
- Education, the presentation and the CV name the BSc and the MSc in Physiotherapy, not only the MSc.

## v3.48 — Font licences
- `licences.txt` on the site names the authors of the three fonts (Inter, Newsreader, JetBrains Mono) and holds their licence, the SIL Open Font License 1.1.

## v3.49 — The test of So, What's the Plan? in plain words
- So, What's the Plan?: the point about the four test rounds says what was tested, what a pass was and what came out. In three languages.
