# VALVER Reference Analysis

## Scope and method

Reviewed the live reference at [valver.co.in](https://www.valver.co.in/) and the current Quantum India Engineering implementation in the local browser. The homepage was visually compared at 1440×900 and 390×844; the reference was also inspected on its catalogue, product details, assembly, industry, downloads, blog and article pages. The contact form was inspected but not submitted.

The goal is to use the reference for layout and interaction patterns while retaining Quantum India Engineering's identity, original copy and authorized imagery. No reference logo, text or images should be reused without permission.

## Reference navigation and page structure

### Navigation model

The desktop header has a left-aligned logo and a single right-aligned navigation row: Home, About, Products, Assembly, Services, Industries, Partners, Blog and Contact. Products opens a three-column mega-menu organized by product type, industry and application; hovering the trigger opens it. The desktop header has no separate quote button.

At 390px, the 62px header shows the logo and a hamburger button. Opening it reveals a vertical navigation panel, including quote and catalogue actions; selecting a link closes the panel. The page had no horizontal overflow at this viewport.

The reference does not expose a standalone page for every navigation label:

| Reference destination | URL pattern / behavior |
| --- | --- |
| Home | `/` |
| About, Services, Industries, Partners, Contact | Homepage sections addressed by fragments such as `/#about` and `/#contact` |
| Products | `/products/`; search plus brand and category filters |
| Product detail | `/products/<product-slug>/` |
| Assembly | `/assembly/` |
| Industry detail | `/industries/<industry-slug>/` |
| Downloads | `/downloads/` |
| Blog and article | `/blog/` and `/blog/<article-slug>/` |

Standalone `/about`, `/services`, `/partners` and `/contact` paths returned 404 during inspection. These should not be mistaken for reference page templates. The current Quantum India Engineering app already has separate routes for them; the implementation plan below preserves those requested URLs and gives each a page-specific adaptation of the relevant reference content.

### Homepage order

1. Fixed header.
2. Full-width industrial hero with headline, supporting copy and statistics.
3. Company introduction, mission and vision, milestones and values.
4. Product and brand overview.
5. Popular products.
6. Energy-savings section.
7. Company advantage / reasons to choose the supplier.
8. Engineering services and service process.
9. Industries served.
10. Authorized partner information and certificate.
11. Customer proof, standards and testing.
12. Blog cards.
13. Quote / enquiry form.
14. Multi-column footer.

## Visual system and layout observations

| Element | Observed reference treatment |
| --- | --- |
| Typography | Inter sans-serif. Desktop hero heading measured 62.4px; section headings typically 41.6–48px. At 390px, hero heading measured 36.8px. |
| Header | White, fixed, 62px high. At 1440px the logo image measured about 106×30px, positioned around 84px from the left. |
| Main colors | White backgrounds; slate body copy (`#334155`); deep navy hero/footer (`#0f1b3d`); darker savings section (`#060e1e`); light gray section (`#f8fafc`). The catalogue hero is a related navy (`rgb(7, 27, 58)`). Orange is used as a restrained brand/action accent. |
| Containers | On desktop, common content bounds were approximately 1253–1282px wide, beginning around x=72–86px at a 1440px viewport. |
| Section spacing | Most standard homepage sections use 88px top and bottom padding on desktop. Large image/content sections vary in total height. |
| Homepage hero | Full-bleed industrial piping/plant photograph with a strong dark navy overlay. Measured section height: about 774px on desktop and 813px at 390px. Left-aligned white title and copy; statistics sit near the bottom. No prominent hero CTA was visible in the reference. |
| Footer | Deep navy, approximately 405px high on desktop, with multiple link/contact groups and a lower legal row. |
| Interactions | Product mega-menu opens on hover; mobile menu opens by button and closes after navigation. Product cards and links are interactive. Avoid adding decorative motion not present in the reference. |

The reference page's visible structure is more important than exact counter values: some homepage statistics changed between visits.

## Page-specific patterns

### Catalogue and product detail

The catalogue uses its own dark navy hero, measured about 379px high at desktop, followed by search, brand filters and category filters. The product list contains 27 products. Filter chips are fully rounded (`100px` radius); the selected chip is navy with white text. Desktop cards measured about 296×515px with a 14px radius, fine gray border (`#e5e7eb`), white background and contained product imagery. At 390px, cards stack vertically at about 334px wide.

Product detail pages use a distinct two-column product presentation rather than the catalogue card template: breadcrumb, contained product image, brand/category/name/summary, enquiry actions, downloadable documentation, technical specifications, features, industries and related products. Several distinct product detail URLs loaded successfully.

### Other content

- Industry detail pages are available for individual industries and have their own descriptions and solution links.
- Services are represented by a homepage section with service offerings and a process, not a standalone reference route.
- Partner information is a homepage section with partner-specific content and a certificate; it is not a standalone `/partners` page.
- Downloads is a resource listing with datasheet/manual PDF links.
- Blog has a listing page and individual article pages.
- Contact is a homepage enquiry section. The inspected form has required name, email, phone and requirements fields, optional company and product/category fields, and a “Send Request” action. Its submission was not tested.

## Pre-redesign baseline comparison

The comparison below describes the implementation before the premium redesign
phase. It is retained as a historical baseline, not a description of the
current code.

| Area | Current Quantum India Engineering implementation | Difference to address |
| --- | --- | --- |
| Brand and visual language | Original Quantum India Engineering identity, Manrope and Space Grotesk, navy `#101f2e` and orange `#f36b35`. | Keep Quantum India Engineering branding and authorized assets, but tune layout, type scale, colors and imagery toward the reference rather than inventing additional motifs. |
| Header | 76px sticky header with Quantum India Engineering mark, a quote CTA, Products and Resources dropdowns, and route-based navigation. | Reference header is 62px, has no desktop quote CTA, and has a Products mega-menu grouped by type/industry/application. Navigation labels and hierarchy differ. |
| Homepage hero | CAD/engineering-table image, orange-highlighted headline and two CTAs. H1 measured 103.68px desktop and 51.2px mobile. | Reference uses a dark, full-bleed process-plant image, white heading, no visible hero CTA, and a smaller H1: 62.4px desktop / 36.8px mobile. |
| Homepage order/content | Current sections cover introduction, categories, featured products, industries, trust, resources and a contact CTA. | The reference adds or emphasizes company milestones/values, savings, its advantage, a dedicated services flow, partner evidence and customer proof; section order differs. |
| Shared page template | Interior routes use a reusable `PageHero`; the Products page contains category and sample product grids. | Reference catalogue and product details have distinct structures. Reusing one generic hero/layout across all pages will not match those pages. |
| Products | Three sample categories/products; no individual product detail route was found. | Reference has a searchable/filterable 27-product catalogue and separate detail pages with technical data and downloadable documents. |
| Industries / services / brands | Separate Quantum India Engineering routes exist, using current generic page styling and sample content. | Reference industry pages are per-industry; services and partner information are sections on the homepage. Page-specific adaptation is needed while retaining the requested URLs. |
| Downloads / blog | Downloads provides clearly labeled original starter text files and a request-datasheet action. The blog index uses a three-column, text-led article-card layout; article pages present a reading column and enquiry CTA without a decorative hero image. | The reference offers manufacturer documents and a text-led insight index/article layout. Quantum's starter files are not manufacturer datasheets, and its original articles should remain clearly distinct from reference copy. |
| Contact | Separate route and frontend mailto-based form; the current email is a placeholder. | Reference places the form in the homepage contact section and marks key fields required. Do not imply server submission until a real destination is configured. |
| Footer | Quantum India Engineering footer is a four-column layout and measured about 565px high at desktop. | Reference footer is shorter (about 405px) and has a different information hierarchy. |

### Browser comparison measurements

Both local and reference pages were opened in the browser at 1440×900 and 390×844. The homepage was visually compared at both sizes. Neither page had horizontal overflow at the tested mobile viewport (the browser's 390px viewport had a 375px layout/client width because of the scrollbar).

| Measurement | Reference | Current local homepage |
| --- | ---: | ---: |
| Desktop header height | 62px | 77px |
| Desktop hero H1 | 62.4px | 103.68px |
| Mobile hero H1 | 36.8px | 51.2px |
| Mobile hero section height | ~813px | ~707px |
| Desktop footer height | ~405px | ~565px |

These are comparison baselines, not implementation targets to copy blindly; they should be rechecked against route-specific content during visual QA.

## Approved correction plan

1. **Design foundation and shell:** Align header height, Inter-based type scale, container widths, navy/white/gray palette, section spacing and footer proportions with the measured reference. Keep Quantum India Engineering's logo, original writing and licensed imagery.
2. **Homepage:** Reorder and rebuild the existing reusable sections to follow the reference's sequence and density. Replace the generic hero composition with a licensed/authorized industrial-process image treatment; retain Quantum India Engineering content.
3. **Navigation and routes:** Keep the existing requested standalone URLs. Make the Products menu a grouped mega-menu and make every separate page visually specific to its reference analogue instead of reusing a generic page template.
4. **Products:** Add local TypeScript product data, a searchable/filterable catalogue, product-detail routes, specifications, related items and only authorized/local documents.
5. **Remaining pages:** Rework About, Industries, Services, Brands, Downloads, Blog/article and Contact layouts individually from their corresponding reference patterns. Keep the frontend-only contact workflow explicit until a submission destination is agreed.
6. **Visual QA:** For each implemented route, compare local and reference at matching 1440×900 and 390×844 viewports; correct header, hero, section order, image proportions, spacing, cards and footer. Then run the existing typecheck/build and verify navigation, filters, downloads and mobile menu.

This document records the pre-implementation baseline. Implementation began after approval of the correction plan; subsequent product imagery uses locally stored Pexels-licensed stock photographs rather than VALVER assets. The product content and images are illustrative and are not manufacturer-specific documentation.

## Phase-one implementation update

The first redesign phase updates the shared design foundation, navigation,
homepage, footer and manufacturer-information page. It retains Quantum India
Engineering branding and uses original copy; reference assets are not reused.

- Design tokens now use the requested navy, orange, off-white, white and
  charcoal palette. Manrope is used for headings and Inter for body text.
- The desktop header is 72px tall with a Products mega-menu, Resources dropdown
  and quote CTA. The mobile navigation closes after selection. The header's
  desktop-only quote CTA is hidden below the desktop breakpoint.
- The homepage now presents the hero, company introduction, product families,
  featured catalogue examples, industries, engineering advantages, expertise,
  manufacturer-information note, articles and enquiry form in that order.
- Unverified company statistics, testimonials and manufacturer names were
  removed. Product examples remain clearly identified as indicative; exact
  configuration, availability and technical details require confirmation.
- The footer contains product-category links and the supplied Quantum India
  Engineering address, phone number and email.
- Browser verification covered the homepage at 1440px and 390px, mobile
  navigation at 390px, layout overflow at 390px and 360px, product-category
  dropdown navigation, the contact route and a product-detail refresh. No
  horizontal overflow was observed after correcting the mobile header CTA.

Further page-specific visual refinement remains planned for the catalogue and
other interior routes. The frontend contact form still opens the visitor's
default email application; it does not submit to a server.
