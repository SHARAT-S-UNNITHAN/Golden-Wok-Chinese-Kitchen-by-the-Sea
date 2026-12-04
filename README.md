<div align="center">

<img src="assets/images/golden-wok-mark.svg" width="88" alt="Golden Wok logo" />

# Golden Wok

### Chinese Kitchen by the Sea

*Dim sum, wok hei and cocktails by the sea.*

**Created by Sharat S Unnithan**

<br />

![HTML](https://img.shields.io/badge/HTML-8f1026?style=flat-square&logo=html5&logoColor=ffc42e)
![CSS](https://img.shields.io/badge/CSS-8f1026?style=flat-square&logo=css3&logoColor=ffc42e)
![JavaScript](https://img.shields.io/badge/JavaScript-8f1026?style=flat-square&logo=javascript&logoColor=ffc42e)
![No build step](https://img.shields.io/badge/No_build_step-ffc42e?style=flat-square&labelColor=620a18)
![Responsive](https://img.shields.io/badge/Responsive-ffc42e?style=flat-square&labelColor=620a18)

<br />

[The experience](#the-experience) · [Screenshots](#screenshots) · [Quick start](#quick-start) · [Editing content](#editing-content) · [Deployment](#deployment)

</div>

<br />

<img src="screenshots/hero-desktop.jpg" alt="Golden Wok homepage with rotating signature dish table" width="100%" />

<br />

**Golden Wok** is a one-page restaurant website for a Chinese kitchen and cocktail bar by the sea. It pairs warm editorial food photography with playful, scroll-driven interactions — a rotating signature-dish table, a build-your-own feast, a pinned cocktail reel, a 3D menu book and a live reservation ticket.

Designed and built by **Sharat S Unnithan**, using plain **HTML, CSS and vanilla JavaScript** — no frameworks, no dependencies, no build step. Every section is rendered from a single content file.

---

## The experience

|   | Section | What happens |
| :---: | --- | --- |
| **01** | **Hero · 金锅** | Eight signature dishes orbit a crimson table. Drag or use the arrows to rotate; tap a dish to see what is inside. |
| **02** | **Build your table · 点菜** | Add up to eight plates to a round table. A live ticket keeps the total and carries the pre-order into the booking form. |
| **03** | **The kitchen · 厨房** | A full-bleed wok-fire hero with chef's combos that overlap the frame. |
| **04** | **Dining · 食** | Nine dining strips that expand on hover — or open on tap on mobile. |
| **05** | **The bar · 酒** | A pinned cocktail reel. Scroll to move eight drinks horizontally while the headline changes mood. |
| **06** | **Offers** | A full-width offer slider for dim sum brunch, golden-hour cocktails and the roast duck feast. |
| **07** | **The menu · 菜单** | A scroll-driven 3D menu book with six chapters, page turns, chapter chips and a mobile card view. |
| **08** | **Fire & Steam** | A draggable wipe between the wok station and the bamboo steamer, with a gentle auto-sweep. |
| **09** | **Nights & booking · 订位** | An endless bar-nights marquee, then a complete booking flow with dates, times, seats, guests and a live ticket. |

---

## Screenshots

### Build your own feast

| Build your table · 点菜 | The menu book · 菜单 |
| :---: | :---: |
| <img src="screenshots/builder-desktop.jpg" alt="Build your own table with live order ticket" /> | <img src="screenshots/menu-desktop.jpg" alt="Scroll-driven 3D menu book" /> |
| Pick dishes, watch the table fill up and send the order into your booking. | Scroll to turn the pages, or jump straight to a chapter. |

### The booking flow

<img src="screenshots/booking-desktop.jpg" alt="Golden Wok reservation form with live ticket" width="100%" />

### On mobile

| Hero | Menu | Booking |
| :---: | :---: | :---: |
| <img src="screenshots/hero-mobile.jpg" width="210" alt="Mobile hero" /> | <img src="screenshots/menu-mobile.jpg" width="210" alt="Mobile menu card" /> | <img src="screenshots/booking-mobile.jpg" width="210" alt="Mobile booking form" /> |
| The table sits behind the type. | The book becomes a swipeable card list. | The ticket stays readable and close to the form. |

---

## Quick start

No installation, no build step.

### Python (recommended)

```bash
cd golden-wok
python3 -m http.server 4173
```

Open **http://localhost:4173** and press `Ctrl + C` to stop.

### Any static server

```bash
npx serve .
```

Or simply open `index.html` in a browser. A local server is recommended so fonts, images and smooth scrolling behave exactly as they would in production.

---

## Built with

| Layer | Choice |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | Custom CSS — Grid, Flexbox, 3D transforms, `clamp()` |
| Behaviour | Vanilla JavaScript — no libraries |
| Type | **Anton** · **Archivo** · **Inter** · **Caveat** via Google Fonts |
| Imagery | Restaurant photography, editorial crops and Pexels atmosphere shots |
| Content | One file: `js/data.js` |

---

## Editing content

Almost every editable word, price and image lives in **`js/data.js`**.

| Key | Controls |
| --- | --- |
| `brand` | Name, tagline, phone, address, social links, currency |
| `hours` | Opening times. `0 = Sunday` … `6 = Saturday`; use `{ closed: true }` for a day off |
| `ticker` | The gold marquee lines |
| `signature` | The eight dishes on the rotating hero table |
| `tableCategories` / `tableDishes` | The build-your-own-table menu |
| `combos` | The four kitchen combo cards |
| `dining` | The expanding dining strips |
| `cocktails` | The pinned cocktail reel |
| `offers` | The offer slider |
| `menu` | The seven menu-book chapters and their dishes |
| `nights` | The bar-nights marquee |
| `zones` | Bar, terrace, lounge and sunset-deck booking seats |

Example dish:

```js
{
  id: "xlb",
  name: "Truffle Xiao Long Bao",
  cn: "小笼包",
  category: "Dim Sum",
  price: 595,
  desc: "Six soup dumplings, eighteen pleats each, a shaving of black truffle and ginger vinegar.",
  img: "assets/images/dish-xlb.jpg",
  ingredients: ["🥟", "🌶️", "⭐", "🧄", "🍋", "🌿"]
}
```

Opening hours use JavaScript day numbers:

```js
hours: {
  0: { open: "12:00", close: "23:30" }, // Sunday
  1: { closed: true },                  // Monday
  2: { open: "12:00", close: "23:00" }  // Tuesday
}
```

---

## Project structure

```text
golden-wok/
├── index.html                  # Page structure and section copy
├── README.md
├── css/
│   └── styles.css              # Design system, layout, motion, responsive rules
├── js/
│   ├── data.js                 # All restaurant content
│   └── main.js                 # Every interaction, rendered from data.js
├── assets/
│   └── images/                 # Dish, cocktail, venue and logo assets
└── screenshots/                # Images used in this README
```

---

## Design tokens

| Token | Value | Used for |
| --- | --- | --- |
| Crimson | `#8f1026` | Buttons, accents, menu prices |
| Deep crimson | `#620a18` | Tickets, dark sections |
| Crimson dark | `#460711` | Reel and menu backgrounds |
| Gold | `#ffc42e` | Highlights, pills, active states |
| Cream | `#f5eee0` | Plates, book pages, light text |
| Paper | `#f7f0df` | Page background |
| Ink | `#1d1511` | Body copy and dark surfaces |

The layout is mobile-first and responds at **1180px**, **1000px**, **900px**, **820px** and **620px**. Animation respects `prefers-reduced-motion`.

---

## Performance & accessibility

- Images are lazy-loaded and decoded asynchronously.
- Scroll handlers are throttled with `requestAnimationFrame`; measurements are cached.
- Sticky sections avoid layout thrash and use GPU-friendly transforms.
- Keyboard support for the hero table, menu chapters, fire/steam wipe, carousel and booking form.
- Visible `:focus-visible` states and a skip link.
- Reduced-motion users get static marquees and instant page changes.
- Live regions announce changes to the order ticket and reservation status.

---

## Deployment

### GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder.
5. Save — your site will be live at `https://<username>.github.io/<repo>/`.

All asset paths are relative, so GitHub Pages works without configuration.

### Netlify / Vercel

- **Build command:** leave empty
- **Output / publish directory:** `.` (the project root)

---

## Credits

**Created by Sharat S Unnithan.**

- Design direction, front-end development, interaction design and content structure: **Sharat S Unnithan**
- Typography: Archivo, Anton, Inter and Caveat via Google Fonts
- Photography: restaurant imagery and Pexels atmosphere shots, prepared for this project

---

## Notes

> **Booking integration.** The booking form validates, updates the live ticket and shows a confirmation in the browser. Connect it to your booking provider or API to receive requests.

> **Photography.** The imagery is part of this project. If you reuse the layout or content elsewhere, replace the photography with assets you are licensed to use.

- The site name, address, phone number and prices live in `js/data.js` and can be updated there.
- `js/data.js` is the single source of truth for the restaurant.
- © Sharat S Unnithan. All rights reserved.

<br />

<div align="center">

**金锅**

*Designed & built by Sharat S Unnithan.*

*Built with fire, steam and vanilla JavaScript.*

</div>
