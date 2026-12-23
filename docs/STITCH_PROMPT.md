# Prompt Stitch: rombak UI SI-23-02 Collective

> **Catatan warna:** mockup Stitch dibuat dengan warna awal (putih, biru muda, merah muda, hijau, kuning). Web memakai warna final di [`DESIGN.md`](../DESIGN.md): dasar abu kebiruan dengan biru dan maroon. Susunannya tetap sama.

## Cara pakai

1. Buat project baru di Stitch, pilih mode **Web**, lalu masukkan design system dari [`DESIGN.md`](../DESIGN.md). Kalau Stitch tidak menampilkan opsi impornya, lewati saja: aturan pentingnya sudah ada di Prompt 1.
2. Paste **Prompt 1**. Jangan lanjut sebelum hasilnya benar, karena semua layar lain mengikutinya.
3. Paste **Prompt 2** sebagai layar baru: Beranda yang sama setelah satu anggota dipilih.
4. Pilih lagi layar Beranda dari Prompt 1, lalu paste **Prompt 3** untuk melanjutkannya ke bawah.
5. Paste Prompt 4 sampai 11 satu per satu, jangan digabung. Siluet hitamnya nanti diganti foto asli kalian. Jangan minta Stitch membuat wajah.
6. Kalau hasilnya kembali terlihat generik, paste **Prompt koreksi**.

Instruksinya berbahasa Inggris supaya istilah desainnya tidak ambigu. Semua teks yang tampil di layar tetap bahasa Indonesia dan diambil dari data project, kecuali isi proyek yang masih template.

## Keputusan desain

Token, komponen, dan aturan lengkapnya ada di [`DESIGN.md`](../DESIGN.md). Kalau ada yang berbeda, `DESIGN.md` yang berlaku.

**Ide utama:** Sistem Informasi mengurus ke mana data mengalir. Jadi setiap proyek diwakili alur datanya sendiri, bukan kartu berisi ikon.

| Aspek | Sekarang | Baru |
| :--- | :--- | :--- |
| Pembuka | Judul, paragraf, dua tombol, daftar kecil | Layar pilih anggota seperti pilih karakter di game: enam foto kotak berjajar dalam satu baris |
| Anggota | Muncul tiga kali: pembuka, kartu, footer | Satu kali di pembuka. Saat dipilih, kotaknya tetap berwarna, lima lainnya menjadi abu-abu, dan proyeknya muncul di bawah |
| Karya di Beranda | Grid kartu proyek | Satu baris warna per anggota, dengan warna kotak fotonya |
| Halaman Proyek | Tidak ada | Halaman sendiri: bidang warna selebar layar, tiap proyek punya bentuk alur sendiri |
| Warna | Krem atau hitam dengan aksen terakota | Putih dan tinta, ditambah empat warna stopmap: biru, merah muda, hijau, kuning |
| Huruf | Newsreader miring, Plus Jakarta Sans, JetBrains Mono | Satu keluarga: Sofia Sans Extra Condensed dan Sofia Sans |
| Keahlian dan teknologi | Deretan chip | Teks biasa dipisah koma |

**Isi Beranda:** siapa anggotanya dan satu karya dari tiap orang. Setelah satu anggota dipilih, bagian karya berganti menjadi jobdesk orang itu, lalu daftar proyeknya selebar layar. Klik satu proyek untuk membuka detailnya: webnya tentang apa, apa yang dikerjakan orang itu, lalu masalah, solusi, dan fiturnya. NIM dan bio hanya ada di halaman profil. Semua terjadi di halaman yang sama, dan nama kelompok tetap terlihat. Pencarian dan filter ada di halaman Proyek. Bagian Kontak berisi daftar kontak enam anggota, tanpa form.

**Isi proyek:** semua proyek di mockup masih template ("Judul Proyek", "Langkah 1"), dan profil semua anggota memakai susunan yang sama. Isi aslinya menyusul.

**Foto:** satu orang per foto, menghadap kamera, terlihat dari kepala sampai dada, format kotak 1:1. Pakai jarak kamera, tinggi kamera, dan cahaya yang sama untuk semua anggota. Hapus latarnya dan simpan sebagai PNG transparan, supaya warna kotaknya terlihat di belakang orangnya.

**Warna anggota:** Farhan biru, Rayhan merah muda, Fahry hijau, Yonatahan kuning, Fathir biru, Charles merah muda. Warna ini ikut ke baris proyek di Beranda dan halaman profil.

**Arah lain yang dipertimbangkan:**

- *Lembar absensi atau tabel matriks:* dekat dengan dunia kampus, tetapi tabelnya akan tampak kosong selama proyek anggota belum lengkap.
- *Daftar nama raksasa dengan satu foto yang berganti:* sudah dicoba di Stitch, tetapi anggota lain tidak terlihat sebelum namanya dipilih.
- *Enam panel tegak berdampingan:* fotonya terasa terlalu panjang.
- *Kotak 4:3 dalam dua baris:* anggota tidak lagi berjajar enam.
- *Anggota terpilih memenuhi layar:* sudah dicoba di Stitch, tetapi nama kelompok dan barisan anggota hilang.
- *Bidang kuning "Cara kami membuat situs ini":* diganti karya tiap anggota.

**Warna dan kontras** (teks tinta `#16181D`):

| Warna | Hex | Kontras |
| :--- | :--- | :--- |
| Putih | `#FFFFFF` | 17.76 |
| Biru | `#7FB2E5` | 7.95 |
| Merah muda | `#F29CB0` | 8.59 |
| Hijau | `#7CC08A` | 8.26 |
| Kuning | `#F7CE3E` | 11.71 |

---

## Prompt 1: Beranda, pilih anggota

```text
Design a desktop web page, 1440px wide: the home page of "SI-23-02 Collective", the portfolio of six Information Systems students in Indonesia. Visitors are their lecturer and classmates. The page answers two questions: who is in the group, and what has each of them made. All visible text is Indonesian. Use my text exactly and add none.

IDEA
Information systems are about where data goes, so each project page shows its work as a flow. The home page opens like the character select screen of a game: all six members stand in one row, and the visitor picks one. It borrows the idea only, not game graphics.

STYLE
- Page #FFFFFF. Text #16181D. Secondary text #565B66.
- Four flat colours, like Indonesian paper office folders: blue #7FB2E5, pink #F29CB0, green #7CC08A, yellow #F7CE3E. They fill the member photo boxes and the project rows, always with #16181D text.
- Names, titles and headings: Sofia Sans Extra Condensed Bold, sentence case, tight line height. If unavailable, use Archivo Narrow Bold.
- Everything else: Sofia Sans, 18px, line height 1.5. Smallest size 16px.
- Left aligned, 40px side margins, content uses the full width.
- Photo boxes and rows have square corners and no outline, and reach the screen edges.
- Links are underlined text.

HEADER
One 64px row, no border. Left: "SI-23-02 Collective" in semibold text. Right: text links "Tim Kami", "Proyek", "Kontak", and the text button "Mode gelap".

OPENING, header and opening together fit one 1440 by 900px screen
40px below the header, a heading at 80px condensed, left aligned, on two lines: "Kami Kelompok 2 dari kelas SI-23-02," / "S1 Sistem Informasi."
Under it, one line of 24px text: "Pilih salah satu untuk berkenalan."
40px below that, six members in ONE row of six equal columns, edge to edge across the full 1440px, each 240px wide. Never wrap them into two rows. At the top of each column is a square photo box, 240 by 240px, filled with one flat colour. The six boxes line up exactly at the top, touch each other, and have square corners, no gaps and no outlines:
1. Blue: Farhan
2. Pink: Muhammad Rayhan Garcia Lubis
3. Green: Muhamad Fahry Ar Raafi
4. Yellow: Yonatahan Hezron
5. Blue: Muhammad Fathir Arhaj
6. Pink: Charles Prayoga Sanjaya
In each photo box: one person, centred, about 210px tall, seen from head to chest and cut off by the bottom edge of the box. Real cut-out photos come later. For now draw a flat #16181D silhouette of head, shoulders and chest, with no face and no details. Same size and position in all six. Do not generate real people.
Under each box, on the white page: the full name, 40px condensed, #16181D, 16px from the left edge of its column, wrapping between words on up to three lines. All names start at the same height.
Nothing else: no NIM, bio, buttons or labels. All six are equal; none is selected.

ONE WORK PER MEMBER, on white, 72px space above
Heading, 56px condensed, 40px side margin: "Satu karya dari tiap anggota"
32px below it, six flat rows, edge to edge, touching each other, each 112px tall. Every row is one link: "Judul Proyek" on the left at 56px condensed, the member's name on the right at 18px, both vertically centred, 40px side margins. Each row has the same colour as that member's photo box:
1. Blue: Farhan
2. Pink: Muhammad Rayhan Garcia Lubis
3. Green: Muhamad Fahry Ar Raafi
4. Yellow: Yonatahan Hezron
5. Blue: Muhammad Fathir Arhaj
6. Pink: Charles Prayoga Sanjaya
Below the rows, one link: "Lihat Semua Proyek".
"Judul Proyek" is placeholder text. Keep it exactly and do not invent project names.

DO NOT ADD
Photo boxes with rounded corners, spacing or white frames, tall portrait photos, a second row of members, game-style frames, glows, levels or power bars, a project grid, cards, icons, pills or chips, badges, gradients, shadows, monospace, serif or italic type, small uppercase labels, step numbers, statistics, avatars, initials in boxes, or a pair of hero buttons.
```

## Prompt 2: Beranda, satu anggota terpilih

```text
Create a new desktop screen, 1440px wide: the same home page after the visitor clicks "Muhammad Rayhan Garcia Lubis". It is the same page, not a new one. The header, the heading and the row of six members stay exactly where they are, at the same size. Only the colours in the row and the content below it change. All text is Indonesian; use it exactly.

UNCHANGED
The header, and the heading at 80px condensed on two lines: "Kami Kelompok 2 dari kelas SI-23-02," / "S1 Sistem Informasi."

LINE UNDER THE HEADING
Replace "Pilih salah satu untuk berkenalan." with the underlined text button "Lihat semua anggota", 24px, in the same place.

ROW OF SIX MEMBERS, same six square photo boxes, 240 by 240px, same names under them at 40px condensed
- Muhammad Rayhan Garcia Lubis, second from the left, is selected: pink #F29CB0 box, #16181D figure, #16181D name. Exactly as before.
- The other five are grey: #E6E8EC box, #6B707B figure, #6B707B name. They stay fully visible and clickable.
Do not enlarge, move, raise or outline the selected member. Colour alone shows the selection.

BELOW THE ROW. This replaces "Satu karya dari tiap anggota". One column at full width, nothing beside it.
On white, 32px space above, one line with 40px side margins: on the left the member's role at 64px condensed, "UI/UX Designer & Design System Lead"; on the right, on the same baseline, "3 proyek" at 18px.
24px below it, three rows from the left screen edge to the right screen edge, each 112px tall, all pink #F29CB0 like the selected box, square corners, separated only by a 2px #16181D line. Each row is one link: "Judul Proyek" on the left at 56px condensed, "Kategori, Tahun" on the right at 18px, #16181D text, 40px side padding.
Below the rows, on white, one underlined link: "Lihat Profil".
"Judul Proyek" and "Kategori, Tahun" are placeholder text. Keep them exactly and do not invent projects.

Do not add a large portrait, a full-screen coloured stage, a second row of members, a popup, arrows, dots, cards, rounded corners, frames, glows, statistics, skill bars, levels, badges, chips, icons, shadows, gradients, a NIM, a bio or a side column.
```

## Prompt 3: Beranda, bagian bawah

```text
Continue the same home page below the link "Lihat Semua Proyek". Keep everything above unchanged. Same style: white page, #16181D text, #565B66 secondary text, Sofia Sans Extra Condensed Bold for headings, Sofia Sans for the rest, left aligned, 40px side margins. All text is Indonesian; use it exactly.

SECTION "Tentang situs ini", on white, 96px space above
Heading at 56px condensed in the left 4/12. In the right 8/12, two paragraphs at 20px, at most 65 characters per line, one under the other:
"Profil keahlian dan karya enam anggota sebelumnya terpencar di CV, repositori pribadi, dan berkas presentasi terpisah."
"Situs ini menyajikan direktori profil terpusat untuk enam anggota, dan katalog proyek Sistem Informasi dengan pencarian langsung, filter kategori, dan penyaringan per anggota."
Under them, a plain two-column definition list, with the term in semibold on the left and its description on the right, 24px between rows, no lines and no boxes:
"Visibility of System Status" - "Skeleton loader, indikator sync API, dan notifikasi toast selalu memberi tahu kondisi sistem."
"User Control & Freedom" - "Reset filter instan, breadcrumb navigasi, tombol kembali, serta pengalih tema gelap/terang yang tersimpan."
"Error Prevention & Recovery" - "Tampilan ErrorState dengan tombol Coba Lagi yang memulihkan data."
"Consistency & Standards" - "Tipografi terukur, komponen tombol dan label seragam, serta kontras warna yang ramah mata di dua mode."

SECTION "Kontak", on white, 96px space above
Left 4/12: heading "Kontak" at 56px condensed. Below it one underlined link, 18px: "Repository GitHub".
Right 8/12: a plain list of six rows placed directly on the page, each 56px tall, no lines, boxes or background. In each row the full name on the left at 20px semibold, then three underlined links at 18px: "Email", "GitHub", "LinkedIn". The links line up in the same three columns in every row.
Farhan
Muhammad Rayhan Garcia Lubis
Muhamad Fahry Ar Raafi
Yonatahan Hezron
Muhammad Fathir Arhaj
Charles Prayoga Sanjaya

FOOTER, on white, one row of 16px text, 40px padding
Left: "© 2026 Kelompok 2 (SI-23-02)". Middle: "API: HTTP 200 OK". Right: an underlined text button "Simulasi Loading / Error API".

Do not repeat the list of members in the footer. Do not add cards, icons, pills, shadows, gradients, social icons, photos in the contact list, a contact form, a newsletter form or a closing call-to-action banner.
```

## Prompt 4: Halaman Proyek

```text
Create a new desktop screen, 1440px wide: the "Proyek" page, a searchable catalogue of the group's projects. Same project, header, fonts and colours as the home page. In the header, the link "Proyek" is the current page, in semibold. All text is Indonesian; use it exactly.

TOP, on white, 64px space above
Heading, 136px condensed, left aligned: "Proyek"
Below it one row directly on the page: a search field with placeholder "Cari judul proyek, kategori, atau teknologi", text tabs "All", "Web App", "UI/UX", "Mobile", "Data" with "All" underlined, a select "Semua Anggota", and the text "Menampilkan 4 dari 4 proyek".

FOUR TEMPLATE BANDS
The real projects are not ready, so every band holds placeholder text. Keep the placeholders exactly as written and do not invent project names.
Each band: left 5/12 holds the title "Judul Proyek" at 80px, the 20px semibold subtitle "Deskripsi Singkat", the line "Teknologi 1, Teknologi 2, Teknologi 3", the line "Nama Anggota", and the link "Baca Detail". Right 7/12 holds the flow, large enough to fill its side: words at 48 to 60px condensed, joined by 2px #16181D lines with small arrowheads. Band height follows its content, so heights differ. Only the colour and the shape of the flow change:

1. Blue. A staircase going down to the right, five steps: Langkah 1, Langkah 2, Langkah 3, Langkah 4, Langkah 5.
2. Pink. One straight horizontal line: Langkah 1, Langkah 2, Langkah 3.
3. Green. A closed rectangle drawn with one 2px line. Inside, top to bottom: Langkah 1, Langkah 2, Langkah 3. Nothing leaves the rectangle.
4. Yellow. "Sumber" on the left splits into three lines: Tujuan 1, Tujuan 2, Tujuan 3.

Then the same footer as the home page. Do not add cards, card grids, icons, pills, shadows, gradients, photos, screenshots or statistics.
```

## Prompt 5: Detail proyek

```text
Create a new desktop screen, 1440px wide: the project detail page. It opens when the visitor clicks a project of "Muhammad Rayhan Garcia Lubis". It answers, in this order: what is this website about, what did this person do on it, and how does it work. Same header, fonts and colours as the home page. All text is Indonesian. The real project is not ready, so keep the placeholders exactly as written and do not invent content.

TOP BAND, pink #F29CB0, the owner's colour, edge to edge, directly under the header, #16181D text, about 400px tall
- Breadcrumb, 16px: "Home / Muhammad Rayhan Garcia Lubis / Judul Proyek", the first two underlined
- Title "Judul Proyek" at 144px Sofia Sans Extra Condensed Bold, left aligned
- "Deskripsi Singkat" at 24px semibold

BODY, on white, two columns, 72px space above
Left 7/12, one reading column, at most 65 characters per line. Headings at 40px condensed, 48px space above each:
- "Tentang proyek ini", then at 24px: "Web ini tentang apa, dibuat untuk siapa, dan dipakai untuk apa."
- "Yang dikerjakan Rayhan", then "Peran di proyek ini" in 18px semibold, then three short paragraphs: "Tugas 1 yang dikerjakan di proyek ini." / "Tugas 2 yang dikerjakan di proyek ini." / "Tugas 3 yang dikerjakan di proyek ini."
- "Masalah", then: "Masalah utama yang diselesaikan proyek ini."
- "Solusi", then: "Solusi yang dibangun."
- "Fitur utama", then: "Fitur utama 1." / "Fitur utama 2."
No bullets, numbers or check marks.

Right 4/12, starting at column 9, stays in view while scrolling: a plain fact list, label in #565B66 and value in #16181D below it, 20px between items, no box:
Kategori: Web App
Tahun: 2026
Status: Selesai
Teknologi: Teknologi 1, Teknologi 2, Teknologi 3
Kontributor: Nama Anggota
Then a button "Repository GitHub", #16181D background, white text, 4px corners.

FLOW BAND, pink #F29CB0, edge to edge, 72px space above
Heading "Cara kerjanya" at 40px condensed. Below it, using the full width, a staircase of five steps going down to the right: Langkah 1, Langkah 2, Langkah 3, Langkah 4, Langkah 5. Words 48px condensed, joined by 2px #16181D lines with small arrowheads.

NEXT PROJECT, on white, 56px space above and below, one link: "Proyek Rayhan berikutnya" at 18px, then "Judul Proyek" at 80px condensed, underlined.

Then the same footer as the home page. Do not add cards, metric tiles, large statistics, icons, pills, shadows, gradients, screenshots or photos of people.
```

## Prompt 6: Profil anggota

```text
Create a new desktop screen, 1440px wide: the member profile page. It is one template used for all six members, shown here with "Farhan". Same project, header, fonts and colours as the home page. All text is Indonesian; use it exactly.

TOP BAND, blue #7FB2E5, the member's own colour, edge to edge, directly under the header, about 620px tall, #16181D text
Left 7/12:
- Breadcrumb, 16px: "Home / Tim Kami / Farhan"
- The name "Farhan" at 120px Sofia Sans Extra Condensed Bold, left aligned. Leave room for a second line, because longer names wrap.
- The role at 40px condensed: "Project Manager & Product Owner"
- One 18px row: "NIM 102042300164", then the underlined links "GitHub", "LinkedIn", "Email".
Right 5/12: the same person as on the home page, about 520px tall, cut off by the bottom edge of the band. For now draw a flat #16181D silhouette of head, shoulders and chest, with no face and no details. Do not generate a real person.

BODY, on white, two columns, top aligned, 80px space above
Left 7/12:
- Bio at 28px, line height 1.4: "Memimpin perencanaan produk, penyusunan PRD, manajemen sprint, serta memastikan seluruh fitur website portofolio tim selaras dengan kebutuhan pengguna dan target evaluasi."
- Heading "Kontribusi di situs ini" at 40px condensed, then three paragraphs at 18px, no bullets, no check marks:
"Menyusun Product Requirements Document (PRD) dan struktur Pitch Deck Kelompok 2."
"Mengelola backlog fitur, timeline sprint, dan pembagian tugas 6 anggota di Kanban board."
"Melakukan validasi user problem, acceptance criteria, dan kesiapan demo presentasi."
Right 4/12, starting at column 9:
- Heading "Keahlian" at 40px condensed, then five plain lines at 20px: Product Management / Agile & Scrum / PRD & Roadmap / System Analysis / Stakeholder Alignment

PROJECTS, a template
Heading "Proyek" at 56px condensed, on white. Below it two thin full-width bands touching each other, each 112px tall, each one a link. Both hold placeholder text: "Judul Proyek" on the left at 56px condensed, "Kategori, Tahun" on the right at 18px, #16181D text. Both bands are blue #7FB2E5, separated by a 2px #16181D line. Do not invent project names.

OTHER MEMBERS, on white, 80px space above
Heading "Anggota lain" at 18px semibold. Then five names stacked at 48px condensed, #6B707B, each one a link:
Muhammad Rayhan Garcia Lubis / Muhamad Fahry Ar Raafi / Yonatahan Hezron / Muhammad Fathir Arhaj / Charles Prayoga Sanjaya

Then the same footer as the home page. Do not add other photos, avatars, initials, skill bars, percentages, chips, cards, icons, shadows or gradients.
```

## Prompt 7: Kondisi sistem

```text
Create one new desktop screen, 1440px wide, titled "Kondisi sistem": a reference sheet of interface states for this project, stacked on white with 80px between them. Same fonts and colours as the home page. Name each state with a plain 18px semibold line above it. All text is Indonesian; use it exactly.

1. "Memuat": the row of six members while loading. Six flat #E6E8EC squares in one row, 240 by 240px, with 2px of white between them and no figures. Under each, one flat #E6E8EC bar as tall as the name, in different widths.

2. "Gagal memuat": on white, left aligned. Heading at 56px condensed: "Gagal Memuat Katalog Proyek". Text: "Terjadi gangguan koneksi saat menghubungi layanan API. Silakan coba beberapa saat lagi." Button "Coba Lagi", #16181D background, white text, 4px corners.

3. "Pencarian kosong": the filter row with "Data" underlined and the text "Menampilkan 0 dari 4 proyek". Below it, left aligned, heading at 56px condensed: "Tidak Ada Proyek yang Cocok". Text: "Ubah kata kunci pencarian, kategori, atau pilihan anggota untuk melihat seluruh karya Kelompok 2." An underlined text button "Reset Filter".

4. "Tombol": four versions of "Coba Lagi" in one row: normal; hover, with a #3A3E47 background; keyboard focus, with a 3px #16181D outline and a 3px gap; and loading, with a small spinner and the text "Memuat...".

5. "Notifikasi": two bars, 480px wide, #16181D background, white text, 4px corners, with a text button "Tutup" on the right.
"Koneksi API dipulihkan ke mode normal."
"Data berhasil dimuat kembali setelah simulasi loading."

6. "Panel simulasi": a small white panel with a 1px #565B66 border and 4px corners, opened from the footer button. Three underlined text buttons, one per line: "Simulasi Loading", "Simulasi Error API", "Pulihkan Mode Normal".

7. "404": heading at 144px condensed: "Halaman Tidak Ditemukan". Text: "Alamat halaman yang Anda tuju tidak tersedia atau telah dipindahkan." Links: "Kembali ke Beranda" and "Lihat Katalog Proyek".

Do not add illustrations, icons, emoji, cards, shadows, gradients, or centred layouts.
```

## Prompt 8: Beranda versi HP

```text
Create the mobile version of the home page, 390px wide. Same text, fonts and colours as the desktop home page, 20px side margins, one column, left aligned. Nothing may scroll sideways. Every tap target is at least 44px tall.

HEADER: "SI-23-02 Collective" on the left, on one line. The text button "Menu" on the right, no hamburger icon.

OPENING: the heading "Kami Kelompok 2 dari kelas SI-23-02, S1 Sistem Informasi." at 44px condensed, then "Pilih salah satu untuk berkenalan." at 20px. Six across is too small on a phone, so here the members stand in three columns and two rows, edge to edge, each column 130px wide. Each has a square photo box, 130 by 130px, with the same silhouette as on desktop, and the full name under it at 24px condensed, on up to three lines. Boxes in a row line up at the top and touch each other. Colours in reading order: blue, pink, green, yellow, blue, pink. None is selected.

ONE WORK PER MEMBER: heading "Satu karya dari tiap anggota" at 44px condensed. Below it six rows, edge to edge, touching, square corners, in the members' colours and order. In each row "Judul Proyek" at 40px condensed, with the member's full name below it at 18px. Then the link "Lihat Semua Proyek".

Then "Tentang situs ini", "Kontak" and the footer in one column, with the same text as desktop. In "Kontak" each member takes two lines: the full name at 20px semibold, then "Email", "GitHub" and "LinkedIn" side by side below it, with 20px between members.

Do not add a bottom tab bar, cards, carousels, icons, pills, shadows or gradients.
```

## Prompt 9: Anggota terpilih versi HP

```text
Create a mobile screen, 390px wide: the home page after the visitor picks "Muhammad Rayhan Garcia Lubis". Same text, fonts and colours as the desktop screen for the selected member. Same header as the mobile home page. Left aligned, 20px side margins, nothing scrolls sideways. Every tap target is at least 44px tall.

TOP: the heading stays as on the mobile home page. The line under it is now the underlined text button "Lihat semua anggota" at 20px.

ROW OF SIX MEMBERS: now a single row, edge to edge, so the projects are close by. Six square photo boxes, 65 by 65px, touching, without names. The second box is selected: pink #F29CB0 with a #16181D figure. The other five are #E6E8EC with #6B707B figures.

BELOW THE ROW, on white: "Muhammad Rayhan Garcia Lubis" at 18px semibold, then the role "UI/UX Designer & Design System Lead" at 40px condensed on two lines, then "3 proyek" at 18px. Below that, three pink #F29CB0 rows, edge to edge, separated by a 2px #16181D line. In each row "Judul Proyek" at 40px condensed, with "Kategori, Tahun" below it at 18px. Then the link "Lihat Profil". No NIM and no bio.

Do not add a large portrait, arrows, dots, a carousel, cards, rounded corners, icons, badges, shadows or gradients.
```

## Prompt 10: Halaman Proyek versi HP

```text
Create the mobile version of the "Proyek" page, 390px wide. Same text, fonts and colours as the desktop Proyek page, 20px side margins, one column, left aligned. Nothing may scroll sideways. Every tap target is at least 44px tall. Same header as the mobile home page.

TOP: heading "Proyek" at 56px. The search field at full width. The tabs "All", "Web App", "UI/UX", "Mobile", "Data" as text, wrapping onto a second line if needed. The select "Semua Anggota" at full width. Then "Menampilkan 4 dari 4 proyek".

PROJECT BANDS: edge to edge, touching, square corners. Title at 56px, then subtitle, then the flow, then technologies, contributor and "Baca Detail". Flow words at 28 to 32px. Redraw each flow for a narrow screen:
- Blue: the staircase stays, five steps, with smaller steps to the right.
- Pink: the line runs top to bottom: Langkah 1, Langkah 2, Langkah 3.
- Green: the closed rectangle at full width, with Langkah 1, Langkah 2, Langkah 3 inside.
- Yellow: "Sumber" on top, and three branches below it: Tujuan 1, Tujuan 2, Tujuan 3.
All project text stays the same placeholder text as on desktop.

Then the same footer as the mobile home page. Do not add a bottom tab bar, cards, carousels, icons, pills, shadows or gradients.
```

## Prompt 11: Mode gelap

```text
Create a dark version of the desktop home page. Do not change the layout, text, fonts or sizes. Change only these colours:
- Page background: #16181D
- Text on the page background: #F3F4F6
- Secondary text and placeholders: #A9AEB9
- When a member is selected, the other five: #2A2E36 box, #8A909C figure, #8A909C name
- Search field and select: #16181D background, 1px #A9AEB9 border
- Main button: #F3F4F6 background, #16181D text
- Keyboard focus outline: #F3F4F6 on the page background, #16181D on the coloured bands
- Header button text: "Mode terang"

The six photo boxes keep exactly the same colours, with #16181D figures. The names under them are #F3F4F6. The project rows below keep their colours too, with #16181D text and lines. On the Proyek page, the blue #7FB2E5, pink #F29CB0, green #7CC08A and yellow bands also stay the same, with #16181D text.

Do not add glows, neon, gradients, borders around the bands, or lighter grey panels.
```

## Prompt koreksi

```text
This drifted from the brief. Keep the text and fix only the following:
- Remove every card, rounded container, shadow, gradient, icon, pill, badge and avatar.
- The home page opens with six members in one single row, each with a square 1:1 photo box in a flat colour. The boxes touch each other and both screen edges. They are not cards: no gaps, rounded corners or frames.
- Photos are square, never tall portraits. Names stand under the boxes, in one line-up.
- Box colours in order: blue, pink, green, yellow, blue, pink.
- Figures are flat #16181D silhouettes. No generated faces or people.
- It should not look like a game: no glows, frames, levels or power bars.
- When a member is selected, the page stays the same: that member keeps their colour, the other five turn grey, and that member's role and full-width project rows appear below. No NIM, bio or side column there. No full-screen portrait and no popup.
- On the Proyek page, projects are full-width flat colour bands that touch each other and the screen edges, not a grid.
- Each project has a differently shaped flow: a staircase, a straight line, a closed rectangle, and one source splitting into three. If two look alike, redraw them.
- Use only Sofia Sans Extra Condensed and Sofia Sans. No serif, italic or monospace.
- Use only white, #16181D, #565B66, #6B707B, #E6E8EC for unselected members, and the four flat colours. The flat colours never appear on buttons, links or text.
- Left align everything.
```
