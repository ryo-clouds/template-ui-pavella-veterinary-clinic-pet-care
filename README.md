# Pavella — Veterinary Clinic & Pet Care Website Template

HTML CSS JavaScript visit planner with boarding estimator, vets, services &
wellness plans. 12 pages + 100 icons. Zero build step: open `index.html`
in a browser (works from `file://`, no CDN, no framework).

Get it on Gumroad: https://ryoclouds.gumroad.com/l/pavella-veterinary-clinic-pet-care-website-template
Free starter: https://ryoclouds.gumroad.com/l/pavella-starter-free-veterinary-clinic-website-template
More templates: https://github.com/ryo-clouds

## What's inside

- **12 pages** — home, services & prices, vets, vet profile, visit planner,
  boarding estimator, wellness plans, gallery, about, FAQ, contact, 404.
- **Working visit planner** — species (dog/cat/rabbit) × life stage
  (puppy-kitten/adult/senior) sets visit duration, filters services and
  matched vets, and disables time slots that would end after closing
  (with the reason shown). Composes a WhatsApp / copy-paste request.
- **Boarding estimator** — nights × species/size rate + add-ons
  (per-day vs per-stay kept separate), live total.
- **Wellness plans + vaccine due-date estimator** — sample intervals only.
- **100 line icons** — one 24px grid, 1.5 stroke, in `assets/icons/`.
- Real demo photography (Pexels, credited in `photos/SOURCES.md`),
  self-hosted OFL fonts (Merriweather + Nunito Sans, subset woff2).

## Structure

```
*.html                  12 pages
assets/css/app.css      design system (deep teal + apricot on warm oat)
assets/js/data.js       ONE config: species, stages, services, vets, hours,
                        boarding rates, wellness plans — edit this to rebrand
assets/js/app.js        nav, filters, demo forms, hero mini-planner
assets/js/planner.js    visit planner + boarding + vaccine estimators
assets/icons/           100 SVG icons
assets/img/             demo photos + favicon
assets/fonts/           OFL fonts + licenses
photos/SOURCES.md       photo credits and license
```

## Honest limits — read before launch

- **Front-end only.** No real-time booking, no database, no payments,
  nothing is stored. The planner composes a request and hands off via
  WhatsApp deep link / copy-paste; connect a form service or your practice
  management system to receive real requests. The clinic must confirm
  every appointment.
- **Not medical advice.** The vaccine estimator demonstrates sample
  interval maths. Real schedules vary by pet, product and region.
- **All sample data is fictional** and labelled SAMPLE: clinic name, vets,
  prices, ratings, hours, phone `(555) 014-7788`, reference codes.
  Replace everything in `assets/js/data.js` and the page copy.
- Demo photos are Pexels-licensed; replace with your own clinic photography
  (do not sell the unaltered photos themselves).

## License

Template license in `LICENSE.md`. Fonts: SIL Open Font License
(`assets/fonts/OFL-*.txt`). Photos: Pexels License (`photos/SOURCES.md`).
