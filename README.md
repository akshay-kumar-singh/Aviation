# Vayusetu Aviation website

A React site built with Vite. It has a home page, eight service pages and an enquiry form, in English and Hindi. This is the front end only: booking, login and payments depend on the client's answers.

## Run it

You need Node 22.22 or newer.

```
npm install
npm run dev       # work on it at http://localhost:5173
npm run build     # make the finished site in dist/
npm run preview   # look at the finished site
```

## Put it on Netlify

**From GitHub.** Import this repository in Netlify. The settings are already in `netlify.toml`, and each push to `main` updates the site.

**By hand.** Build with the address the site will have, then drag the `dist` folder onto https://app.netlify.com/drop:

```
SITE_URL=https://your-site.netlify.app npm run build
```

The address is needed for the picture that WhatsApp shows with the link. Netlify fills it in by itself when it builds from GitHub.

## Change things

| What | Where |
| --- | --- |
| Email, phone, WhatsApp | `src/data/site.js` |
| Service text | `src/data/services.js` (English) and `src/data/services.hi.js` (Hindi) |
| All other text, page titles and search descriptions | `src/i18n/en.js` and `src/i18n/hi.js` |
| Places in the From and To lists | `CITIES` in `src/data/airfields.js` |
| Speeds behind the flying times | `src/lib/route.js` |
| Colours | top of `src/styles/base.css` |
| Questions for the client | `client-questions/questions.html`, then print it to PDF from Chrome |

Phone and WhatsApp are empty for now, so their links and buttons are hidden. They appear once you fill them in.

## Languages

English is the default, at the plain address. Hindi is the same site under `/hi`, for example `/hi/enquire`. The EN / हिं switch in the header opens the same page in the other language and keeps what was typed in the form. When you change a text, change it in both files.

## Good to know

- The enquiry form opens the visitor's own email app with the request filled in, addressed to the email in `site.js`. The site stores nothing.
- The service text, in both languages, is a draft that the client has not approved.
- The enquiry email is written in the language the visitor is using.
- Flying times are estimates from straight-line distance and average speeds.
- The pictures are cut from the client's posters, with the lettering removed. The air ambulance, pilgrimage, wedding and election pictures are built from the same artwork with drawn additions.
- Places without a runway, such as Kedarnath, have a `gate` airport. Long trips there are timed as a jet to that airport and then a helicopter.
- The map shows airports, airstrips and helipads as dots, plus Kathmandu and Dubai, and draws no borders on purpose.

## Credits

Airfield data: [OurAirports](https://ourairports.com/data/), public domain. Fonts: Marcellus, Hind and Playfair Display, SIL Open Font License. Icons: [Lucide](https://lucide.dev), ISC License.
