PCBO WEBSITE — REBUILT VERSION
==============================

WHAT WAS WRONG
--------------
The website loaded slowly because of very big images.
All images in the old project together were about 12.7 MB.
One image alone was 2.1 MB, and many images were never used on any page.
The page title was also still "React App".

WHAT I CHANGED
--------------
1. Bootstrap 5 is now installed and used for the layout:
   navbar (with working phone menu), responsive grid, cards,
   buttons, form fields and spacing on every page.
2. Nice transitions:
   - Sections fade and slide in when you scroll to them.
   - The hero image slowly zooms, and the hero text slides in.
   - Service cards lift up with a shine effect on hover.
   - The navbar becomes smaller with a shadow when you scroll.
   - Pages fade in when you change page. Scrolling is smooth.
   - If the visitor's device asks for reduced motion, animations stop.
3. Fast loading:
   - Every used image was resized and compressed (WebP).
     Images in the project: about 12.7 MB before, about 0.81 MB now.
   - 39 images that no page used were removed from this copy.
     Your original project folder is untouched, so nothing is lost.
   - Images below the first screen load lazily (only when needed).
     The hero image loads first.
   - Each page's code loads only when that page is opened.
   - 4 pictures on the Services page came from other websites
     (Unsplash and another site). They were slow and can break.
     They are now local pictures from your own project folder.
   - Real page title: "PCBO — Empowering Afghan Communities",
     with a proper description for Google.
4. Small fixes:
   - The logo in the navbar now loads (it pointed to /Logo.jpg,
     but the file is logo.jpg — capital letters matter on servers).
   - Phone menu button works (before, menu links were hidden on phones).
   - Contact form: "Send Message" opens your email app with the
     message ready to send to pcbo.ngoworld@gmail.com.
   - Unused packages removed: tailwindcss and aos were installed
     but never used in the code.

All your text, pages and routes are the same as before:
Home, About, Background, Services, Contact.

HOW TO RUN ON WINDOWS
---------------------
1. Unzip this file.
2. Open a terminal (PowerShell or CMD) inside the unzipped folder.
3. Run:  npm install
   (You need this because node_modules is not inside the zip.
    It downloads Bootstrap and the other packages. One time only.)
4. Run:  npm start
   The website opens at http://localhost:3000

FOR PRODUCTION (putting it online)
----------------------------------
Run:  npm run build
This creates a "build" folder (about 1.35 MB total).
Upload the contents of the build folder to your hosting.
Note: the site uses page addresses like /about and /services,
so the hosting must send unknown addresses to index.html
(most hosts call this "SPA fallback" or "rewrites").

UPDATE (Dec 11 evening): Name and contact details made consistent everywhere.
- Full name is now "Public Capacity Building Organization" (as written on the logo) in the footer and Contact page.
- Top bar now shows the same email and phone as the footer/Contact page: pcbo.ngoworld@gmail.com, +93 (0) 779 561 367.

UPDATE (Dec 12): Pashto / English language switch added.
- There is now an "English | پښتو" switch in the blue navbar
  (always visible, also on phones next to the menu button).
- Every page is fully translated into Pashto: Home, About,
  Background, Services, Contact, navbar and footer.
- Pashto mode flips the whole site right-to-left (RTL).
- The visitor's language choice is remembered after reloading.
  First visit opens in English.
- HOW TO EDIT THE WORDS: all English text is in src/i18n/en.js
  and all Pashto text is in src/i18n/ps.js. Edit the words there,
  save, and the site updates. Keep the same structure in both files.
- No new packages were added. Run it the same way:
  npm install   (one time)
  npm start
