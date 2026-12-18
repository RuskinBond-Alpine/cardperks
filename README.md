# CardPerks

A small web app for keeping track of the perks on Indian credit cards. Pick your banks and cards, then see each card's rewards, perks and charges, which card to use for a given spend ("Which card?"), and upcoming spend deadlines for lounge access and expiring offers.

It is plain HTML, CSS and JavaScript with no build step. Choices are saved in the browser's local storage, and a service worker lets it work offline once installed as a home screen app.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

The service worker only registers over HTTPS, so offline use works on GitHub Pages but not on `localhost`.

## Files

| File | What it holds |
| --- | --- |
| `data.js` | All card data: `CARDS`, best-card picks (`SPEND`), time-limited `OFFERS` and recurring spend `TARGETS` |
| `app.js` | The app itself, no card facts |
| `style.css` | Styles, including screen transitions (View Transitions where the browser has them) |
| `logos.js`, `logos/` | Bank marks (from [indian-banks](https://github.com/praveenpuglia/indian-banks), Amex from Simple Icons) and merchant logos (from [Simple Icons](https://simpleicons.org), CC0). Brands without one get a lettered badge in `logos.js` |
| `sw.js` | Offline cache |
| `cards-more.js` | Generated benefits for 275 more cards from CardAdvisor, see below |
| `tools/import-cardadvisor.js` | Rebuilds `cards-more.js` |
| `check.js` | Data check, see below |

## Card data

Seven cards have hand-checked details: Axis Flipkart, ICICI Amazon Pay, ICICI Sapphiro, HSBC TravelOne, HSBC RuPay Cashback, Amex Platinum Travel and Scapia Federal. Each links its source on its card page. 275 more cards get rewards, lounges, fees and forex from [CardAdvisor](https://cardadvisor.in/data)'s open dataset (CC BY 4.0), in `cards-more.js`. These are not yet ranked in "Which card?". To refresh them, run `node tools/import-cardadvisor.js` and then `node check.js`. Only cards with benefits are listed: `node check.js` fails on a listed card without them. Canara, IDBI, PNB and Union Bank cards were dropped (18 Dec 2026) because CardAdvisor has no data for them.

Forex markups not shown on the card pages themselves come from:

- Axis Flipkart, 3.5% (and 3.5% when paying in rupees abroad): [Axis Bank credit card MITC](https://www.axis.bank.in/docs/default-source/default-document-library/mitc-credit-cards.pdf)
- Amex Platinum Travel, 3.5%: [American Express Schedule of Fees and Charges](https://www.americanexpress.com/content/dam/amex/in/legal-disclosures/Schedule-of-Fee-and-Charges.pdf), updated 15 Nov 2026

Time-limited benefits carry a date in `data.js`, `{until:'YYYY-MM-DD'}` or `{from:'YYYY-MM-DD'}`, and the app hides them by itself once the date passes. Offers in `OFFERS` also show on Deadlines until their last day, alongside the monthly or quarterly spend goals in `TARGETS`. The Deadlines screen builds a calendar file of reminders for the cards you picked. See the comment at the top of `data.js`.

## Check the data

After editing card data, run:

```sh
node check.js
```

It needs Node 18 or later and nothing else. It fails if a card ranked in "Which card?" is missing its details (line, fee, source, rewards, perks or charges), or if a time-limited offer has no valid date: every entry in `OFFERS` needs `until`, every date must be a real `YYYY-MM-DD` day, and a benefit row or pick that reads as time-limited ("offer", "0% forex", "to 31 Jan 2027") must carry a date. It also checks that each spend target names a known card and a month or quarter period, and that the calendar file builds. Expired offers and rows still marked "Not confirmed" are shown as warnings.
