# CardPerks

A small web app for keeping track of the perks on Indian credit cards. Pick your cards, then see each card's rewards, perks and charges, which card to use for a given spend ("Which Card?"), and upcoming spend deadlines for lounge access and expiring offers.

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
| `app.js` | The app itself, no card facts. The end of the file holds the animations and the gestures: hold and drag to reorder the stack, pull an open card down to put it back |
| `style.css` | Styles: light and dark colours (following the phone's setting), text that scales with the phone's text size, and screen transitions |
| `logos.js`, `logos/` | Bank marks (from [indian-banks](https://github.com/praveenpuglia/indian-banks), Amex from Simple Icons) and merchant logos (from [Simple Icons](https://simpleicons.org), CC0). Brands without one get a lettered badge in `logos.js` |
| `sw.js` | Offline cache |
| `cards-more.js` | Generated benefits and earn rates for 275 more cards from CardAdvisor, see below |
| `rank.js` | Places the CardAdvisor cards in "Which card?", next to the picks in `data.js` |
| `tools/import-cardadvisor.js` | Rebuilds `cards-more.js` |
| `check.js` | Data check, see below |

## Card data

The app lists 282 cards. Seven of them have details written in `data.js`: Axis Flipkart, ICICI Amazon Pay, ICICI Sapphiro, HSBC TravelOne, HSBC RuPay Cashback, Amex Platinum Travel and Scapia Federal. Each card page links to its source.

The other 275 cards come from [CardAdvisor](https://cardadvisor.in/data)'s open dataset (CC BY 4.0) and are stored in `cards-more.js`. They show rewards, lounges, fees and forex.

"Which card?" ranks every card that earns something in the chosen category. The seven cards' picks in `SPEND` each carry a rough % back. `rank.js` adds the CardAdvisor cards using CardAdvisor's own % estimates and sorts each list by %:

- A rate tied to merchants counts only where it names that merchant (for example "Swiggy, Zomato" counts for Swiggy and Zomato). Merchants after "excludes" or "except" are skipped.
- A general category rate counts for: online shopping on Amazon, Flipkart and Myntra; dining for Swiggy, Zomato and restaurants; grocery for every grocery merchant, including Blinkit, Zepto and Instamart; travel for every flight option.
- Cabs and Movies use merchant rates only, plus the base rate. Shopping uses the base rate, as everyday spending.
- Foreign Travel scores what you get back minus the forex markup with GST. Cards whose markup isn't published are assumed to charge 3.5%.
- Monthly caps are shown in the reason but don't lower the rank.

To update the CardAdvisor cards, run:

```sh
node tools/import-cardadvisor.js
node check.js
```

Every listed card must have benefits, and `node check.js` fails if one doesn't. Canara, IDBI, PNB and Union Bank cards were removed on 18 Dec 2026 because CardAdvisor has no data for them.

Two forex markups come from the bank's own documents:

- Axis Flipkart, 3.5%, also when you pay in rupees abroad: [Axis Bank credit card MITC](https://www.axis.bank.in/docs/default-source/default-document-library/mitc-credit-cards.pdf)
- Amex Platinum Travel, 3.5%: [American Express Schedule of Fees and Charges](https://www.americanexpress.com/content/dam/amex/in/legal-disclosures/Schedule-of-Fee-and-Charges.pdf), updated 15 Nov 2026

Some benefits only last for a while. In `data.js`, give them an end date with `{until:'YYYY-MM-DD'}` or a start date with `{from:'YYYY-MM-DD'}`, and the app hides them outside those dates. Offers in `OFFERS` and the monthly or quarterly spend goals in `TARGETS` also appear on the Deadlines screen, which can make a calendar file of reminders for the cards you picked. The comment at the top of `data.js` explains the format.

## Check the data

After editing card data, run:

```sh
node check.js
```

It needs Node 18 or later and nothing else. It fails if a card ranked in "Which card?" is missing its details (line, fee, source, rewards, perks or charges), or if a time-limited offer has no valid date: every entry in `OFFERS` needs `until`, every date must be a real `YYYY-MM-DD` day, and a benefit row or pick that reads as time-limited ("offer", "0% forex", "to 31 Jan 2027") must carry a date. It also checks that each spend target names a known card and a month or quarter period, and that the calendar file builds. Expired offers and rows still marked "Not confirmed" are shown as warnings.
