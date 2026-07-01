# Vibesys product images

Drop the 4 product images here with these exact filenames:

- `digital-marketing.png`     → for "Digital Marketing Suite"
- `seo.png`                   → for "SEO Excellence"
- `content-marketing.png`     → for "Content Marketing Pro"
- `social-media-marketing.png` → for "Social Media Marketing"

If your files are `.jpg` instead of `.png`:
  • Either rename them to `.png` (works for most photos)
  • Or update the import paths in `src/data/agencyContent.js`

Once uploaded:
  1. Open `src/data/agencyContent.js`
  2. Uncomment the 4 import statements at the top (search "Vibesys product images")
  3. Replace `image: null` with the matching imported variable in each product
  4. Rebuild

That's it — products will show the new images on the agency page + product detail page.
