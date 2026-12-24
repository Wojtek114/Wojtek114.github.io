# Adam Brzostowski — Art Portfolio

A single-page art portfolio with a three-way lighting switch (Daylight /
Blacklight / No Light). Hovering an artwork shows its title, medium and caption.

## Files

```
index.html     page structure
style.css      colors and layout
artworks.js    YOUR ARTWORK LIST  <- the only file you normally edit
script.js      site logic (leave alone)
add-piece.html a form that writes the artworks.js entry for you
images/        put your photos here
```

## Add a new piece (3 steps)

1. **Drop the photo** into the `images/` folder (jpg, png, webp or svg).
2. **Open `add-piece.html`** in a browser, fill in the form, click **Copy**.
   (Or copy any existing block in `artworks.js` by hand.)
3. **Paste** it into `artworks.js` inside the list, save, and refresh `index.html`.

## Change a caption

Open `artworks.js`, find the piece, edit the text between the quotes. Save.

## Reorder or remove a piece

Move a block up or down in `artworks.js` to reorder. Delete the whole
`{ ... },` block to remove it.

## Real blacklight / lights-off photos (optional)

Add `imgBlacklight` and/or `imgNoLight` to a piece. If you leave them out,
the site simulates the effect with a CSS filter over your regular photo.

## Publish changes

```
git add .
git commit -m "Add new piece"
git push
```

GitHub Pages updates within a minute or two.

## Troubleshooting

- **Gallery is blank:** a comma or quote is missing in `artworks.js`. Open the
  browser console (F12) to see which line.
- **"image not found" on a card:** the file name in `img` doesn't match the
  file in `images/` (check spelling and capitals).
- Keep large photos under about 1 MB (resize to ~1600px wide) so the site loads fast.

## Shapes and side-by-side pieces

- **Any shape works.** Wide, tall and square photos all show at about the same
  height, and each card matches its photo's shape. No cropping needed.
- **Two pieces next to each other:** add `pair: true,` to the first of the two
  pieces. It and the piece right after it share one row with a tiny gap. The
  `add-piece.html` form has a checkbox for this.
- To make everything bigger or smaller, change `--row-h` (normal pieces) and
  `--pair-h` (pairs) near the top of the `.gallery` block in `style.css`.

## English / Polish

- The **EN / PL slider** at the top right switches the whole site. The choice is remembered.
- **Artwork text:** in `artworks.js`, write `title: { en: "Low Tide", pl: "Odpływ" },`
  (same for `medium` and `blurb`). Plain text like `title: "Low Tide",` also works and
  shows in both languages. `add-piece.html` has English and Polish boxes for this.
- **Site wording** (tagline, Daylight/Blacklight/No Light, captions): edit `site-text.js`.
  Leave a Polish line as `""` and the English shows instead, so it is safe to translate gradually.

## Centering

Each row of pictures is centered. A lone picture on the last row sits in the middle,
and when you add another it joins it and the pair is centered together.
