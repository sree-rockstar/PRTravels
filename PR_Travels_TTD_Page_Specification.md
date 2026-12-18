# PR Travels — TTD Pilgrimage Page
## Design, content and implementation specification

**Proposed URL:** `/ttd-booking`  
**Brand:** PR Travels  
**Page purpose:** Generate enquiries for combined TTD booking-assistance and premium BYD eMAX7 pilgrimage-travel packages.

> **Website inspection note:** `https://prtravels.in` could not be retrieved in the browsing session used to prepare this package. The implementation must therefore inspect the live site/repository before integration. Do not assume a framework, logo asset path, navigation structure, backend, CMS or contact number. This document specifies the page and integration requirements without authorizing changes to unrelated pages.

---

## 1. Approved business decisions

| Decision | Approved value |
|---|---|
| Booking services | Both Special Entry Darshan and Sri Srinivasa Divyanugraha Visesha Homam |
| Travel model | Combined pilgrimage package |
| Pickup geography | Other supported locations; collect the actual city/location from the customer |
| Pricing | Show package pricing, configured by route and package |
| Vehicle | One white BYD eMAX7 |
| Passenger capacity | Minimum 3, maximum 5 |
| Pickup/drop | Doorstep pick-up and drop, subject to route/service availability |
| Brand presentation | PR Travels, devotional premium visual direction |
| Main message | “Govindaaa Govindaa!” |

### Important business boundaries

- PR Travels is an independent travel and booking-assistance provider, not TTD.
- Do not imply official TTD affiliation, endorsement, guaranteed ticket availability or control over TTD inventory.
- TTD booking confirmation must be distinguished from a PR Travels enquiry or package quotation.
- Do not collect or store TTD passwords, OTPs or customer account credentials.
- Do not publish package prices until an authorized operator has configured and verified them.
- The one white BYD eMAX7 is the featured vehicle. Do not show a multi-car fleet in this page's hero.
- Capacity is 3–5 passengers. Do not allow a submitted enquiry outside that range.

---

## 2. Page objectives

1. Explain the two supported TTD booking-assistance services.
2. Present transport as part of a combined pilgrimage package.
3. Let customers enquire from supported pickup locations beyond Bengaluru.
4. Show clear package pricing after prices are configured.
5. Convert visitors through a concise enquiry form and WhatsApp CTA once the official PR Travels WhatsApp number is configured.
6. Preserve the existing PR Travels brand and website components.

---

## 3. URL, navigation and SEO

- Route: `/ttd-booking`
- Navigation label: `TTD Pilgrimage`
- Page title: `Tirumala Pilgrimage Packages | PR Travels`
- H1: `Your Tirumala Journey Begins With PR Travels`
- Meta description: `Explore PR Travels pilgrimage packages with TTD Special Entry Darshan and Sri Srinivasa Divyanugraha Visesha Homam booking assistance, plus premium white BYD eMAX7 travel.`
- Canonical URL: `https://prtravels.in/ttd-booking` (confirm canonical domain and trailing-slash convention during deployment)
- Primary keyword: `TTD booking assistance`
- Secondary keywords: `Special Entry Darshan assistance`, `Sri Srinivasa Divyanugraha Visesha Homam`, `Tirumala pilgrimage package`, `BYD eMAX7 travel`

Add valid Organization/LocalBusiness and Breadcrumb structured data only after confirming the actual legal business details and website canonical domain. Do not invent address, phone, email, ratings or reviews.

---

## 4. Visual direction

### Design concept
**Devotional luxury, not a generic tour-operator template.**

- Deep emerald / forest green as the principal surface.
- Warm ivory for readable content panels.
- Temple gold as a restrained accent.
- Saffron used sparingly for devotional highlights.
- Existing PR Travels logo, typography and navigation should be reused after inspecting the real website.
- Avoid replacing the site's global styles or homepage design.

### Generated hero asset

File: `assets/ttd-pilgrimage-hero.png`

Use this as the TTD page hero background or as a wide image with a dark overlay. It depicts:
- Tirumala-inspired hills and temple setting.
- Lord Venkateswara devotional imagery.
- Garuda in a reverential/blessing composition.
- One white BYD eMAX7.

The generated image is an illustrative creative asset, not an official TTD photograph, official deity image or verified BYD product photograph. For production, replace it with licensed/approved brand and vehicle photography if required. Do not use the generated visual as the PR Travels logo. Insert the genuine logo from the website's verified assets.

### Image placement

| Asset | Placement | Guidance |
|---|---|---|
| `assets/ttd-pilgrimage-hero.png` | Hero | Use 16:9 crop on desktop; preserve temple, Garuda and car |
| Approved Special Entry Darshan image | Darshan service card | Use genuine/licensed image; no claim of TTD endorsement |
| Approved Homam image | Homam service card | Use genuine/licensed ritual image |
| Actual white BYD eMAX7 photo | Vehicle section | Prefer PR Travels' own vehicle photo |
| PR Travels logo | Header | Extract from verified official site assets; never recreate by guessing |

If the additional service images are not yet approved, use designed icon panels rather than hotlinking random images.

---

## 5. Page structure and approved copy

### A. Hero

**Eyebrow:** PR TRAVELS PRESENTS  
**Headline:** Govindaaa Govindaa!  
**H1:** Your Tirumala Journey Begins With PR Travels  
**Supporting copy:** Plan your pilgrimage with TTD booking assistance and premium doorstep travel in our white BYD eMAX7. From your pickup location to your Tirumala journey, we help bring your travel arrangements together.  
**Primary CTA:** Plan Your Pilgrimage  
**Secondary CTA:** View Packages

Supporting facts:
- Two booking-assistance services
- One white BYD eMAX7
- 3–5 passengers
- Pickup from supported locations

### B. TTD booking assistance

**Section heading:** Booking Assistance for Your Sacred Journey

**Special Entry Darshan**  
Need assistance with Special Entry Darshan booking? Share your preferred date and passenger details. Our team can guide you through the online booking process, subject to official TTD availability and rules.

**Sri Srinivasa Divyanugraha Visesha Homam**  
Seeking to participate in Sri Srinivasa Divyanugraha Visesha Homam? Enquire with PR Travels for assistance with the online booking process, subject to official availability and applicable conditions.

### C. Premium travel

**Heading:** Travel Together. Arrive in Comfort.  
**Copy:** Complete your pilgrimage plan with doorstep pick-up and drop in our white BYD eMAX7. Premium chauffeur-driven travel is available for groups of 3 to 5 passengers, subject to route and vehicle availability.

Feature list:
- One white BYD eMAX7
- Doorstep pick-up and drop
- Chauffeur-driven travel
- 3–5 passengers
- Pickup locations confirmed individually

Do not claim a particular range, charging stop plan, luggage capacity, travel time or included amenities unless verified by the operator.

### D. Package cards

Create three packages:

1. **Darshan Package** — Special Entry Darshan booking assistance + premium travel.
2. **Homam Package** — Sri Srinivasa Divyanugraha Visesha Homam booking assistance + premium travel.
3. **Complete Pilgrimage Package** — assistance for both services + premium travel.

Each card must show:
- Configured price in INR.
- Pickup city/route or route coverage.
- Passenger band (3–5).
- Included services.
- Exclusions and additional charges.
- Availability / quotation caveat.
- `Enquire About This Package` CTA.

**Pricing must be data-driven.** Store price records by package, origin/destination, trip type, date/season where applicable and active date range. Do not hardcode illustrative prices into production. If no active price exists, show `Request a quotation` rather than a fake amount.

### E. How it works

1. Send an enquiry with your pickup location, date, passenger count and selected package.
2. PR Travels checks route/vehicle availability and the applicable package price.
3. Booking-assistance requirements and TTD availability are checked separately.
4. Customer receives the final inclusions, exclusions, terms and payment instructions.
5. Package is marked confirmed only after required confirmations and payment conditions are met.

### F. FAQs

- Which TTD services can I enquire about?
- Can I request both Darshan and Homam assistance?
- Is the BYD eMAX7 included in the package?
- How many passengers can travel?
- Do you provide pickup from locations outside Bengaluru?
- Are TTD tickets guaranteed?
- What happens if the selected TTD service is unavailable?
- What is included in the package price?
- Are tolls, parking, driver allowance and other charges included?
- How do I confirm my package?

### G. Final CTA

**Heading:** Ready to Plan Your Tirumala Pilgrimage?  
**Copy:** Tell us your pickup location, preferred date and booking requirements. PR Travels will help you plan the next steps.  
**CTA:** Enquire With PR Travels  
**Sign-off:** Govindaaa Govindaa!

### H. Required disclaimer

`PR Travels is an independent travel and booking-assistance service and is not affiliated with or endorsed by Tirumala Tirupati Devasthanams (TTD). TTD services are subject to official availability, eligibility and booking conditions. An enquiry or package quotation does not constitute a confirmed TTD booking.`

---

## 6. Enquiry form requirements

Required fields:
- Full name
- Mobile / WhatsApp number (with country code)
- Pickup city and pickup area/address
- Preferred travel date
- Package: Darshan / Homam / Complete Pilgrimage
- Passengers: 3, 4 or 5
- Trip type: one-way / round-trip (only if offered operationally)
- Return date for round-trip
- Notes / special requirements
- Consent to be contacted and privacy notice acknowledgement

Validation:
- Name must not be blank.
- Phone must pass country-aware validation.
- Pickup location must be present.
- Travel date must be valid and not in the past.
- Passenger count must be an integer from 3 through 5.
- Return date must not precede departure date.
- Package selection is mandatory.
- Prevent duplicate submissions and show a clear success/error state.

Do not send personal data to analytics. Use a server-side endpoint and spam protection. A WhatsApp deep link may be enabled after the actual PR Travels WhatsApp number is confirmed; do not insert an assumed number.

---

## 7. Pricing and admin requirements

Suggested data entities:

### `ttd_packages`
- `id`
- `slug`
- `name`
- `description`
- `included_services`
- `exclusions`
- `active`

### `ttd_package_prices`
- `id`
- `package_id`
- `origin_city`
- `origin_area` (optional)
- `destination`
- `trip_type`
- `passenger_min` (3)
- `passenger_max` (5)
- `price_inr`
- `currency` (`INR`)
- `valid_from`
- `valid_until`
- `active`
- `terms_version`

### `ttd_enquiries`
- `id`
- `customer_name`
- `phone`
- `pickup_location`
- `travel_date`
- `return_date`
- `package_id`
- `passenger_count`
- `trip_type`
- `notes`
- `consent_at`
- `status`
- `created_at`

Suggested statuses:
`NEW → CONTACTED → AVAILABILITY_CHECK → QUOTED → CUSTOMER_APPROVAL → PAYMENT_PENDING → CONFIRMED → COMPLETED`

Also support `UNAVAILABLE`, `CANCELLED` and `EXPIRED`.

Admin capabilities:
- Create/edit/disable packages.
- Configure prices by route and trip type.
- Set effective dates and terms.
- Review enquiries and update statuses.
- Record TTD booking assistance outcome separately from transport status.
- Audit price changes and operator actions.

---

## 8. Technical integration rules

1. Inspect the existing repository, framework, routing, CSS system, header/footer and form/backend integration before coding.
2. Add `/ttd-booking` using the existing routing conventions.
3. Reuse existing PR Travels components and genuine logo asset.
4. Scope page-specific CSS to the TTD route; do not leak styles globally.
5. Do not alter existing homepage, corporate transport, fleet, contact or booking pages.
6. Reuse existing analytics and consent mechanisms where available.
7. Add accessible labels, keyboard navigation, focus states and adequate contrast.
8. Optimize hero image using responsive image sizes and modern formats.
9. Add page metadata, canonical URL, Open Graph and social preview image.
10. Add structured data only for verified business facts.
11. Ensure no phone number, email, pricing or route availability is invented.
12. Add tests for form validation, pricing selection, passenger limits, route-specific pricing and status transitions.

---

## 9. Acceptance criteria

- [ ] Existing PR Travels website remains unchanged outside the new page and approved navigation link.
- [ ] `/ttd-booking` loads on desktop and mobile.
- [ ] Genuine PR Travels logo is used.
- [ ] Hero uses approved imagery and readable overlay text.
- [ ] Both TTD services are represented accurately.
- [ ] Three package types are selectable.
- [ ] Prices come from configured data; no placeholder price is published.
- [ ] Pickup location accepts supported cities beyond Bengaluru.
- [ ] Passenger selection is restricted to 3–5.
- [ ] Enquiry form validates and persists data securely.
- [ ] WhatsApp CTA uses only a verified PR Travels number.
- [ ] TTD availability and transport availability are represented separately.
- [ ] Disclaimer is visible before submission.
- [ ] No official TTD affiliation or ticket guarantee is implied.
- [ ] SEO, accessibility, responsive layout and performance checks pass.
- [ ] Regression tests confirm existing pages still work.

---

## 10. Deployment checklist

Before production:
- Confirm canonical domain and live site access.
- Confirm actual PR Travels logo and brand fonts.
- Approve the generated hero or replace with licensed/owned photography.
- Upload actual BYD eMAX7 photograph.
- Confirm supported pickup cities/routes.
- Configure all package prices and exclusions.
- Confirm actual WhatsApp/contact details.
- Confirm enquiry notification recipients and backend.
- Approve privacy notice, terms and cancellation/refund policy.
- Test a full enquiry on mobile and desktop.
- Obtain business approval before publishing.

**Release principle:** Build the TTD page as an isolated addition to PR Travels. Do not refactor unrelated website functionality as part of this work.
