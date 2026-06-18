# ScrollPage Prototype

ScrollPage is a prototype for a new kind of social platform.  Instead of
forcing you to maintain separate accounts on every service, ScrollPage
acts as a single landing hub where you can organise all of your
identities, feeds and audience groups.  The concept merges the familiar
feel of early social networks (think MySpace and Facebook) with a
modern, clean dashboard and the warmth of an old‑English scroll.  The
primary goals of this prototype are to demonstrate how a single page
can manage multiple personas, route posts to the right audience and
provide a central place to view everything that matters.

This repository contains a static HTML/CSS/JavaScript implementation
that demonstrates the key ideas behind ScrollPage:

* **Persona hub** – a carousel of up to five persona cards lets you
  quickly switch between the different sides of your identity.  Each
  persona represents a "page" such as Professional, Personal, DJ
  (ShuddaKnwn), T‑Why (kid tech safety), Private and so on.  Use the
  left and right arrows to cycle through additional personas without
  cluttering the interface.
* **Master Scroll composer** – a central editor where you write a post
  once and choose which persona you are posting as, which audience
  (scroll circle) should see it and which connected platforms (e.g.
  LinkedIn, Facebook, Instagram) it should be published to.  This
  demonstrates the post‑once, route‑anywhere concept at the heart of
  ScrollPage.  Published posts are added to the appropriate persona
  feeds and aggregated into the major scroll.
* **Top feed previews** – the left column displays up to five mini
  feed cards at a time.  Each card shows the latest posts from one of
  your personas.  Use the arrows to cycle through all of your feeds
  without overwhelming the page.  This area could eventually pull
  updates from external services like LinkedIn, Facebook, TikTok or
  YouTube via API integrations.
* **Major scroll** – the right column shows a combined feed of
  posts pulled from every persona and platform.  This lets you scan
  everything important without hopping between apps.
* **Scroll circles & friend assignment** – the Circles page shows
  incoming friend requests.  When someone requests access to your
  ScrollPage you decide which circle they belong to (Family, Close
  Friends, Professional, Music Fans, Public or Private).  The circle
  determines which personas and posts they are allowed to see.  This
  prototype stores assignments in memory and provides an example of
  the workflow.
* **Vibe Coach** – a simple assistant that reads your post content
  and suggests which audiences and platforms might be appropriate.  If
  your post mentions "customers" or "projects" it nudges you toward
  your Professional circle and LinkedIn; if it detects music words it
  recommends posting as ShuddaKnwn to your Music Fans circle; if it
  detects kid‑safety terms it suggests your T‑Why persona.

The data used in this prototype is entirely fictional.  There are
sample personas, feeds, posts and friend requests defined in
`script.js`.  The application stores everything in memory so that
you can interact with it without any backend services.

## Running locally

No dependencies are required – this is a pure static site.  To
preview it locally, open `index.html` in your browser.  When hosted
on GitHub Pages the file structure must remain intact at the root of
the repository.

## Files

* **index.html** – the main markup for the application.  Contains
  sections for each page (Hub, My Pages, Major Scroll and Circles)
  and the master scroll composer.
* **style.css** – global CSS variables, typography and layout
  definitions.  The theme uses cream parchment backgrounds, ink
  coloured text and antique gold highlights to evoke a modern
  manuscript.
* **script.js** – holds fake data, renders all components and drives
  the interactive behaviour (carousel navigation, posting, circle
  assignment and Vibe Coach hints).
* **README.md** – this documentation.

## Next steps

This prototype focuses on the core user experience.  Future work
could include:

* Connecting to real social APIs to pull live feeds and publish posts
  across networks.
* Persisting data in a database and adding authentication so that
  users can return to their ScrollPage and manage content securely.
* Allowing each persona card to open its own detailed page with a
  separate feed, bio and settings.
* Expanding the Vibe Coach into a full AI assistant that helps write
  posts, suggests hashtags and rewrites content for different
  audiences.
* Building a tutorial or no‑code builder so that anyone can create
  their ScrollPage landing hub by answering simple questions about
  their interests and personas.