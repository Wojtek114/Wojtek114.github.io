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
    title: "Low Tide",
    year: 2024,
    medium: "Acrylic and UV pigment on canvas",
    blurb: "Layers built up over a week, left to dry between each pour.",
    img: "images/piece-01.svg",
  },
  {
    title: "Static Field",
    year: 2023,
    medium: "Ink and phosphorescent paint on panel",
    blurb: "The stripes only align when you stand off to one side.",
    img: "images/piece-04.svg",
  },
  {
    title: "Understory",
    year: 2024,
    medium: "Acrylic on canvas",
    blurb: "Painted from a photo taken on a hike outside Bastrop.",
    img: "images/piece-02.svg",
  },
  {
    title: "Warm Front",
    year: 2022,
    medium: "Oil on wood panel",
    blurb: "Part of a series about Texas summers.",
    img: "images/piece-05.svg",
  },
  {
    title: "Signal",
    pair: true,
    year: 2025,
    medium: "UV-reactive ink on canvas",
    blurb: "Barely visible in daylight; this one is built for the dark.",
    img: "images/piece-06.svg",
  },
  {
    title: "After Hours",
    year: 2023,
    medium: "Acrylic and glow pigment on canvas",
    blurb: "The circles are hand-mixed to glow at slightly different rates.",
    img: "images/piece-03.svg",
  },
];
