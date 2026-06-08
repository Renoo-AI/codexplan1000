# Lead Database Schema

The JSON file is the source of truth. CSV exports are generated from it.

Fields:
- `id`
- `businessName`
- `category`
- `city`
- `instagram`
- `facebook`
- `website`
- `whatsapp`
- `lastActiveDate`
- `followerCount`
- `evidenceOfPain`
- `exactCustomerQuote`
- `currentOrderFlow`
- `websiteQualityScore`
- `opportunityScore`
- `bestOfferAngle`
- `personalizedDmDraft`
- `status`
- `nextAction`
- `notes`

Allowed statuses:
- `not_contacted`
- `drafted`
- `sent`
- `replied`
- `follow_up`
- `closed`
- `lost`

Scoring:
- Active audience: 0-20
- Visible customer demand: 0-20
- Weak digital system: 0-20
- Business quality/branding: 0-15
- Benefit from catalog/booking: 0-15
- Likelihood to pay: 0-10
