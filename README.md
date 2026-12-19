# GroveWarePortfolio
Will Wingrove Personal Portfolio

## Optimized media

The site uses smaller, fast-start MP4s for the project videos and lazy-loads images outside the initial view. A few large images have full-resolution, lossless WebP alternatives in `assets/lossless`; their decoded pixels were checked against the originals. Browsers that do not support WebP use the original images instead.

When replacing one of these source images, update or remove its alternative in `app.js`, or in `index.html` for the homepage hero. Generate alternatives only from approved, logo-blurred footwear images, and verify that their dimensions and decoded pixels match the originals.

## Adding footwear

1. Review every supplied image and identify any color-block artwork and matching realistic render. Add a comparison only when both are available, and check its alignment and both slider views.
2. Organize the images by style, choose the thumbnail, and arrange the remaining images in the intended gallery order.
3. Inspect every image for logos, including repeated patterns, small marks, artwork, and images used in thumbnails or comparisons. Fit the blur to each logo with a small margin.
4. Apply the blurs permanently to the actual image files before adding them to the site. Do not rely on CSS overlays: the original files can otherwise be opened directly. Strip embedded thumbnails and metadata that could contain the originals.
5. Open the image files directly and check every blurred region, then verify the home page, footwear cards, galleries, and both sides of any comparisons at desktop and mobile sizes. Check any downloadable documents or other publicly served files separately.

Existing Git history, caches, and previous deployments may still contain original images; replacing the current files does not remove those copies.

## Share previews

After changing projects, case-study sections, or the portfolio HTML, run `node scripts/generate-share-pages.js` from the repository root and commit the generated section and `project/` pages, `assets/share-previews/` JPEGs, and updated homepage. If a project or section is removed, also remove its obsolete generated page and JPEG. The generator reads project and footwear data from `app.js` and section data from the case-study script. It requires Node.js and Python with Pillow 13.0.0 or newer (including WebP support); set `PYTHON` to the Python executable if it is not named `python`. Generate footwear previews only from the approved, permanently logo-blurred files already used by the site.

The generated pages provide metadata to crawlers without JavaScript and load the same portfolio. Old project query strings and section hashes continue to work in browsers. Messaging apps cannot see fragments and may cache old previews; verify previews after deployment and allow time for caches to refresh.
