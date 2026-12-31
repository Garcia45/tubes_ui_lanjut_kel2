---
version: alpha
name: SI-23-02 Collective
description: Portfolio of six Information Systems students. A character-select opening with all six members, flat boxes and bands in dark blues, maroons and one brick, and work drawn as flows.
colors:
  primary: "#161B26"
  on-primary: "#FFFFFF"
  primary-hover: "#343B4A"
  on-band: "#FFFFFF"
  figure: "#DFE4EB"
  member-farhan: "#4B6079"
  member-rayhan: "#8A4A3C"
  member-fahry: "#1B2F5B"
  member-yonathan: "#275566"
  member-fathir: "#6B2230"
  member-charles: "#43242C"
  light:
    surface: "#DFE4EB"
    on-surface: "#161B26"
    on-surface-secondary: "#4A5160"
    name-idle: "#5A6170"
    outline: "#4A5160"
    skeleton: "#C9D0DA"
    figure-idle: "#8E97A6"
  dark:
    surface: "#121826"
    on-surface: "#EEF1F6"
    on-surface-secondary: "#A9B1C0"
    name-idle: "#8A93A5"
    outline: "#A9B1C0"
    skeleton: "#232B3C"
    figure-idle: "#566075"
    figure: "#A9B1C0"
    member-farhan: "#56708F"
    member-rayhan: "#9A5545"
    member-fahry: "#2C4A8A"
    member-yonathan: "#2F687C"
    member-fathir: "#842B3D"
    member-charles: "#6A3945"
typography:
  display-project:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 98px
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -0.01em
  display-page:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 91px
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -0.01em
  display-member:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 84px
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: -0.01em
  member-name:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1
  band-title:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 60px
    fontWeight: 700
    lineHeight: 0.95
  heading-lg:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 42px
    fontWeight: 700
    lineHeight: 1
  flow:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 42px
    fontWeight: 700
    lineHeight: 1.1
  name-secondary:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 38px
    fontWeight: 700
    lineHeight: 1.1
  heading-md:
    fontFamily: Sofia Sans Extra Condensed
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.05
  bio:
    fontFamily: Sofia Sans
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.4
  lead:
    fontFamily: Sofia Sans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.35
  body-lg:
    fontFamily: Sofia Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Sofia Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Sofia Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
  small:
    fontFamily: Sofia Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  sm:
    display-member:
      fontFamily: Sofia Sans Extra Condensed
      fontSize: 56px
      fontWeight: 700
      lineHeight: 0.92
    member-name:
      fontFamily: Sofia Sans Extra Condensed
      fontSize: 24px
      fontWeight: 700
      lineHeight: 1
    band-title:
      fontFamily: Sofia Sans Extra Condensed
      fontSize: 56px
      fontWeight: 700
      lineHeight: 0.95
    heading-lg:
      fontFamily: Sofia Sans Extra Condensed
      fontSize: 44px
      fontWeight: 700
      lineHeight: 1
    flow:
      fontFamily: Sofia Sans Extra Condensed
      fontSize: 32px
      fontWeight: 700
      lineHeight: 1.15
rounded:
  none: 0px
  control: 4px
spacing:
  xs: 8px
  sm: 12px
  md: 20px
  lg: 40px
  xl: 64px
  2xl: 80px
  3xl: 96px
  margin-mobile: 20px
  margin-desktop: 76px
motion:
  opening:
    duration: 700ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  select:
    duration: 280ms
    timingFunction: ease
  figure-step:
    duration: 320ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  band-sweep:
    duration: 420ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  page-change:
    duration: 420ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
  press:
    duration: 160ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  flow-draw:
    duration: 600ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: 44px
    padding: 24px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-primary-dark:
    backgroundColor: "{colors.dark.on-surface}"
    textColor: "{colors.dark.surface}"
  text-link:
    textColor: "{colors.light.on-surface}"
    typography: "{typography.body}"
  member-photo-box:
    backgroundColor: "{colors.member-fahry}"
    textColor: "{colors.on-band}"
    typography: "{typography.member-name}"
    rounded: "{rounded.none}"
    width: 240px
    height: 240px
  member-photo-box-idle:
    backgroundColor: "{colors.light.skeleton}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.none}"
    width: 240px
    height: 240px
  member-photo-box-idle-dark:
    backgroundColor: "{colors.dark.skeleton}"
    textColor: "{colors.dark.on-surface}"
  name-idle:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.name-idle}"
    typography: "{typography.name-secondary}"
  name-idle-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.name-idle}"
  band-farhan:
    backgroundColor: "{colors.member-farhan}"
    textColor: "{colors.on-band}"
    rounded: "{rounded.none}"
    padding: 40px
  band-farhan-dark:
    backgroundColor: "{colors.dark.member-farhan}"
    textColor: "{colors.on-band}"
  band-rayhan:
    backgroundColor: "{colors.member-rayhan}"
    textColor: "{colors.on-band}"
    rounded: "{rounded.none}"
    padding: 40px
  band-rayhan-dark:
    backgroundColor: "{colors.dark.member-rayhan}"
    textColor: "{colors.on-band}"
  band-fahry:
    backgroundColor: "{colors.member-fahry}"
    textColor: "{colors.on-band}"
    rounded: "{rounded.none}"
    padding: 40px
  band-fahry-dark:
    backgroundColor: "{colors.dark.member-fahry}"
    textColor: "{colors.on-band}"
  band-yonathan:
    backgroundColor: "{colors.member-yonathan}"
    textColor: "{colors.on-band}"
    rounded: "{rounded.none}"
    padding: 40px
  band-yonathan-dark:
    backgroundColor: "{colors.dark.member-yonathan}"
    textColor: "{colors.on-band}"
  band-fathir:
    backgroundColor: "{colors.member-fathir}"
    textColor: "{colors.on-band}"
    rounded: "{rounded.none}"
    padding: 40px
  band-fathir-dark:
    backgroundColor: "{colors.dark.member-fathir}"
    textColor: "{colors.on-band}"
  band-charles:
    backgroundColor: "{colors.member-charles}"
    textColor: "{colors.on-band}"
    rounded: "{rounded.none}"
    padding: 40px
  band-charles-dark:
    backgroundColor: "{colors.dark.member-charles}"
    textColor: "{colors.on-band}"
  input:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: 44px
    padding: 16px
  input-placeholder:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface-secondary}"
  input-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.on-surface}"
  input-placeholder-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.on-surface-secondary}"
  toast:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    padding: 20px
    width: 480px
  toast-dark:
    backgroundColor: "{colors.dark.skeleton}"
    textColor: "{colors.dark.on-surface}"
  skeleton:
    backgroundColor: "{colors.light.skeleton}"
    rounded: "{rounded.none}"
  skeleton-dark:
    backgroundColor: "{colors.dark.skeleton}"
    rounded: "{rounded.none}"
---

# SI-23-02 Collective

## Overview

This is the portfolio of Kelompok 2, six Information Systems students from class SI-23-02. The visitors are their lecturer and classmates, who want to know who is in the group and what each project does.

Information systems are about where data goes. Every project is therefore shown as its own data flow, drawn with large words and thin lines. 

The site opens like the character select screen of a game: all six members stand in one row, and the visitor picks one. Only the idea is borrowed. There are no game frames, glows, levels or power bars.

The home page shows who the members are and one work by each. Picking a member keeps the page in place: that member stays in colour, the other five turn grey, and that member's role and projects appear below. Picking a project opens its detail page. All projects together are on the Proyek page.

The result is direct and calm: large names, flat dark blocks of blue, maroon and brick, and a grey-blue page that lets them sit quietly next to each other.

## Colors

- **Page (#DFE4EB):** a grey-blue, not white. Pure white next to these dark colours was too harsh. In dark mode the page is night blue `#121826`.
- **Ink (#161B26):** text and the main button. In dark mode text is `#EEF1F6`. There is no separate accent colour.
- **Member colours:** dark blues and maroons, plus one brick for Rayhan. All of them are deep, never bright or pastel, and neighbours in the row are always different colours. Text and flow lines on them are always white, in both modes. In dark mode each one is slightly lighter, so that it does not sink into the page.
- **Greys:** `#4A5160` for secondary text and field borders, `#5A6170` for the names of members who are not selected, `#C9D0DA` for their photo boxes and `#8E97A6` for their figures. In dark mode the placeholder figures are `#A9B1C0`, so they do not glare.

| Member | Light mode | Dark mode |
| :--- | :--- | :--- |
| Farhan | `#4B6079` steel blue | `#56708F` |
| Rayhan | `#8A4A3C` brick | `#9A5545` |
| Fahry | `#1B2F5B` dark blue | `#2C4A8A` |
| Yonathan | `#275566` petrol | `#2F687C` |
| Fathir | `#6B2230` maroon | `#842B3D` |
| Charles | `#43242C` dark wine | `#6A3945` |

A project by one member takes that member's colour, so a maroon row opens a maroon page. A project by several members is a group project: it belongs to nobody in particular and uses the neutral `#333A47` (dark mode `#454E60`). Inside one member's own project list, every row keeps that member's colour. Neighbours with the same colour are separated by a 2px line in the page colour.

## Typography

There is one family in two widths. **Sofia Sans Extra Condensed Bold** is for names, titles, headings and flow words: it lets the longest name, "Muhammad Rayhan Garcia Lubis", fit a 220px column at 30px and two lines at 84px. **Sofia Sans** is for everything that is read as a sentence.

- Use sentence case everywhere. Product names keep their own spelling.
- From 768px up, the root size is 87.5%, so everything set in rem shrinks together. Body text is 16px there and 18px on mobile. Only breadcrumbs and the footer are smaller: 14px on desktop, 16px on mobile.
- Paragraphs are at most 65 characters wide.
- Emphasis comes from size. Do not use italics or underline anything that is not a link.
- NIM and other numbers use Sofia Sans with tabular figures, not a monospace font.
- "SI-23-02" never breaks across lines.
- If Sofia Sans Extra Condensed is unavailable, use Archivo Narrow Bold.

Mobile sizes are in the `sm` group. On mobile, `display-project` and `display-page` also drop to about 52px. All of these may wrap between words.

## Layout

- Desktop is a 12-column grid with a 35px gutter. Side margins are 5% of the width, at least 40px. Content stops at 1480px on wide screens, while bands continue to the screen edges.
- Home opening: the team name "SI-23-02 Collective" at display-page size, two short lines of text, then six members in a single row of equal columns, inside the side margins and edge to edge on mobile. Each has a 1:1 photo box with the name under it. The opening, the row and the start of the next section fit a 1520 by 825 screen. The row stays at six columns down to 768px, with names scaling down to 21px.
- Below the row: a heading and six project rows, one per member, 84px tall. With a member selected, this becomes the role on one line and that member's project rows, edge to edge, with nothing beside them.
- On mobile the members are three columns by two rows, with 1:1 boxes. With a member selected they become one row of six small boxes without names, and the full name appears below.
- Project band: title and facts in 5 columns, flow in 7. Height follows the content, so bands differ in height.
- Detail pages: reading column in 7 columns, facts in 4 columns starting at column 9.
- Mobile, below 768px: one column, 20px margins, no sideways scrolling.
- Leave 96px between sections and 20px between paragraphs. Bands have no space between them.
- Everything is left aligned.

## Elevation & Depth

There is none. No shadows, blur, glass or layered panels. Areas are separated by colour and by empty space. The simulation panel, which opens over the page, is marked by a 1px outline.

## Shapes

- Photo boxes and bands have square corners and touch their neighbours. Bands reach both screen edges.
- Photos are cut out and end at the bottom edge of their box. They have no frame.
- Buttons, fields, notifications and the simulation panel have 4px corners.
- Flow lines are 2px white with small open arrowheads. No other decorative shapes are used.

## Motion & Micro-interaction

Motion explains what just happened: who was picked, and where a page came from. It is plain CSS and the browser's View Transitions, without a library. All of it lives in `frontend/src/assets/motion.css` and `frontend/src/utils/motion.js`. The principles come from [emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT).

- **Opening:** the team name rises letter by letter, then the six figures rise into their boxes one after another, with shrinking gaps. This plays once per visit, not on every return to the home page.
- **Choosing a member:** the others fade to grey in 280ms while the chosen figure steps forward by 10%. The role rises in, and the project rows are swept with colour from the left. The row itself does not move on desktop. On mobile, the boxes glide from two rows into one.
- **Changing page:** the row or photo box that was clicked grows into the coloured header of the next page, and its title or figure travels with it. The rest crossfades.
- **Scrolling:** the six work rows are swept with colour, and text blocks rise by 14px, as they enter. Browsers without scroll-driven animation show them at once.
- **Pointing and pressing:** the figure grows by 10%, a project title moves 12px, and buttons shrink to 97% while pressed.
- **Pointing at a project row:** a light band slides in from the side the pointer came from and leaves where it went, so it seems to glide from row to row. It repeats the title, then shows the role or category and the first three technologies. The text stands still. In dark mode the band is `#232B3C` with light text. Touch screens do not get it. The idea comes from Flowing Menu on reactbits.dev, rewritten in CSS.
- **Filtering projects:** removed bands fade out and the rest slide into place.
- **Flow lines** draw once from start to end in 600ms. The words are visible from the start.
- Hovering a grey member shows their colour again, as a preview.
- Animate only transform, opacity, clip-path and colour. Never delay a click. Nothing loops.
- With reduced motion turned on, nothing animates.

## Voice & Content Strategy

- Interface text is Indonesian, plain and short. Say what the thing is or does.
- Buttons name their action: "Lihat Profil Lengkap", "Coba Lagi", "Reset Filter".
- Errors say what went wrong and how to fix it.
- Show a member's role only after they are selected, on their profile, and as "Peran di proyek ini" on a project. The row of six shows names only.
- Do not invent figures, testimonials, clients or awards.

## Components

- **Header:** one 64px row without a border. Site name on the left, text links on the right. The current page's link is underlined.
- **Member row:** six toggle buttons, one per member, each with a square photo box and the full name under it. Boxes and names each start at the same height across the row. None is selected at first.
- **Selected member:** keeps their colour and ink name. The other five get a grey box, a greyscale photo and a grey name, and stay clickable. Clicking the same member again, "Lihat semua anggota" or Escape clears the selection. Left and right arrow keys change member. Screen readers hear which member is selected, so colour is not the only signal.
- **Member role:** the role at 46px condensed directly under the row, with "Peran dalam pengembangan situs ini" below it. On the right are the number of projects and the filled button "Lihat Profil Lengkap", always above the project list so nobody has to scroll to find it. NIM and bio are on the profile page only.
- **Project detail:** opens from a project row. The order is fixed: what the website is about, what this member did (role and tasks), problem, solution, main features, then the flow. The breadcrumb leads back to the home page with the member still selected, or to the project list for a group project. Contributors without a role yet are named together in one line.
- **Project row:** one link, 84px tall. Title on the left; owner or "Proyek kelompok" on the right, or the member's role in that project when a member is selected (the category or "Proyek kelompok" until the role is filled in). The year of a project is not shown anywhere. Group projects are left out of "Proyek pilihan" on the home page. Rows of the same colour are separated by a 2px line in the page colour. A member without projects gets one sentence instead of rows.
- **Member photo:** one person, facing the camera, from head to chest. The background is removed (PNG or WebP), so the person stands on the member's colour, and the image ends at the shoulders. A JPG keeps its own background and fills the whole box, so use it only as a stopgap. All six use the same distance, camera height and light. Until a photo exists, use the flat `#DFE4EB` silhouette.
- **Project band:** the whole band leads to the project page. It holds the title, subtitle, technologies as comma-separated text, contributor, "Baca Detail" and the flow. On hover the title moves 12px to the right.
- **Flow:** the shape follows the project's real process. Use a staircase for stages, a straight line for a handover, a closed rectangle for something that works on its own or offline, and a split for one source with several destinations. Neighbouring projects should not share a shape. Screen readers get the same flow as an ordered list.
- **Placeholder project:** until a project has real content, use "Judul Proyek", "Deskripsi Singkat" and "Langkah 1", never an invented project.
- **Filter row:** search, text tabs, member select and result count, directly on the page. The active tab is underlined.
- **Fact list:** label in secondary text, value below it in ink.
- **Button:** one filled style, for the single main action of a view. Everything else is an underlined text link or text button, except "Kembali".
- **Back button:** "Kembali", an outlined button in the text colour, above the breadcrumb or the page title on every page except Home. It returns to the previous page. Opened straight from a link, it goes to the page above: the project list, "Tim Kami" or Home.
- **Form field:** label above, 1px border, 52px tall on mobile and 44px on desktop. Used for the search field and the member select on the Proyek page. The site has no contact form.
- **Contact list:** one plain row per member with the full name and the links GitHub, LinkedIn, Email and Instagram in aligned columns. No photos or boxes. A link that does not exist yet is left out.
- **Wording:** headings are short noun phrases, such as "Ringkasan", "Peran dan tanggung jawab", "Fitur utama" and "Alur sistem". No nicknames and no conversational headings. Full names are used everywhere.
- **Contact link:** a logo with its name next to it (20px on mobile, 17.5px on desktop, following the text scale), in the text colour of the area. The logo already marks it as a link, so the underline appears on hover only. Every member shows all four, two by two on mobile and in one line on desktop. A link without an address is left out.
- **Notification:** an ink bar at the bottom right, full width on mobile, with a "Tutup" button. In dark mode it is `#232B3C` with light text and a 1px border.
- **Loading:** flat blocks in the skeleton colour, matching the size of the real text.
- **Empty and error states:** left-aligned heading, one sentence and one action.
- **Keyboard focus:** a 3px outline with a 3px gap. It uses the text colour of the area it is on: ink on the page, white on bands.
- **Tap targets:** at least 44px tall.

## Do's and Don'ts

- Do let names, titles and flows be the largest things on the page.
- Do keep member colours on photo boxes, project rows and bands only.
- Do give each new project a flow taken from how it really works.
- Do check that long names and titles fit at 390px.
- Don't use cards, card grids or rounded containers.
- Don't use icons, except the logos on contact links and the browser tab icon: the Kelompok 2 logo, a "2" on torn paper. It follows the browser theme: `#161B26` paper with a white 2 in light, white paper with a `#161B26` 2 in dark. Don't use chips, badges, avatars or initials in boxes.
- Don't use gradients, shadows, glows or thick outlines around coloured areas.
- Don't use serif, italic or monospace type, or small uppercase labels.
- Don't put member colours on buttons, links or text.
- Don't show large statistics.
- Don't turn the members into cards with gaps, frames or rounded corners.
- Don't use generated photos of people.
