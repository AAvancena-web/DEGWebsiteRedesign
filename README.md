# DustinEricGoss.com — homepage redesign concept

A homepage concept with a black background and white type. It works at desktop and mobile widths. It is a static site: `index.html`, `assets/site.css` and `assets/site.js`, served with GitHub Pages.

## What's in it
**Layout width:** content is at most 1440px wide on laptops and desktops, and 1880px on screens 1920px wide or more. Every section lines up with the header's left and right edges.

Dark and light sections alternate (dark hero → warm-white track record → stone Faith & family → dark ventures → warm-white journey → dark case study → stone press → dark contact). The design is premium and editorial: Playfair Display headlines, Inter body text, and a palette of warm white #F7F6F2, stone #E8E5DE, taupe #A49E91, charcoal #343633 and black #171918, with gold as the single accent.

1. **Hero:** a large black-and-white portrait that wipes in on load, with "Husband. Father. *Builder.*", two CTAs, a rotating "God first · Family · Business · Balance" badge and a "Scroll to explore" cue.
2. **Track record:** four matching white stat cards in a 2×2 grid. Each has a large serif number with a gold italic "+", a label and a one-line note. The numbers count up as they scroll in, and on hover a card lifts and a gold bar runs along its bottom edge. "Explore the journey" is a button.
3. **Brands Dustin has worked with:** a scrolling strip of 18 client logos in their original colors (Nike, Helly Hansen, REI, O’Neill and more), taken from the client wall on makotaco.com at full resolution. Each logo is sized by its proportions so they all carry similar visual weight, and the strip pauses on hover.
4. **Faith & family:** a stone-colored storytelling section with a large family photo, subtle parallax and a narrow text column.
5. **Ventures:** XImpression.ai, HatLab.ai and ShirtLab.ai share one large feature layout: image, label, name, description, three highlights and a visit button. The image switches sides on each row. On the XImpression row, hovering over the cap reveals the stitching; on phones it is a swipe gallery.
6. **The journey:** a timeline from 2002 to 2026 where every entry uses the same layout: year and name with a role badge, then the image on the left and the story on the right. A gold progress line fills as you scroll, and each image wipes in. After askBUCK, an "Our groups" grid shows all seven group logos from the current site (Messy Chefs, Febyolla, Crown + Co, BUCK Academy, BUCK One, Makota, MyWoodWall), each linking to its site.
7. **Featured work:** a case study of the Helly Hansen Odin Winter Glove, with the product and action photos crossfading and a list of specs.
8. **Testimonials:** all seven from the current site, scrolling slowly from right to left (pauses on hover or tap). The cards are all the same height. Long quotes are cut off with a "Read full review" link that opens the whole quote in a pop-up. Helly Hansen and KAVU reviews show the brand logo.
9. **Press & recognition:** the UW Magazine lead feature with a pull quote, then cards for the 2010 ESPN story (POW and Gore-Tex), the Helly Hansen case study and the BUCK books, then a "Recognition & service" list: the Gore-Tex license, Vice Chair of the Edmonds Chamber of Commerce board, the UW School of Business Alumni Advisory Board and the GOD FIRST Brotherhood.
10. **Contact ("The next chapter"):** a dark section with a faded portrait, a gold glow. The headline, a short details list (based in, connect, open to) and a white form card with a gold top edge sit on top. The form checks its fields but is not connected to email yet.

**On phones:** every section shows its text first and the image after it. Reviews are stacked rather than scrolling, so all seven are visible.

## To do before launch
- [ ] Replace `assets/img/odin.jpg` with the approved high-res product photo. The current image is a low-res capture from makotaco.com.
- [ ] Verify the award caption against a dated copy of the article. The caption would read: SKI Magazine, "Best Overall" in "The 9 Best Ski Gloves and Mittens of 2026". The URL was skimag.com/gear/best-ski-gloves-and-mittens/, and it now redirects to the 2027 roundup.
- [ ] Replace the cap close-up (`cap-stitch.jpg`) with a real macro shot. The current one is an upscaled crop of the HatLab hero photo.
- [ ] Confirm the ShirtLab copy. shirtlab.ai currently says "Coming Soon" and describes curated premium blanks.
- [ ] Add the Crown + Co link (if it has a live site) and the Instagram URL.
- [ ] Confirm the client logos (from makotaco.com) may be shown on Dustin's site.
- [ ] Add a link to the UW Magazine article.
- [ ] Connect the contact form to an email service (for example the Constant Contact form the current site uses).
- [ ] Swap venture card images (`assets/img/v-*.jpg`) for approved originals. They are screen captures from dustinericgoss.com and each brand's website. ShirtLab uses its logo because its site has no product photos yet.
- [ ] Remove the `noindex` tag at launch.

Notes: the on-page "Pending" markers have been removed. The SKI Magazine award line is left off the page entirely until it is verified.
