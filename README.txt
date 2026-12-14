GAYATHRI S WARRIER — PORTFOLIO WEBSITE
=======================================

Pure HTML, CSS and JavaScript. No build step, no frameworks.
Open index.html in a browser to preview, or upload the whole folder to any web host.

FOLDER STRUCTURE
----------------
index.html                          The full single-page website
css/style.css                       All styles (colours/fonts are variables at the top)
js/main.js                          Intro, menu, scroll animations, cursor, counters, contact form
assets/cv/Gayathri_S_Warrier_CV.pdf The CV behind every "Download CV" button
assets/images/hero-portrait.jpg     Placeholder — hero photo (arched frame)
assets/images/about-portrait.jpg    Placeholder — About section photo
assets/images/favicon.svg           Browser tab icon ("GW" monogram)


1) REPLACING THE PHOTOS
-----------------------
Save the client's photos with the SAME file names and overwrite the placeholders:
  assets/images/hero-portrait.jpg
  assets/images/about-portrait.jpg

Both frames are portrait 4:5 (e.g. 1000 x 1250 px). Other sizes still work —
images are cropped automatically with object-fit: cover, anchored to the top
so the face stays in frame. For best results:
  - Hero: head-and-shoulders, plain or soft background, face in the upper half.
  - About: a slightly wider "at work" or half-body shot.
  - Keep each file under ~300 KB (export JPG at ~80% quality).

If you use .png/.webp instead, update the two <img src="..."> lines in index.html.


2) CONTACT FORM (FormSubmit) — ONE-TIME ACTIVATION REQUIRED
-----------------------------------------------------------
The form sends to: gayathrisoman060402@gmail.com via https://formsubmit.co

IMPORTANT: The very first time the form is submitted from the LIVE website,
FormSubmit sends an activation email to that inbox. Open it and click
"Activate Form". Until that is done, no enquiries will be delivered.
(Tip: also check the Spam folder.)

Optional, after activation: FormSubmit's activation email gives a random
alias string. You can replace the email in js/main.js (FORM_EMAIL) and in the
form's action attribute in index.html with that alias so the real address is
not visible in the page source.

Note: the form must be tested from a real web address (http/https),
not by double-clicking index.html from your computer.


3) UPDATING THE CV
------------------
Replace assets/cv/Gayathri_S_Warrier_CV.pdf with the new file (same name).


4) LINKS USED
-------------
LinkedIn : https://www.linkedin.com/in/gayathri-s-483b08437
WhatsApp : https://wa.me/919074537679   (pre-filled greeting message)
Email    : mailto:gayathrisoman060402@gmail.com
Phone    : tel:+919074537679


5) CHANGING COLOURS / FONTS
---------------------------
Edit the variables at the top of css/style.css (:root) — e.g. --bg, --accent, --accent-2.
Fonts (Space Grotesk + Inter + JetBrains Mono) load from Google Fonts in the <head> of index.html.

Animations: all motion is switched off automatically for visitors who enable "reduce motion" on their device.


6) BEFORE GOING LIVE (SEO)
--------------------------
When the domain is known, add these inside <head> in index.html:
  <link rel="canonical" href="https://YOUR-DOMAIN/">
and change og:image to the full URL, e.g. https://YOUR-DOMAIN/assets/images/hero-portrait.jpg
