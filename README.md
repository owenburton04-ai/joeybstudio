# Joey B Studio

Wedding film website for Joey Ballard (rough draft).

Single-page Next.js site: hero, about, film grid (placeholders for real footage), packages, and an inquiry form that submits directly into Joey's existing Google Form, so responses keep landing in his current spreadsheet.

## Run locally

```bash
npm install
npm run dev
```

## Notes

- All imagery is placeholder gradients sized for Joey's real photos and reels.
- Form field IDs live in `app/components/InquiryForm.tsx`. If the Google Form questions change, re-extract the `entry.*` IDs from the form's public HTML.
- Package contents are placeholder copy for Joey to edit.
