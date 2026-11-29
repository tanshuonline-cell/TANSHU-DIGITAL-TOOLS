# Premium Tool Workspace Design Map

## Goal
Give every tool shortcut a premium, topic-specific opening workspace. Reuse a consistent design system, but do not force one colour, hero image, or illustration onto unrelated tools.

## Protected implementation rules
- This is a design plan only. Do not change tool processing, calculations, upload/export behavior, routes, permissions, payments, login, APIs, database, environment variables, or dependencies as part of visual work.
- Keep each tool's existing functionality and settings. Visual wrappers may reorganize presentation, not remove controls.
- Keep desktop layouts full-width and balanced: controls on the left, live preview/work area on the right where the tool has a preview. On smaller screens, stack cleanly.
- Use original topic-relevant visual assets or CSS illustrations; never use misleading sample data as real user content.
- Each tool must be tested individually after styling. No bulk CSS selectors that accidentally alter unrelated tools.
- Preview branch only. No merge or Production deployment without explicit approval.

## Shared premium design language
- Rich, polished visual hierarchy; strong heading, concise purpose statement, clear primary action.
- A topic-specific hero visual / sample preview, not a generic empty panel.
- Prominent Upload / Start action where applicable, supported formats and size limits shown accurately.
- Feature highlights in compact cards; helpful empty states and clear first-step guidance.
- Consistent spacing, typography, rounded surfaces, subtle depth, focus states and accessible contrast.
- Each workspace must use the existing Hindi/English language state and preserve current navigation/back behavior.
- Never claim "free", "secure", "AI", "instant" or file limits unless the current tool actually supports that claim.

## Topic-to-visual mapping

| Topic family | Visual direction | Hero / preview imagery | Palette |
|---|---|---|---|
| Passport, PAN and ID photo | Precision photo-studio workspace; crop frame, measurement guides, print sheet | Passport portrait, crop guides, A4 photo sheet | Deep navy, cyan, clean white |
| PVC / ID cards | Premium card-production desk; front/back card mockups and sheet layout | PVC card mockups, card tray / print sheet | Navy, electric blue, teal |
| Card covers, visiting cards, banners and graphics | Creative design studio with floating print-ready designs | Folded card, business card, poster / banner mockups | Midnight navy, violet, magenta, cyan |
| PDF editing, merge, split, compress and page tools | Document command centre; page thumbnails and page-stack previews | PDF pages, annotation marks, page organizer | Indigo, blue, cool grey |
| JPG / image to PDF and scan tools | Scan-to-document workbench with page stack and output preview | Scanned sheets, image tiles becoming PDF pages | Blue, cyan, white |
| Photo cleanup, background, enhancement and portrait | Visual image lab with before/after comparison | Portrait cutout, background swatches, retouch preview | Charcoal, violet, aqua |
| Signature, stamp and seal | Precision ink / stationery studio | Signature strokes, stamp impression, seal preview | Deep teal, graphite, muted gold |
| Invoice, billing and business documents | Modern business desk with clear document preview | Invoice, receipt, ledger and letterhead mockups | Emerald, white, dark slate |
| Resume, biodata and career | Professional career studio | Resume page, profile layout, skill timeline | Royal blue, white, restrained gold |
| Certificates, applications, letters and affidavits | Formal document studio | Certificate borders, official letter page, document stack | Burgundy, navy, ivory, gold |
| Forms, customer records and CSC workflows | Service-counter workbench; step-by-step form workflow | Intake form, checklist, receipt / status card | Teal, navy, white |
| QR, barcode, web and social tools | Digital creator lab with code / social preview | QR tile, barcode, social post mockup | Indigo, cyan, electric violet |
| Print, scan and printer utilities | Print production console | A4 / 4×6 paper layouts, printer sheet preview | Blue, graphite, white |
| Education and exam utilities | Student productivity desk | Exam sheet, notebook, admit-card style preview | Blue, amber, white |
| Banking, finance and calculators | Financial dashboard with legible figures and calculator surface | Calculator, statement / chart motifs | Emerald, navy, white |
| Government portal quick access | Trustworthy service directory, not a fake government portal | Neutral service icons and official-link cards | Navy, saffron accent, white |
| General utility and file tools | Minimal utility workbench | File types, conversion arrows, utility icons | Slate, cyan, white |

## Shortcut-by-shortcut mapping (61 current Maker shortcuts)

### Business, billing and shop identity
- INVOICE MAKER — invoice preview; emerald business palette.
- Visiting Card Maker — front/back business-card mockup; navy/cyan.
- Letterhead Designer — branded letterhead page; navy/ivory/gold.
- Bank Letter Maker — formal bank-letter preview; navy/ivory.
- CSC & Cyber Cafe Customer Service Forms — service-counter form and receipt preview; teal/navy.

### Photo, portrait and image editing
- Instant Passport Photo Maker — portrait crop + A4 sheet; navy/cyan.
- Photo Sheet Maker — multi-photo print sheet; blue/white.
- Signature Background Remover — signature before/after; graphite/teal.
- PAN Photo & Signature Resizer — separate photo/signature crop frames; navy/cyan.
- Photo Background Remover — before/after cutout; charcoal/violet.
- Exact KB Photo Compressor — original/output size comparison; blue/teal.
- Photo Enhancer & Upscaler — before/after image detail; violet/aqua.
- Bulk Photo Cropper — multi-image crop grid; navy/cyan.
- Screenshot Text Editor — screenshot canvas and text overlays; indigo.
- Thumb Impression Resizer — ink impression and crop frame; graphite/teal.
- AI Passport Photo Studio — portrait studio preview; navy/cyan.
- Background Swap Studio — portrait with background swatches; violet/aqua.
- Photo Cutout & Selection — selection outline and transparent checkerboard; charcoal/cyan.
- Photo Cartoon Maker — original/cartoon comparison; violet/magenta.
- Photo Collage Maker — collage grid preview; violet/cyan.
- Photo Fit & DP Maker — circular DP and square crop preview; blue.
- Photo Border & Frame Studio — framed portrait mockups; plum/gold.
- Shape Mask & Cutout Studio — geometric masks; violet/cyan.
- Photo Adjust & Preset Studio — image adjustment panel and preset thumbnails; charcoal/aqua.
- HD Portrait & Skin Tone Studio — portrait comparison; warm neutral/violet.
- AI Photo Expand & Enhance — expanded canvas before/after; indigo/cyan.
- Clone & Object Cleanup — cleanup canvas with brush cursor motif; charcoal/violet.
- Photo Shapes & Brush Effects — brush and shape canvas; magenta/indigo.

### PVC, cards, covers and print layouts
- PVC Card Maker — front/back PVC card preview; navy/blue.
- PVC CARD MAKER (PHOTO) — card crop and A4/4×6 sheet; navy/teal.
- INSTANT PVC CARD MAKER (PDF) — front/back card and print tray preview; navy/electric blue.
- Card Cover Maker — folded card cover mockup; midnight/violet/cyan.
- Aadhaar Card Crop & Print — front/back card layout; navy/cyan.
- PAN Card Crop & Print — PAN card print layout; navy/teal.
- Notebook Name Sticker Maker — sticker-sheet preview; blue/amber.
- A4 Multiple Photo Sheet — A4 photo grid; blue/white.
- WhatsApp Print Editor — chat image and A4 print preview; green/teal.

### PDF, scanning and document conversion
- PDF Editor Studio — editable page canvas and page thumbnails; indigo/blue.
- PDF 4 Pages Per Sheet — four-up page layout; blue/white.
- JPG to PDF Maker — image tiles to PDF page stack; cyan/blue.
- PDF Compress & Resize — before/after file-size comparison; indigo/teal.
- PDF Merge & Split — page stack and split/merge visual; indigo.
- Scan to PDF Maker — scanned page stack; blue/cyan.
- Document Perspective Fix — four-corner document correction; teal/blue.
- Mobile Camera Document Scanner — camera frame and scan preview; charcoal/cyan.
- PDF Page Organizer — draggable page thumbnails; indigo.
- PDF Text & Annotation Tools — PDF canvas with annotation marks; indigo/blue.
- Image to PDF Maker — image-to-page preview; cyan/blue.
- PDF Page Numbers & Watermark — page-number and watermark preview; navy/blue.
- PDF Form Filler — form fields over document preview; blue/white.

### Signature, stamp and official stationery
- Signature Maker — signature ink canvas; graphite/teal.
- Rubber Stamp / Seal Designer — circular stamp impression; graphite/gold.
- Certificate Template Studio — certificate gallery and document preview; burgundy/ivory/gold.
- Document & Certificate Studio — formal document workspace; navy/ivory.
- Application & Letter Maker — application page preview; navy/ivory.
- Agreement & Affidavit Draft Maker — formal legal-document preview; burgundy/navy.
- Bulk Certificate Maker — batch certificate grid; burgundy/gold.
- Affidavit Draft Maker — affidavit page preview; burgundy/navy.
- Leave Application Maker — leave-letter preview; navy/ivory.

### Career and personal documents
- Resume Maker — resume templates and live page preview; royal blue/white/gold.
- Biodata Maker — biodata page preview; royal blue/ivory.

## Implementation order
1. Establish a reusable visual shell and tokens without changing tool logic.
2. Pilot on Card Cover Maker (the sample approved by the user) and verify desktop full-screen plus mobile.
3. Apply by topic family in small isolated batches, starting with the ten SEO landing-page destination tools.
4. For each batch, compare changed-file lists, build, open the Cloudflare Preview, test uploads/settings/previews/exports and Hindi/English.
5. Expand to remaining shortcuts only after the relevant batch passes. Keep all work on this feature branch until explicitly reviewed.
