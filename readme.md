==========================================================
  A.R.A MUHAMMED BUILT — WEBSITE PACKAGE (README FIRST!)
  Built for: A.R.A Muhammed Built — Design & Construction
  RC 2112023 · Lagos, Nigeria
==========================================================

WHAT'S IN THIS ZIP
------------------
  index.html      <- the website page (no images inside, see below)
  app.css         <- all the styling/design
  app.js          <- all the animations & interactions
  robots.txt      <- tells Google how to crawl the site
  sitemap.xml     <- tells Google what to index
  README-FIRST.txt<- this file
  assets/images/  <- EMPTY — you add the photos here (see table)
  assets/media/   <- EMPTY — you add the video here (see below)


==========================================================
STEP 1 — ADD THE IMAGES  (assets/images/)
==========================================================
Copy these photos (you already have them in the "ara-built"
folder from the earlier delivery — same names) OR take them
from the client's WhatsApp photos and rename EXACTLY like this:

  PUT IN:  assets/images/

  FILE NAME                WHAT PHOTO IT IS
  ----------------------   ------------------------------------
  survey-setting-out.jpg   Surveyor with theodolite (selfie shot)
  foundation-layout.jpg    Foundation trenches with leveling staff
  borehole-drilling.jpg    Borehole rig with A.R.A crew
  rebar-verification.jpg   Engineer measuring rebar with tape
  formwork-props.jpg       Bamboo props + formwork inside building
  slab-shuttering.jpg      Slab formwork panels with mesh
  brand-studio.jpg         Laptop showing the A.R.A logo
  crew-branding.jpg        Worker wearing the A.R.A branded vest
  showreel-poster.jpg      Any wide site photo (video cover)
  og-image.jpg             1200x630 image for WhatsApp/Facebook
                           previews (crop the flyer or a nice
                           site photo — landscape orientation!)

TIPS:
  * Names must be EXACTLY as above (small letters, hyphens).
  * Keep each photo under ~400 KB if you can (faster site,
    better Google ranking). You can compress free at
    https://tinypng.com
  * Do NOT rename or move the files after uploading.


==========================================================
STEP 2 — ADD THE VIDEO  (when the client sends it)
==========================================================
  PUT IN:  assets/media/site-video.mp4

That's it — no code change needed. The play button on the
"Showreel" section automatically detects the file and plays
it. If the file is not there, it shows a friendly message
instead. (Note: this auto-detect works on the live server,
not when opening index.html directly from your computer.)


==========================================================
STEP 3 — BEFORE YOU PUBLISH (IMPORTANT!)
==========================================================
The SEO tags use a placeholder domain:

  https://ara-blue-pi.vercel.app/

When the client buys his real domain (e.g.
aramuhammedbuilt.com, aramuhammedbuilt.com.ng), replace
EVERY occurrence of the placeholder domain in these 3 files:

  index.html  -> search "aramuhammedbuilt" (canonical link,
                 og:url, og:image, twitter:image, and the
                 JSON-LD script at the top)
  sitemap.xml -> 1 occurrence
  robots.txt  -> 1 occurrence

Use any text editor (Notepad works) -> Find & Replace All.


==========================================================
STEP 4 — HOW TO PUT IT ONLINE
==========================================================
OPTION A — cPanel hosting (e.g. Whogohost, Hostinger):
  1. Open cPanel -> File Manager -> public_html
  2. Upload the unzipped folder contents (index.html must
     sit directly inside public_html, next to app.css)
  3. Keep the folder structure exactly:
       public_html/index.html
       public_html/app.css
       public_html/app.js
       public_html/robots.txt
       public_html/sitemap.xml
       public_html/assets/images/... (your photos)
       public_html/assets/media/...  (video later)

OPTION B — Netlify (free & easiest for testing):
  1. Go to https://app.netlify.com/drop
  2. Drag the whole unzipped folder onto the page
  3. Done — you get a live link instantly to show the client


==========================================================
STEP 5 — SEO LAUNCH CHECKLIST (do these in order!)
==========================================================
The site already has strong on-page SEO built in:
  [x] Keyword-rich title & description
  [x] Open Graph + Twitter cards (nice WhatsApp previews)
  [x] Local geo tags (Lagos, Nigeria)
  [x] JSON-LD business schema (GeneralContractor + services)
  [x] FAQ schema (can show answer boxes in Google results)
  [x] Semantic HTML, alt text on every photo, fast loading

NOW DO THESE (this is what actually makes him findable):

  1. GOOGLE BUSINESS PROFILE  <- THE BIGGEST ONE!
     business.google.com -> create profile with:
       Name:  A.R.A Muhammed Built — Design & Construction
       Phone: 0708 629 9177 | WhatsApp: 0708 872 5143
       Category: Construction Company
       + add the website link & the site photos
     This is what shows him on Google Maps when people
     search "construction company near me".

  2. GOOGLE SEARCH CONSOLE (search.google.com/search-console)
     -> Add the domain -> verify -> submit sitemap.xml
     -> Then Google starts indexing within days.

  3. BING PLACES (bingplaces.com) — same info as #1.

  4. NIGERIAN BUSINESS DIRECTORIES (free backlinks):
     - vconnect.com
     - businesslist.com.ng
     - finelib.com
     Use the SAME name, phone & email everywhere.

  5. SOCIAL MEDIA — create Facebook & Instagram pages:
     - Bio: "Construction | Survey | Training — Lagos"
     - Link the website
     - Post the site photos weekly (Google loves activity)

  6. GOOGLE REVIEWS — ask every past client (Dangote
     contractors, YabaTech staff, etc.) for a Google review
     on the Business Profile. 10+ reviews = trust = calls.

  7. SHARE THE LINK on WhatsApp status with the og-image
     preview, Nairaland, LinkedIn, and in his email signature.

  8. LATER (tell your dev — me 😄):
     - Add Facebook/Instagram page URLs to the JSON-LD
     - Add client testimonials section
     - Create extra pages like /autocad-training-lagos


==========================================================
FILE TREE (how it must look when deployed)
==========================================================
  public_html/  (or your web root)
  |-- index.html
  |-- app.css
  |-- app.js
  |-- robots.txt
  |-- sitemap.xml
  |-- assets/
       |-- images/
       |    |-- survey-setting-out.jpg
       |    |-- foundation-layout.jpg
       |    |-- borehole-drilling.jpg
       |    |-- rebar-verification.jpg
       |    |-- formwork-props.jpg
       |    |-- slab-shuttering.jpg
       |    |-- brand-studio.jpg
       |    |-- crew-branding.jpg
       |    |-- showreel-poster.jpg
       |    |-- og-image.jpg
       |-- media/
            |-- site-video.mp4   (when ready)


Contact for support on this build: [your name / WhatsApp]
Congrats on your first gig — go get that balance! 🧱💰
