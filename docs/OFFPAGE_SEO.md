# Off-page SEO checklist (things that happen outside the code)

Do these once the real domain is live. Ordered by payoff for a new dispatch company.

## 1. Domain and basics
- [ ] Move to a dedicated `.com` (not a subdomain of the dev company). Update `siteUrl` in `data/site.json`, then rebuild.
- [ ] Set 301 redirects from the old address to the new one.
- [ ] Add the site to **Google Search Console** and **Bing Webmaster Tools**, submit `/sitemap.xml`.
- [ ] Add the real phone, email, MC and USDOT numbers in `data/site.json` (search engines and carriers check these).

## 2. Business profiles (NAP: name, address, phone must match everywhere)
- [ ] **Google Business Profile** (service-area business if there is no public office).
- [ ] Bing Places, Apple Business Connect.
- [ ] Facebook page, LinkedIn company page, Instagram, YouTube. Add the links to `sameAs` in the Organization data on the home page once they exist.
- [ ] FMCSA / SAFER listing and broker-carrier registries (MC and USDOT must match the site footer).

## 3. Trust and reviews
- [ ] Ask the first carriers for Google reviews. Add real quotes to the site only with permission (no invented testimonials).
- [ ] Join and link from: Trucking Truth, Truckers Report, Owner-Operator Independent Drivers Association (OOIDA) directories, local trucking associations.

## 4. Backlinks (earn, do not buy)
- [ ] Guest posts / quotes on trucking blogs: "how to negotiate rates", "reefer vs dry van", "new MC authority checklist".
- [ ] Directory listings for dispatch services (only real, relevant ones).
- [ ] Partnerships: factoring companies, insurance agents, load boards. Ask for a link on their partner page.
- [ ] Content people link to: a lane-rate explainer, a new-authority checklist PDF, a detention-pay guide.

## 5. Social sharing
- The share image is a square logo card (WhatsApp, Facebook, LinkedIn). After deploying, test each link in the Facebook Sharing Debugger and LinkedIn Post Inspector to refresh the cache.

## 6. Local and language
- [ ] If Punjabi dispatchers exist, publish a Punjabi landing page (`/pa`) and a Punjabi Google Business description. Competition is low and drivers search in Punjabi.

## 7. Ongoing
- Monthly: check Search Console for errors and top queries, add one useful article, ask one new carrier for a review.
