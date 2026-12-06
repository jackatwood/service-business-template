# Service business website template

A four-page website (Home, Services, About, Contact) for any service business: plumbers, cleaners, landscapers, electricians, drywall, and so on.

## Making it yours

1. Make a copy of this whole folder and name it after the business.
2. Open `business.js` in a text editor (TextEdit works; Visual Studio Code is nicer).
3. Change the text between the quotes: name, trade, city, phone, colors, services, prices, reviews, team, hours.
4. Save, then open `index.html` in your browser and refresh to see the changes.
5. Before publishing, set `demoSwitcher: false` in `business.js`. You can also delete `presets.js`.

You never need to touch the other files. Every page builds itself from `business.js`.

## Getting form messages by email

The contact form shows a thank-you but doesn't send anything until you connect it:

1. Make a free form at https://formspree.io.
2. Copy its address (it looks like `https://formspree.io/f/abcdwxyz`).
3. Paste it into `formEndpoint` in `business.js`.

## Adding team photos

Put the photo in this folder, then add `photo: "jane.jpg"` to that person in the `team` list in `business.js`.

## Files

- `business.js`: all the business details (the only file to edit)
- `presets.js`: example businesses for the "Preview as" demo menu
- `index.html`, `services.html`, `about.html`, `contact.html`: the pages
- `site.css`: the look
- `site.js`: builds the pages from `business.js`
