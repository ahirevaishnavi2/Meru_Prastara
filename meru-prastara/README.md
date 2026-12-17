# Meru Prastara: The Human Pascal Engine

A phone page for the human Pascal triangle. A participant opens the link, enters
her row and position, and her phone fills with one colour:

- yellow if the number in that cell of Pascal's triangle is odd
- red if it is even

When everyone holds up a phone, the crowd forms the pattern. No server, database
or login is needed. It is a static site.

## Files

| File | Purpose |
| --- | --- |
| `index.html`, `app.js`, `styles.css` | The participant page |
| `parity.js` | Odd or even rule, exact for any row count |
| `config.js` | Rows and colours. Edit before deploying |
| `admin.html` | Organiser page: expected pattern, counts, countdown link and QR |
| `test.js` | Checks the rule against real Pascal numbers and the proposal's counts |
| `vercel.json` | Vercel settings |

## Deploy on Vercel

Option A, drag and drop (no tools):
1. Make a free account at vercel.com and push this folder to a GitHub repository.
2. In Vercel choose Add New, Project, import the repository.
3. Framework preset: Other. Leave build and output settings empty. Deploy.

Option B, command line:
```
npm i -g vercel
cd meru-prastara
vercel --prod
```

You get a link such as `https://your-project.vercel.app`. Open it on a phone.

## Before the event

1. Set `rows` in `config.js` (25, 37 or 43), or use `?rows=25` in the link.
2. Open `/admin`, type the total rows and press Run. It draws the triangle as dots
   (yellow odd, red even) with counts. Hover over or tap any dot to see its row and
   position. Untick "Colour by odd / even" for plain dots.
3. Test with a few phones. Check the colours in the real venue light.

## Using it

Plain link: `https://your-project.vercel.app/`
Each person enters row and position, and the colour shows at once.

Countdown link (all phones change together):
1. Open `/admin`, set the seconds, press Make link.
2. Show the QR code or share the link. Everyone enters a position and waits.
3. At zero every phone switches to its colour. Phones can differ by a second or two,
   because each uses its own clock.

Row and position are counted from 1. Row 1 is the top cell. Position 1 is the
leftmost cell of the row as seen from the front. A person can also be sent a link
that fills the numbers in: `/?r=12&p=5`.

## Notes

- The page keeps the screen awake while the colour shows, on phones that allow it.
  Ask everyone to set brightness to maximum.
- A reload resumes the same position. The Change button clears it.
- The page checks that the position exists (row 1 to the last row, position 1 to
  the row number). It cannot stop two people choosing the same position. Use
  numbered ground markers and marshals, as in the proposal.
- `admin.html` has no password and holds nothing secret. The QR image comes from
  api.qrserver.com, so the link is sent to that service. Remove that block if you
  do not want that.

## Test

```
node test.js
```
