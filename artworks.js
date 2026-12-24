/* =========================================================
   YOUR ARTWORK LIST  —  this is the only file you need to edit
   =========================================================

   TO ADD A PIECE
   1. Put the photo in the  images/  folder.
   2. Copy any block below (from { to },) and paste it in the list.
   3. Change the text. Save. Refresh the page.

   TO REORDER   -> move a block up or down.
   TO REMOVE    -> delete the whole block.
   TO CHANGE A CAPTION -> edit the text between the quotes.

   Only "img" and "title" are required. Everything else is optional.

   TWO LANGUAGES (English / Polish)
   title, medium and blurb can be plain text OR both languages:
       title: "Low Tide",                                  (same in both)
       title: { en: "Low Tide", pl: "Odpływ" },             (one per language)
   If a Polish version is missing, the English one is shown.
   (The form in add-piece.html has English + Polish boxes.)

   Any shape works: wide, tall or square. Cards size themselves to the
   photo, so no cropping or resizing needed.

   Optional extras:
     pair : true     show this piece side by side with the NEXT piece,
                     on its own row, with almost no gap between them.
                     (Put it on the first of the two.)
     imgBlacklight : "images/low-tide-uv.jpg"    photo under UV light
     imgNoLight    : "images/low-tide-dark.jpg"  photo with lights off
   (If you skip these, the site fakes the effect with a filter.)

   Tip: keep text inside "quotes", and keep the comma at the end
   of every line and at the end of every block.

   Prefer a form? Open  add-piece.html  in your browser and it
   will write the block for you to paste here.
   ========================================================= */

const ARTWORKS = [
  {
    title: "1",
    year: 2024,
    medium: "Acrylic and UV pigment on canvas",
    blurb: "Text for piece 1",
    img: "images/piece-01.svg",
  },
  {
    title: "2",
    year: 2023,
    medium: "Ink and phosphorescent paint on panel",
    blurb: "Text for piece 2",
    img: "images/piece-04.svg",
  },
  {
    title: "3",
    year: 2024,
    medium: "Acrylic on canvas",
    blurb: "Text for piece 3",
    img: "images/piece-02.svg",
  },
  {
    title: "4",
    year: 2022,
    medium: "Oil on wood panel",
    blurb: "Text for piece 4",
    img: "images/piece-05.svg",
  },
  {
    title: "5",
    pair: true,
    year: 2025,
    medium: "UV-reactive ink on canvas",
    blurb: "Text for piece 5",
    img: "images/piece-06.svg",
  },
  {
    title: "6",
    year: 2023,
    medium: "Acrylic and glow pigment on canvas",
    blurb: "Text for piece 6",
    img: "images/piece-03.svg",
  },
  {
    title: "Motorhead",
    year: 2000,
    medium: "Web",
    blurb: "Test Piece",
    img: "images/images.jpg",
  },
];
