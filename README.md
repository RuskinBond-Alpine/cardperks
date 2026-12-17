# cardperks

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
| `app.js` | All card data (`CARDS`, `SPEND`) and the app itself |
| `style.css` | Styles |
| `sw.js` | Offline cache |
| `reminders.ics` | Calendar reminders for spend deadlines |
| `check.js` | Data check, see below |

## Card data

Seven cards have full details: Axis Flipkart, ICICI Amazon Pay, ICICI Sapphiro, HSBC TravelOne, HSBC RuPay Cashback, Amex Platinum Travel and Scapia Federal. Each links its source on its card page. About 300 other cards are listed by name only, partly from [CardAdvisor](https://cardadvisor.in/data) (CC BY 4.0), and are left out of "Which card?".

Forex markups not shown on the card pages themselves come from:

- Axis Flipkart, 3.5% (and 3.5% when paying in rupees abroad): [Axis Bank credit card MITC](https://www.axis.bank.in/docs/default-source/default-document-library/mitc-credit-cards.pdf)
- Amex Platinum Travel, 3.5%: [American Express Schedule of Fees and Charges](https://www.americanexpress.com/content/dam/amex/in/legal-disclosures/Schedule-of-Fee-and-Charges.pdf), updated 15 Nov 2026

Some offers are time-limited and hardcoded: HSBC RuPay offers end 31 Dec 2026 and its 0% forex ends 31 Jan 2027. Update them in `app.js` when they change.

## Check the data

After editing card data, run:

```sh
node check.js
```

It needs Node 18 or later and nothing else. It fails if a card ranked in "Which card?" is missing its details (line, fee, source, rewards, perks or charges), or if a time-limited offer has no valid end date. Expired offers and rows still marked "Not confirmed" are shown as warnings.
