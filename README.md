# BlackNRound-Product-Page

React website for Black'N'Round, converted from the original product, privacy, terms, and data-deletion HTML pages.

## Pages

- `/` — Product page
- `/privacy-policy` — Privacy policy
- `/terms-of-service` — Terms of service
- `/data-deletion` — Data deletion

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run typecheck
npm run build
npm run preview
```

The original HTML files are kept unchanged in `original-html/`.

This is a client-side React Router app. A static host should serve `index.html` for `/`, `/privacy-policy`, `/terms-of-service`, and `/data-deletion`.

## Demo form

The booking form matches the original page. `FORM_ENDPOINT` is left blank, so submitting the form opens the visitor's email app addressed to `contact@bayescompass.com`. To post to a form handler instead, set `FORM_ENDPOINT` in `src/components/BookingDialog.tsx`.

## Notes

Internal links that originally pointed at `https://bayescompass.com/blacknround/...` now use the in-app routes above so the four pages can be opened from this site. External links (Bayes Compass, Google, Meta, mailto) are unchanged.

Legal placeholders from the source pages, such as `[STORAGE REGION]` and `[GOVERNING LAW]`, are preserved exactly.
