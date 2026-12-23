# requirements.md — Ghats Arcade
**Version 4.5** — Canonical product requirements. The CRM is the business system of record. Sections 3.3, 7.5 and 8 define the proposed CRM upgrade and its release tests. Section 10 distinguishes existing features from planned work.

---

## 1. Project Overview

**Name:** Ghats Arcade
**Tagline:** "Where the Western Ghats meet the Palakkad Gap. A farmland for your family."

**Brand voice:**
Warm and familial. Poetic and lifestyle-led. Transparent and process-detailed. Theme-driven and culturally rooted. Never corporate. Never pushy. Always honest.

**One-sentence positioning:**
A theme-based, gated community of managed farmlands on the Kerala–Tamil Nadu border — clear in titles, engineered in infrastructure, and managed by people who actually live here.

**Purpose:**
Ghats Arcade is the marketing, lead-generation, and CRM platform for a managed agri-farmland business rooted in Eruthempathy, Palakkad — on the Kerala side of the Palakkad Gap, 80 km from Coimbatore. We source dryland parcels, lay panchayat-spec roads, secure water, restore a shared heritage clubhouse, plant fruit and agri crops, subdivide into 25-cent plots, and sell them as agricultural land to metro and NRI buyers seeking a weekend retreat, a passive land asset, and a connection to something real.

The site does three things:
1. **Attract** — rank on search engines; pull Gulf/Bangalore/Coimbatore/US/UK buyers into the story
2. **Convert** — move visitors into the CRM through inquiry forms, site-visit bookings, and WhatsApp
3. **Trust** — answer every fear a buyer arrives with before it becomes a reason to walk away

This is not a transactional marketplace. No online payments or e-signing. It is a content-led, lead-generation platform with a backend CRM for the Owner and future Admins.

---

## 2. Target Users

| Segment | Profile | Primary Fear | What We Must Answer on Site |
|---|---|---|---|
| Gulf NRIs | Kerala-origin professionals in UAE, Qatar, Oman | No one to manage land in their absence; title disputes | "Who looks after it when I'm in Dubai?" |
| Bangalore IT professionals | 35–50, seeking weekend escape, investment diversification | Being cheated; unclear land use for construction | "Can I build a small farmhouse on it?" |
| Coimbatore / Palakkad locals | Business families, agri-investors | Overpaying; poor road access; encroachment | "What exactly does 'managed' mean day to day?" |
| US / UK diaspora | Retirement planners, homeland-connection seekers | FEMA eligibility; remote management; resale liquidity | "Can I even buy this? Who do I sell to later?" |
| Owner (Super Admin) | Business founder of Ghats Arcade | — | Manage all listings, projects, leads, content, exports |
| Admin(s) | Future agents / hires | — | Day-to-day listing and lead management |

---

## 3. Core Features (In Scope)

### 3.1 Public-Facing Website — Page Inventory & Psychological Conversion Layer

> **Psychological design principle applied throughout:**
> A visitor arriving at this site is not ready to buy. They are in one of three mental states:
> - **Dreamer** (curious, browsing, no urgency) — needs inspiration and emotional permission
> - **Researcher** (comparing options, cautious, wants proof) — needs trust signals and transparent information
> - **Decider** (has narrowed down, needs a push) — needs urgency, social proof, and a frictionless next step
>
> The home page serves all three simultaneously. The project detail page serves Researchers and Deciders. The contact and site-visit form is the Decider's threshold.
>
> **Contact information should never be asked cold.** The visitor must first receive value (emotion, information, or social proof) before being asked to give their name and phone number. Every lead capture placement below is deliberately sequenced to follow a value-delivery moment.

---

#### Home Page
The home page is the brand's full story compressed into one scroll. Every block either builds trust, deepens desire, or removes a barrier. Sequence is the product.

---

**Block 1 — Hero (full-bleed video or landscape photography)**

*Psychological role: First impression, emotional anchor, identity signal*

Real footage of Eruthempathy/Palakkad border terrain — green hills, laterite road, fruit trees, morning light. No stock images. The viewer must feel they are looking at a real place, not a brochure.

Headline: *"A Farmland for your Family"*
Sub-headline: *"Where the Western Ghats meet the Palakkad Gap. Clear titles. Managed by people who live here."*

CTA placement: **Two buttons** — "Schedule a Site Visit" (primary, warm colour) + "View Our Projects" (secondary, ghost button).

*Why two CTAs here:* The Decider clicks Schedule. The Dreamer/Researcher clicks Projects. Both are captured into the right funnel. Do not ask for contact details at this stage — the visitor has given nothing yet and trusts nothing yet.

---

**Block 2 — "It's your land. But it doesn't have to be your full-time job."**

*Psychological role: Reframe the objection ("I don't have time to manage land") before it forms*

Short poetic prose block. Not a list. A feeling. The copy should make the reader pause and feel seen.

Example copy direction:
*"We prepare the soil. We plant the crops. We water, nurture, and maintain.*
*You arrive when it matters — to pluck fruit from your own trees, to watch your children run between rows of green, to host slow lunches under open Kerala skies.*
*You live the farm life. We manage the farm work."*

CTA: "See How It Works" (links to "What is Managed Farmland?" page)

*No lead capture here.* The visitor is still building their mental model. Interrupting with a form destroys the mood.

---

**Block 3 — Buyer-Fear Reframe Grid**

*Psychological role: Preemptive objection handling — the most trust-building block on the page*

6-panel grid. Each panel: the fear a buyer arrives with (left column) vs. Ghats Arcade's answer (right column). Fears are written in the buyer's own language — not developer-speak.

1. Unclear or disputed land titles → Individual freehold titles, verified by us before we acquire
2. No one to manage land in my absence → Resident team on-site; monthly maintenance; structured management
3. Developers who sell and disappear → We live near this land. Our phone number doesn't change after you register.
4. Can I put a structure on it? → Some projects may include a shared clubhouse, and Ghats Arcade can support architecture/construction coordination for a small farmhouse or farm-use structure. Ghats Arcade does not take legal responsibility to convert agricultural land, make it residential, or secure approvals; permissions and compliance remain with the owner. We guide co-farmers to keep permanent concrete structures within 20% of their total holding, leaving at least 80% open for trees, soil, water, and farm life.
5. Plot sizes don't fit my budget → 10-cent to 50-cent plots; you choose what suits your family
6. Hidden charges → Transparent pricing: land price + maintenance fee + registration charges. That's it.

*Why this works psychologically:* Naming the fear yourself is more disarming than ignoring it. Buyers feel heard before they've said a word. This block alone can convert a skeptic to an inquirer.

*No lead capture here.* The work of this block is purely to lower the defensive wall.

---

**Block 4 — Animated Social Proof Counters**

*Psychological role: Herd instinct / social validation — "others have already done this"*

Acres developed | Plots sold | Co-farmer families | Years in the region

Admin-editable values. JS counter animation triggered on scroll-into-view.

*Why animation on scroll:* The counting motion creates a micro-moment of delight and attention. Static numbers are ignored. Animated numbers are read.

*No lead capture here.* Social proof must land before the ask.

---

**Block 5 — "Land That Comes With a Team"**

*Psychological role: Competence signal — removes the fear of "what if something goes wrong?"*

Icon grid: 7 disciplines Ghats Arcade brings to each project.
Agronomy | Civil/Infrastructure | Legal | Operations | Survey | Customer Success | Horticulture

One sharp sentence per discipline. No waffle. The reader should feel they are buying a system, not a plot.

*No lead capture here.* Still building the case.

---

**Block 6 — Holistic Living / Why Farmland? (6-pillar lifestyle section)**

*Psychological role: Aspiration activation — from investment logic to identity*

This block shifts the buyer from "this is a financial decision" to "this is who I want to be." Six lifestyle pillars: Nutrition (grow your own food). Consciousness (slow down, reconnect). Movement (the body follows the land's rhythm). Legacy (where your story continues). Balance (seasons slow you down). Presence (on the farm, every moment asks you to simply be here).

*Why this works:* NRI and metro buyers are not fundamentally buying land. They are buying an identity — the person who owns a farm, who gives their children something real, who stepped off the treadmill. This block gives them permission to want that.

*Still no lead capture.* The emotional peak is being built. The ask comes after the peak, not before.

---

**Block 7 — Featured Projects Grid**

*Psychological role: Specificity converts desire into intent*

2–3 project cards. Cover photo, project name, location tagline, price per cent (starting from), plots remaining, "View Project" CTA.

**"X plots remaining" urgency indicator** — live from admin. This is not manufactured scarcity; it is real inventory. Showing it honestly is both ethical and effective.

*Why this is the right moment for specificity:* After Blocks 1–6, the visitor is emotionally primed and has their defenses lowered. Showing real projects now converts general desire into specific interest. The "plots remaining" indicator nudges the Researcher toward becoming a Decider.

*Still no lead capture.* Not yet. The project cards link to project detail pages where the deeper capture happens.

---

**Block 8 — "How to Own Your Plot" — 4-Step Visual Journey**

*Psychological role: Process transparency removes fear of the unknown*

Many buyers stall not because they don't want the land, but because they don't know how to buy it. Making the process visible removes the paralysis.

Step 1: Behold the Land (schedule a visit; our team will be there with you)
Step 2: Choose Your Plot (size, position, plantation to suit your family)
Step 3: Register Your Land (freehold title, no hidden charges, we walk you through it)
Step 4: Enjoy for Generations (we manage it; you come when you want; it grows while you rest)

*Step 1 is the CTA.* The entire 4-step journey is framed around "Schedule a Visit" as the natural first move. The buyer is not being asked to commit — they are being invited to see.

**→ FIRST LEAD CAPTURE MOMENT on home page: inline "Schedule a Visit" CTA embedded inside or immediately below Step 1.** This is the earliest appropriate moment. By now the visitor has: felt the lifestyle (Blocks 1–2), had their fears addressed (Block 3), seen social proof (Blocks 4–5), felt aspirational identity (Block 6), seen real projects (Block 7), and understood the process (Block 8). The ask at this point feels like a natural next step, not a cold grab.

Form: Name, Phone, WhatsApp number (pre-ticked consent), Project interest dropdown. Keep it to 4 fields maximum. No email required at this stage — phone + WhatsApp is enough for follow-up and reduces friction significantly.

---

**Block 9 — "It's Managed For You, Not Without You" — Video Testimonials**

*Psychological role: Social proof via real human faces and voices — the most persuasive format*

YouTube-linked testimonial video thumbnails. Minimum 3 at launch. Real buyers, named, with their city and buyer type (Gulf NRI / Bangalore professional / etc.). The thumbnail should show the buyer on the farm, not a headshot against a white wall.

*Why video over text:* Text testimonials are assumed to be edited or fabricated. A person speaking on camera, with the farm in the background, is almost impossible to dismiss. This block converts the Researcher who has been reading skeptically into a believer.

**→ SECOND LEAD CAPTURE MOMENT: floating WhatsApp button becomes visible from this block onward** (if not already shown). The visitor who has just watched a real buyer talk about their experience is at peak persuasion. The WhatsApp button should be reachable without scrolling — one tap to start a conversation.

---

**Block 10 — Google Reviews Widget**

*Psychological role: Third-party validation — removes the "they're just saying this themselves" objection*

Embedded or replicated Google Reviews display: aggregate star rating + review count + 4–5 recent reviews shown inline. Clicking the count links to the Google Business listing.

*Why third-party reviews matter:* Testimonials on your own site are expected to be curated. Google Reviews are perceived as unfiltered. Even 15–20 genuine reviews with a 4.8 average carry more weight than 50 polished website testimonials.

---

**Block 11 — "Stories From Our Community" — Events/Media Strip**

*Psychological role: Evidence of a living, active community (not a ghost project)*

News coverage snippets, project launch event photos, farm visit events, community harvest activities. Instagram feed embed (static or live).

*Why this matters:* A farmland project where nothing seems to happen reads as abandoned. A project with events, community, and activity reads as alive and worth joining. This block is about community FOMO — the subtle fear of missing out on something real.

---

**Block 12 — Blog Preview Strip**

*Psychological role: Establishes authority and gives Researchers a reason to stay longer*

3 most recent articles from "The Farmlands Journal". Title, date, estimated read time, thumbnail. "Read All Articles" CTA.

*Lead capture note:* Blog articles are a secondary funnel. The lead magnet PDF (see Section 3.9) is triggered from within blog content — not from this strip.

---

**Block 13 — FAQ Section (inline, expandable)**

*Psychological role: Last-mile objection removal for Researchers who are almost convinced*

Minimum 10 questions directly answering the fears buyers type into Google. Placed late in the scroll because: (a) Dreamers won't need it, (b) Researchers will have arrived here by scrolling through all the trust-building above, and (c) answering tough questions this late, after trust is established, feels generous rather than defensive.

See Section 3.8 for required questions.

---

**Block 14 — Final CTA Strip + Contact**

*Psychological role: Conversion gate for Deciders who have scrolled the entire page*

Anyone who has reached this block has read (or scanned) everything above. They are either a Decider or a high-intent Researcher.

Primary CTA: "Schedule a Site Visit" (phone number prominently displayed + click-to-call)
Secondary CTA: WhatsApp link with pre-filled message ("I'm interested in visiting a Ghats Arcade project")

**→ THIRD LEAD CAPTURE MOMENT: full inquiry form.** This form can be more detailed than Block 8's form because the visitor is now high-intent. Fields: Name, Phone, WhatsApp, Email, Buyer type (dropdown), Project interest (dropdown), Message (optional). 6–7 fields is acceptable here.

Embedded Google Map of project location below the form.

---

**Home page psychological conversion summary:**

| Block | Psychological Job | Lead Capture? |
|---|---|---|
| 1 — Hero | First impression, emotional anchor | Two CTAs (no form) |
| 2 — What is Managed Farmland | Reframe time objection | No |
| 3 — Fear Reframe Grid | Preemptive objection handling | No |
| 4 — Counters | Social validation / herd instinct | No |
| 5 — Team Disciplines | Competence signal | No |
| 6 — Holistic Living | Aspiration / identity activation | No |
| 7 — Projects Grid | Specificity converts desire to intent | No (links to project page) |
| 8 — How to Own | Process transparency | **YES — first capture (4 fields, phone + WA only)** |
| 9 — Video Testimonials | Peak persuasion via real voices | **YES — WhatsApp float button appears** |
| 10 — Google Reviews | Third-party unfiltered validation | No |
| 11 — Community Strip | Living community evidence / FOMO | No |
| 12 — Blog Strip | Authority signal for Researchers | No |
| 13 — FAQ | Last-mile objection removal | No |
| 14 — Final CTA | Decider conversion gate | **YES — full form (6–7 fields)** |

---

#### Projects / Listings Page

*Psychological role: Navigation page — gets the visitor to the right project detail page as fast as possible*

- Filter bar: budget range, plot size (cents), project status, location — **as built** a labelled, card-style filter panel with a live result count, active-filter chips, a "Clear filters" link, and a friendlier empty state. `/listings` additionally exposes acreage min/max and a Kerala–Tamil Nadu border toggle; `/projects` exposes price-per-cent and plot-size (cents) ranges.
- Project cards: cover photo, project name, location tagline, starting price per cent, plots remaining, status badge (Ongoing / Sold Out / Coming Soon), and an explicit "View project →" link (listings cards carry a matching "View details →" link)
- "Sold Out" projects remain visible — proof that plots actually sell and demand is real
- **→ No lead capture on this page.** This is a navigation page; inserting a form here interrupts the journey. The conversion happens on the project detail page.

---

#### Project Detail Page

*The primary selling page. This is where Researchers become Deciders. Every section earns the right to the next ask.*

**Psychological architecture of the project detail page:**

1. Make them feel (hero + narrative) → 2. Make them see (specs + gallery) → 3. Make them trust (legal + team) → 4. Make them imagine (plantation, lifestyle, nearby attractions) → 5. Remove final barriers (FAQ, disclaimers, how to register) → 6. Ask them to act (sticky CTA + inquiry form)

---

- **Hero**: full-width project photography; project name + one-line concept
- **"About This Project"**: 2–3 paragraphs — the story of this land. Not specs. A narrative. Sensory details — what does it smell like, what does the morning look like, what grows here.
- **Theme / Concept**: the character of this project (e.g., "Kerala Heritage," "Food Forest," "Wellness Farm") — each project should have an identity, not just a name
- **Location**: distances from major cities (Coimbatore, Palakkad, Kochi, Bangalore), drive time, embedded map
- **"In and Around"**: nearby tourist spots with distances — places the buyer's family will visit; makes the land feel like the centre of a lifestyle, not a remote field
- **The Estate / What You Get**: specs panel — total acres, plot sizes, road spec, water source, clubhouse, plantation types, fencing. Concrete numbers only. No vague language.
- **Plot Availability Grid/Table**: plot number, size, price, status, position notes. Live from admin. **"X plots remaining" indicator prominently displayed.**

**→ FIRST CAPTURE ON PROJECT PAGE: mid-page inquiry form or "Reserve This Plot" button**, appearing after the Plot Availability Grid. At this point the visitor has: felt the narrative (hero + about), understood the location, and seen what's available. Inserting a lightweight contact prompt here ("Interested in a specific plot? We'll hold it for 48 hours while you decide — drop your number.") is highly effective. Form: Name + Phone + Which plot number (text field). 3 fields only.

- **Plantation & Horticulture**: what is planted/planned, who manages, buyer's rights over produce, seasonal harvest calendar
- **"What Managed Means" expandable block** (per-project): included scope, excluded scope, maintenance fee, escalation policy, association handover timeline
- **"Land That Comes With a Team"** (project-specific): the actual on-ground team for this project
- **Photo Gallery**: minimum 8 photos, tag-filtered
- **Video embed** (project walkthrough — strongly recommended; single most persuasive medium for remote/NRI buyers)
- **Buyer journey** (4-step, contextualised)
- **Testimonials** (project-specific if available)
- **Legal checklist section**: what due diligence was completed on this specific land (title history, encumbrance, boundary, survey, road access, classification). This is the section that converts the legally-aware NRI buyer who has read horror stories.
- **"How to Register" step-by-step**: KYC → booking → payment options → sale deed → sub-registrar → ownership. Removes fear of process.
- **Agricultural-land construction disclaimer** (hard requirement — see Section 3.5)
- **NRI/FEMA eligibility disclaimer** (hard requirement — see Section 3.5)

**→ SECOND CAPTURE ON PROJECT PAGE: full inquiry form at the bottom of the page**, after all trust signals have been delivered. This is the natural resting point for a visitor who has read everything. Fields: Name, Phone, WhatsApp, Email, Which plot/size interested in, Message (optional). Also a "Schedule a Site Visit for This Project" button that pre-fills the project name into the site-visit form.

**Sticky mobile CTA bar** (always visible on mobile scroll): "Call" + "WhatsApp" + "Schedule Visit" — three taps, zero friction. Critical for mobile visitors (most Gulf NRI traffic arrives on mobile).

---

#### Education Pages (psychological role: trust-building deep funnel)

These pages are not primary conversion pages. They serve the Researcher who is doing due diligence before committing. Visitors who arrive here have high intent. Each page should end with a contextualised CTA — not a generic "contact us" but something specific to the page's content.

**"What is Managed Farmland?" Page**
- Full explanation of the model, what the team does, what the owner experiences
- Honest section: who managed farmland is NOT suitable for (credibility signal)
- End CTA: "Still have questions? Our team can answer them on a 10-minute call." → Schedule a call form (Name, Phone, preferred call slot, timezone)

**"Why Invest in Farmland?" Page**
- Land appreciation argument, tax benefits, diversification, legacy
- 14 investor profiles each with resonance copy
- End CTA: "Download our free guide — 7 things to verify before buying agricultural land in Kerala" → **lead magnet PDF gate** (Name + Phone + Email). This page's visitor is financially motivated and will exchange contact details for specific financial information.

**"Who Should Buy?" Page**
- 6 distinct buyer profiles with resonance copy
- Each profile ends with "Does this sound like you?" micro-CTA linking to the site-visit scheduling form

**Legal Checklist Page**
- Full legal due diligence disclosure and registration process
- End CTA: "Want to review the documents for a specific project before visiting? Ask us." → WhatsApp deep-link with pre-filled message: "I'd like to review the legal documents for [Project Name] before my visit."

**"What Managed Means" Page**
- Exact service scope definition
- End CTA: "Schedule a site visit to see the team in action." → site-visit form

**"Who Should Buy?" / "Why Invest?" / "What is Managed Farmland?" pages all share one psychological trait:** they are consumed by buyers who are actively convincing themselves. The CTA on each page should feel like the next logical step in that self-convincing journey, not an external push.

---

#### Blog / "The Farmlands Journal"

*Psychological role: Long-tail SEO + authority building + lead magnet funnel*

- Admin-publishable; SEO-first
- Category tags: Legal Guides / Investment / Lifestyle / Plantation & Farming / Location Spotlight / NRI Corner / Community Stories

**Lead magnet trigger on blog pages**: inline box mid-article and at article end offering the PDF guide ("7 Things to Verify Before Buying Agricultural Land in Kerala") gated behind Name + Phone + Email. Blog visitors are already in research mode — highest intent for PDF download relative to page type.

---

#### "Farmland — Real or Hype?" (Myth-Busting Hub)

A dedicated content hub that proactively addresses myths and objections about managed farmland investment.

Articles (CMS-managed):
- "5 myths about buying farmland in Kerala — debunked"
- "Is managed farmland a real investment or just an expensive hobby?"
- "What 'clear title' actually means — and how to verify it yourself"
- "Why 'agricultural land' doesn't mean you can't use it"
- "The managed farmland fee structure explained — what you're actually paying for"

---

#### "Farming Guides / Knowledge Base"

Practical how-to content for buyers who want to understand their land.
- Seasonal crop calendars for Palakkad agroclimatic zone
- How to read a land survey sketch
- Understanding your encumbrance certificate
- What to check when visiting a managed farmland site
- How Kerala panchayat building permissions work for individual landowners

---

#### Horticulture & Plantation Page

- Crops/trees suited to Eruthempathy/Palakkad zone: coconut, banana, mango, jackfruit, pepper, arecanut, timber species
- Seasonal harvest calendar
- Buyer options: common-area maintenance only vs. plot-level horticulture management (paid add-on)
- End CTA: "Come see the plantation in person — visit a Ghats Arcade project this weekend." → site-visit form

---

#### "In and Around Eruthempathy" Page

- Nearby destinations: Silent Valley National Park, Nelliyampathy Hills, Palakkad Fort, Malampuzha Dam, Coimbatore city, Attappady, Dhoni Waterfalls
- Drive time and km from site
- Seasonal highlights
- End CTA: "Visit the land and explore the region — schedule a site visit."

---

#### Events Page

- Project launch events, farm visit days, harvest festivals, community gatherings
- Each event: date, title, location, photo gallery, writeup
- Upcoming events prominently highlighted with RSVP/register interest form (Name + Phone)
- *Psychological role: events are invitations, not advertisements. An upcoming event gives undecided buyers a reason to commit to a date.*

---

#### Gallery Page

- Photo grid with tag filtering: land / roads / water / clubhouse / plantation / seasonal / community events / aerial
- Video section (YouTube embeds)
- End CTA: "These photos don't do it justice — come see it yourself." → site-visit form

---

#### About Us Page

- Company origin story: why Eruthempathy, why this model
- **Primary contact — Arun T.** (`mailarunthangavel@gmail.com`, `9901955667` / WhatsApp `919901955667`), centralised in `src/lib/site-contact.ts` and linked from the "Who we are" section
- **"Engineered, not just sold"** section: founder's CAE/mechanical engineering background; structural assessment of heritage clubhouse, precision road layout, water system design
- Team section
- Values: transparency with buyers = transparency with government. No hidden charges. No hidden problems.
- Local community impact: Ghats Arcade employs local labour; supports local farmers
- Admin-editable trust counters: years in region, acres developed, families served
- End CTA: "Meet the team in person — schedule a visit." → site-visit form

---

#### Resale / Exit Page

- Explicit commitment to facilitate resale
- How resale works step-by-step
- Why land in this region appreciates
- NRI liquidity reassurance

---

#### Contact Page

- **Owner contact card** — primary contact **Arun T.** (`mailarunthangavel@gmail.com`, `9901955667` / WhatsApp `919901955667`) via `OwnerContactCard`, backed by `src/lib/site-contact.ts`
- Phone, WhatsApp, email, office hours
- Primary CTA: "Schedule a Site Visit" (not generic "Contact Us")
- Response time commitment: "We respond within 4 working hours"
- Embedded map (office location from `NEXT_PUBLIC_OFFICE_LAT`/`_LNG` + optional `_ADDRESS`)
- All lead forms share the same post-submit acknowledgement: *"We'll contact you on WhatsApp within 24 hours"* (`LeadCaptureSuccess`)

---

#### Saved Listings & Comparison *(no login)*

- **Save** button on listing cards and listing detail — bookmarks slug + snapshot metadata in `localStorage` (`src/lib/saved-listings.ts`)
- **`/saved`** — revisit bookmarked listings; link to compare selected slugs
- **`/compare?ids=slug-a,slug-b,slug-c`** — side-by-side table (location, size, price, land type); partial-state message when fewer than two listings resolve

---

### 3.2 Site-Visit Conversion Psychology — Summary Principles

The goal of the website is not to sell land. It is to get the visitor to agree to a site visit. The site visit sells the land. Everything on the site is a stepping stone to that one commitment.

**The 5 psychological gates a visitor must pass before agreeing to a site visit:**

1. **Emotional resonance** — "This land feels like something I want" (Hero, Holistic Living, About narrative)
2. **Trust** — "This company is legitimate" (Fear reframe, Legal checklist, Team, Google Reviews, Disclaimers)
3. **Social proof** — "Others have done this and are happy" (Video testimonials, Counter, Community strip)
4. **Process clarity** — "I know what happens next" (How to Own 4-step, Registration walkthrough)
5. **Permission** — "It's okay to just visit, I'm not committing to buy" (Step 1 of the journey is always "see it first"; site visit is framed as risk-free)

**The ask must always be framed as low-commitment:** "Schedule a visit" not "Buy now." "We'll walk you through it" not "Sign here." "Come see for yourself" not "Invest today."

**Urgency must be real, not manufactured:** "8 plots remaining in Project 1" is legitimate and effective. "Offer expires in 24 hours" is manipulative and destroys trust with the exact buyer profile we want (educated, cautious NRI/professional).

**Mobile-first capture:** Most Gulf and diaspora traffic arrives on mobile. Every form must be 3–4 fields maximum on mobile. WhatsApp is always the lowest-friction capture channel for this audience — a tap to open a conversation is easier than filling a form.

---

### 3.3 Admin / CRM Backend

**Authentication**: email/password via Better Auth

**Roles**:
- **Owner** (one only, always): full CRUD all entities, add/delete admins, export all data, manage events, manage lead magnet assets
- **Admin**: CRUD listings, projects, blog posts, events, horticulture logs; view/manage leads + follow-up notes; cannot add/delete admins, cannot export

**Project management**: CRUD for Projects; status: `draft` | `published` | `sold_out` | `coming_soon`

**Plot management**: CRUD for Plots; per-plot status: `available` | `reserved` | `sold`; live units-remaining count displayed publicly

**Listings management**: CRUD standalone listings

**Lead / CRM management**:
- Filter by: status, lead type, source, buyer type, date range
- Lead types: `inquiry` | `site_visit_request` | `callback` | `lead_magnet_download`
- Sales stages include New, Contacted, Site Visit Requested, Site Visit Scheduled, Negotiating, Converted and Lost. Preserve the allowed transitions in `src/lib/lead-status.ts`. A requested visit needs explicit confirmation before it counts as scheduled.
- **Colour-coded status badges** (`LeadStatusBadge`) in the lead manager and dashboard
- **Dashboard summary cards**: Published Listings / New Leads / Leads in Negotiation / Blog Posts Live
- **Repeat inquiries** currently merge by phone into a length-limited message. Replace this with the contact, opportunity and inquiry records in Section 8. Preserve the original source, date and full submitted message for each distinct inquiry within the retention period.
- Follow-up notes with contact method: WhatsApp / call / email / in-person / site-visit
- One-click WhatsApp from lead record (pre-filled with lead name + project/listing/source context) — shipped in the admin CRM lead row
- Source attribution: which project / listing / page / blog / form generated the lead
- **"Co-farmer" designation**: once a lead converts, flag as Co-farmer in CRM; enables future community communications
- **Inquiry confirmation email** (optional): when `RESEND_API_KEY` is set, `POST /api/leads` sends a single acknowledgement via Resend; fails soft when unconfigured

#### Business-critical CRM upgrade

**CRM-01 — Capture every inquiry.** Route every form in Section 3.8 through the same capture service. Staff can also enter a phone call, walk-in, referral or actual WhatsApp conversation. A WhatsApp click alone does not establish contact. Record source, campaign, project, listing, plot interest, preferred language, preferred contact time and channel permissions when available. Keep public forms short. Missing or retired inventory links must leave an actionable inquiry.

**CRM-02 — Keep the customer's history.** Search by name, international phone, email or reference. Show inquiries, calls, notes, assignments, stage changes, visits and outcomes in time order. Normalize numbers with country context. Flag ambiguous matches, conflicting identities and shared family numbers for review. Only the Owner can merge contacts, with a preview, recorded reason and reversible link history. Never discard an inquiry or overwrite verified contact details during capture.

**CRM-03 — Make every follow-up visible.** Default new work to the Owner. Show unassigned, unanswered, due today, overdue and upcoming visits first, with filters for staff, project, source, stage and date. Each open opportunity needs an accountable active staff member and a dated next action. On reassignment or deactivation, transfer outstanding work and preserve authorship. Staff can complete or reschedule tasks with an outcome or reason.

Start a separate 24-hour response clock for each genuine inquiry covered by the public promise. Flag unanswered inquiries at 20 hours and escalate overdue work to the Owner at 24 hours. Record which inquiries a human response addressed. Automated receipts, opening WhatsApp and internal notes do not satisfy the promise. Respect contact preferences and opt-outs. Store instants in UTC, display India time and the buyer's selected time zone, and retain original callback preferences.

**CRM-04 — Track the sale.** Record visit requests, confirmations, reschedules, attendance, cancellations and no-shows separately from pipeline stage. A public hold request creates a task and does not reserve inventory. Closing requires a loss reason or a conversion date and associated project/listing, with plot where applicable. Close obsolete tasks and preserve history. New interest after closure starts a linked opportunity. Keep separate opportunities for different projects.

**CRM-05 — Give the Owner a weekly review.** Show unique contacts, inquiry volume, unanswered inquiries, overdue tasks, completed visits, lost reasons and conversions by source, project and assignee. Calculate conversion by opportunity creation cohort and first-response compliance by inquiries whose deadlines have passed. Show the date range, denominator and reporting time zone. Drill through to the underlying records and reconcile filtered totals with Owner-only exports.

**Events management**: CRUD for Events — title, date, project association, description, photos, status (`upcoming` | `past`)

**Horticulture Log**: CRUD per-project and per-plot activity logs

**Gallery / Media management**: upload photos tagged by type; set cover image per project. All media upload is **UI-only** — a non-technical Owner/Admin uploads via drag-and-drop/file-picker in the admin (`MediaUploader`/`GalleryUploader`), never touching the filesystem or Git. Uploads are optimised server-side (`sharp` → WebP for images; PDFs/videos validated against an allowlist + size caps) and filed into named **category folders** under `UPLOAD_DIR` (`projects/`, `listings/`, `blog/`, `events/`, `testimonials/`, `lead-magnets/`, `misc/`) so the media library stays browsable and easy to back up. Storage backend is swappable (local disk / Docker volume now → object storage later) by changing only `src/lib/uploads.ts`. A dedicated **Media Library** page (`/admin/media`) lists every stored asset across categories so admins can reuse a URL or delete what's stale, and upload new assets inline.

**Blog / CMS management**: rich text + image upload; publish/draft/unpublish; SEO fields per post; category tags

**Data export (Owner-only)**: CSV export of leads, listings, projects; filterable by date and status

**Lead magnet management**: upload/replace downloadable PDF; view download count; toggle active/inactive

**Google Reviews integration** (Phase 2): at launch use manually curated testimonials; Phase 2 pulls from Google Business Profile API

---

### 3.4 Disclaimers (two distinct, independently required)

| Disclaimer | Where | Content |
|---|---|---|
| NRI/FEMA eligibility disclaimer | Footer (persistent), every listing/project detail page, every inquiry form | FEMA caveat: NRIs and OCIs may purchase agricultural land subject to applicable RBI/FEMA regulations; foreign citizens (non-OCI) may not; buyers are responsible for confirming their own eligibility |
| Agricultural-land construction disclaimer | Every listing detail page, every Project detail page | *"All plots are sold as agricultural land (purayidam/dryland classification unless otherwise stated). Ghats Arcade does not undertake any legal obligation to convert agricultural land to residential use or secure construction approvals. If a registered owner wants a small farmhouse or farm-use structure, we may support architecture, construction coordination, and guidance, but permissions, conversion, compliance, and legal responsibility remain with the owner and their chosen professionals. To protect the farmland character of the project, we help keep permanent concrete structures within 20% of each owner's total land holding, leaving at least 80% open for trees, soil, water, and farm life."* |

Both are hard requirements, independently rendered as separate components. Folding one into the other is a defect.

---

### 3.5 Trust Pillars ("What Makes Us Different" — 5 panels, home page + about page)

| # | Pillar | Copy |
|---|---|---|
| 01 | **Ghats Arcade Trust** | Freehold plots. Individual titles verified by us before you see them. Boundary stones set before you register. What you see on site is exactly what goes into your sale deed. |
| 02 | **Ghats Arcade Expertise** | Built by a mechanical engineer who assessed every structure on this land before acquiring it. Roads laid to panchayat-takeover spec. Water systems engineered, not improvised. |
| 03 | **Ghats Arcade Choice** | Plot sizes from 10 cents to 50 cents. Plantation choices: coconut, banana, mango, mixed agri. You choose what your land grows and what your family returns to. |
| 04 | **Ghats Arcade Care** | We don't sell and disappear. Resident team on-site. Monthly maintenance. Heritage clubhouse managed by us until your Buyers' Association is ready to take over. |
| 05 | **Ghats Arcade Location** | The Palakkad Gap — Kerala's natural gateway. 80 km from Coimbatore. 2 hours from Kochi. Cool breezes from Nelliyampathy. Land that earns its keep and feeds your soul. |

---

### 3.6 Blog / "The Farmlands Journal" — Mandatory Seed Articles

**Legal / Buyer Education**
1. *"Agricultural land vs converted land in Kerala — what every buyer needs to know"*
2. *"Can I build on agricultural land in Kerala? What the rules actually say"*
3. *"What 'clear title' actually means — and how to verify it yourself"*
4. *"NRI land investment in Kerala — FEMA rules, eligibility, and what to verify before you buy"*
5. *"Can an NRI give a General Power of Attorney for registration in India? Legal process and documents"*

**Investment / Financial**
6. *"Agricultural land tax benefits in India — what investors need to know"*
7. *"Net returns in managed farmland: understanding fees, maintenance costs, and what you actually earn"*
8. *"How to read IRR claims in managed farmland brochures — a buyer's guide"*

**Lifestyle / Location**
9. *"What does 'managed farmland' actually mean? Our service definition"*
10. *"Why the Palakkad Gap? Location, connectivity, and why we built here"*
11. *"Silent Valley, Nelliyampathy, and Palakkad Fort — what's around your new farmland"*

**Practical Guides**
12. *"How to read a farm plot maintenance contract — scope, SLAs, and hidden exclusions"*
13. *"What to check when visiting a managed farmland site for the first time"*
14. *"7 things to verify before buying agricultural land in Kerala"* *(also the lead magnet PDF)*

---

### 3.7 FAQ Section (minimum 12 questions, inline on home page + standalone /faq page)

1. What exactly does "managed farmland" mean?
2. Who legally owns the land — me or Ghats Arcade?
3. Can I build a house or farmhouse on my plot?
4. Who is managed farmland NOT suitable for?
5. Can I sell the land in the future? Will Ghats Arcade help?
6. How does Ghats Arcade ensure clear titles and approvals?
7. What is the source of water for the farm?
8. Is farm management mandatory or can I self-manage later?
9. Can I visit my farm anytime?
10. Who can buy farmland? Are there restrictions for NRIs?
11. What happens to maintenance if I don't use the land for years?
12. What is the registration process step-by-step?

---

### 3.8 Lead Capture Surfaces (consolidated)

| Surface | Form fields | Trigger moment |
|---|---|---|
| Home page Block 8 (How to Own — Step 1) | Name, Phone, WhatsApp, Project interest | After 7 blocks of trust-building; framed as "first step" not "sign up" |
| Home page Block 14 (Final CTA) | Name, Phone, WhatsApp, Email, Buyer type, Project, Message | After full page scroll; for high-intent Deciders |
| Project detail page — mid-page | Name, Phone, Plot interest | After plot grid; 3 fields only; framed as "hold a plot for 48h" |
| Project detail page — bottom | Name, Phone, WhatsApp, Email, Plot/size, Message | After all trust signals |
| "Schedule a Site Visit" form (standalone) | Name, Phone, WhatsApp, Preferred date, Project | Available from home CTA, project pages, contact page, floating mobile button |
| "Why Invest?" page — end | Name, Phone, Email | Gated PDF download ("7 Things to Verify") |
| Blog article — inline + end | Name, Phone, Email | Gated PDF download |
| Education pages — end | Name, Phone | Callback / WhatsApp deep-link |
| "Schedule a call" form | Name, Phone, Preferred call slot, Timezone | Replaces passive callback copy where the visitor is not ready for a site visit but is ready to commit to a conversation |
| Events page | Name, Phone | RSVP / register interest for upcoming events |
| General callback form | Name, Phone | Everywhere as fallback |

**WhatsApp floating button**: visible from Block 9 (Video Testimonials) onward on home page; always visible on project detail and education pages. Pre-filled message varies by page context.

---

### 3.9 Explicitly Out of Scope (Phase 1)
- Online payments, deposits, escrow
- Legal document generation or e-signing
- Automated WhatsApp Business API chatbots
- ~~Multi-language i18n~~ — **now in scope**: English (default) + Tamil & Malayalam UI toggle shipped (see Feature Status). Hindi/Arabic and full content translation remain Phase 2.
- Mobile native apps (the site is fully web-responsive — mobile/tablet/laptop)
- ~~Buyer-side accounts/logins~~ — no buyer login; **saved listings via localStorage** (no account) is shipped (`/saved`, `/compare`)
- ~~Automated email drip sequences~~ — single inquiry confirmation email via Resend is shipped when configured; multi-step drip nurture remains Phase 2
- Multi-tenant/multi-business support
- Buyers' Association formation as tracked admin workflow
- Google Business Profile API integration
- Farm progress reports / owner portal

---

## 4. Expected Scale

- **Launch:** Solo operator (Owner). 1–2 Projects (5–20 plots each). No Admins initially.
- **Traffic:** Low-to-moderate pre-SEO; scaling as content matures and paid digital activates.
- **Data volume:** Low hundreds of leads in Phase 1.

---

## 5. Constraints

- **Budget:** Free/open-source tooling preferred. No paid/proprietary dependency without explicit flagged approval.
- **Legal:** Both disclaimers (Section 3.4) are hard requirements.
- **Domain / branding:** TBD — "Ghats Arcade" is placeholder until real assets confirmed.
- **Deployment:** Self-hostable Docker (VPS or Coolify). Vercel Hobby excluded (commercial use prohibited).
- **Timeline:** No hard deadline.
- **Team:** Solo developer/operator (vibe-coding mode) at launch.

---

## 6. Development Methodology

### Current mode: Vibe Coding (AI-assisted rapid iteration)

Development is currently in **vibe-coding mode** — AI-assisted, move-fast, ship-first. The priority is working software and visible progress, not test coverage.

**In this mode:**
- Write code directly. No test-first discipline required.
- Iterate on UI and UX through live feedback, not spec-driven cycles.
- Security-critical paths (auth, role checks) should still be manually verified before any real data is stored, and Section 7.3 release checks are required.
- Aim for a working demo as fast as possible.

### Optional: Switch to TDD when handing off to professional developers

When the project moves from solo vibe-coding to a formal development team, enable TDD mode. The full TDD methodology is documented below and can be activated by replacing this section with it.

**TDD summary (activate when needed):**
- Strict Red → Green → Refactor cycle
- No production code without a failing test first
- requirements.md is the source of truth for tests
- Security-critical logic (roles, single-Owner invariant, fail-closed default) requires 100% branch coverage in pure extractable modules (e.g., `lib/roles.ts`)
- Test layers: Unit (Vitest) → Component (React Testing Library) → Integration (API + DB) → Regression (on demand) → E2E (Playwright)
- Definition of Done: full derived test suite passing (executed, not just written)

**To activate TDD mode:** Replace Section 6 content with the full TDD methodology from requirements.md v2 Section 6.

---

## 7. Technology decisions and release criteria

### 7.1 Launch profile

One operator manages 1–2 projects and hundreds of leads. Run one Next.js 16 App Router instance on Node 24 LTS, with React, TypeScript, Tailwind, server components and route handlers. Keep the CMS and CRM together. Preserve the short mobile forms, WhatsApp links, visitor bookmarks without accounts and both required disclaimers. Keep Zod validation on the server. Use the v3 compatibility import until partial-update defaults have parity tests. Use pnpm 9.15.9 with a frozen lockfile. Prefer MIT, Apache-2.0, BSD or ISC and avoid AGPL and SSPL. Review licenses before adoption and obtain approval for paid or proprietary dependencies.

| Area | Launch decision | When to revisit |
|---|---|---|
| Database | The release candidate uses PostgreSQL with Prisma for the business CRM, with the same database engine in integration tests and staging. | Prioritize recoverability and concurrent updates even at low volume. Retain the self-hosting option. A managed service requires cost approval and the same recovery evidence. See Section 7.5. |
| Hosting | Docker Compose on a VPS or Coolify. Route public traffic through HTTPS to the Caddy gateway. Configure the public site URL at build time and the matching auth origin at runtime. | Evaluate Next standalone output after verifying Prisma migration, seed and native sharp dependencies in the final image. |
| Media | Keep the admin uploader, WebP resizing and metadata removal via sharp. Keep PDF/video size and format limits. Serve the public volume read-only through Caddy. Share write, list, delete and URL generation through MediaStorage. | Consider S3-compatible storage when disk, transfer or multi-host requirements justify it. Migrate existing files and verify URLs before cutover. |
| Content | Keep the in-app editor and server HTML sanitization for projects and events. Blog text is currently plain. Use Leaflet with attributed OpenStreetMap tiles and keep address text usable without maps. | Review tile capacity before campaigns and add rich blog editing when needed. |
| SEO | Use native sitemap and robots routes, metadata and JSON-LD. Include published pages only. | Test publication and withdrawal against the live sitemap. |

### 7.2 Authentication and data handling

Keep Better Auth email/password and database sessions. Disable self-registration. Bootstrap one Owner using a one-time seed. Only Owner may create or delete Admins and export data. Keep role policy in Section 9 and enforce it on the server. Reject inactive and unknown staff in session guards. Configure 12-hour rolling sessions with refresh eligible after one hour. Verify logout revocation, expiry, blocked accounts and Owner-only actions. Store hashes on credential Accounts. Migration 0002 aligns credential account IDs with user IDs and normalizes email. Check for lowercase collisions before deployment. Keep secrets out of public variables, source and logs.

Before onboarding additional staff, provide an operator-controlled recovery procedure that verifies identity, replaces the password hash and revokes prior sessions. Record the action without credentials. Re-running the seed must leave existing credentials intact.

### 7.3 Release and recovery

These acceptance criteria apply even when test-first development is optional. Require lint, type checking, integration tests on the deployment database with migrations applied, and a production image build. Smoke-test login, role restrictions, logout, public inquiry through CRM, both disclaimers, publishing, uploads and retrieval after restart. Use Playwright for repeatable browser checks. Confirm a successful lead survives an email provider outage.

Until cutover, retain independent offline SQLite and media snapshots. The current `scripts/backup.sh` handles PostgreSQL and media, including before migration. Encrypt copies off-host and test restores. Nightly snapshots alone can lose a day of leads. The PostgreSQL release must meet Section 7.5. Back up public media nightly and verify restored links separately.

### 7.4 Mobile and language acceptance

Measure the home, project, listing and blog pages on mobile before changing caching. Target p75 LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. If data fetching limits performance, cache only public published data, invalidate on edits and unpublishing, and verify freshness. Keep staff, CRM and session responses private. Avoid sharing cookie-dependent HTML across languages.

Retain English with Tamil and Malayalam UI choices and English fallback. For fully translated pages, preserve existing English links, publish /ta/ and /ml/ equivalents with self-canonicals, reciprocal hreflang, translated metadata and sitemap entries. Evaluate next-intl at that stage. Do not index fallback-only copies.

### 7.5 CRM database and continuity

The following are proposed acceptance targets for the upgrade. These targets still require staging and production evidence.

| Business outcome | Required behavior and verification |
|---|---|
| Acknowledged inquiries survive retries | Generate a submission ID per intentional submission and reuse it on retry. Enforce uniqueness in PostgreSQL. Commit the inquiry, opportunity link, task, history and pending notification in one transaction before confirming success. Concurrent retries return the same receipt. A different submission from the same number creates another inquiry. |
| Work continues during outages | Retry notifications from a durable queue with deduplication, bounded retries and visible failures. If saving fails, retain the form in memory, show retry and direct phone/WhatsApp options, and never claim success. Provide an offline intake template with unique references, restricted access and a reconciliation checklist after recovery. |
| Updates stay consistent | Enforce foreign keys, valid stages, required relationships and unique request keys. Use row versions to detect conflicting edits. Test two agents editing the same sale and simultaneous submissions for the same contact. Preserve the winning update and let staff review conflicts. |
| Staff can find work quickly | Index normalized phone and email, open tasks by assignee and due time, opportunities by stage and project, and inquiry history by contact and time. Paginate lists and load timelines on demand. Proposed test budget is p95 under one second for search and work queues with 10,000 contacts, 100,000 activities and five concurrent staff on staging. |
| Customer data remains accountable | Use separate application, migration and backup privileges. Encrypt remote connections, disks and backups. Record actor, UTC time, affected IDs, action and reason for changes, merges, reassignment, deletion and exports. Restrict audit access to the Owner. Exclude secrets and message bodies from operational logs. Define retention, deletion, opt-out and post-restore suppression procedures before importing live data. |

**Recovery objectives.** Target at most 15 minutes of lost CRM writes after a disaster (RPO) and restored intake and staff access within two hours of disruption (RTO). Target 99.9% monthly availability for saved inquiries and staff access. Report downtime, missed deadlines and recovery evidence monthly.

- Keep encrypted off-host base backups and continuously archive PostgreSQL write-ahead logs for a rolling 30-day point-in-time recovery window. Preserve the base backup needed at the start of the window. Verify archive freshness during low traffic. Keep recovery credentials separately accessible. See [PostgreSQL recovery guidance](https://www.postgresql.org/docs/current/continuous-archiving.html).
- Alert the Owner and named backup operator on failed captures, unavailable database, stalled reminders, low disk space, failed backups or archive lag over five minutes. Include the affected service, time and recovery instructions without customer details.
- Before launch, quarterly and before major schema changes, restore into an isolated environment with outbound messages disabled. Simulate host loss and accidental deletion. Record the last recovered inquiry, elapsed time, counts, links, permissions, login and a new test capture. Reconcile later writes and offline intake before opening traffic. Prevent duplicate reminders and reapply opt-outs. A failed drill requires remediation and a repeat drill.

**Migration and rollback.** Rehearse on a protected copy. Establish a PostgreSQL-specific migration history and update Prisma, Better Auth, CI, Compose and the recovery runbook together. Preserve IDs, password hashes, roles, notes, sources and timestamps. Reconcile counts and relationships for every table, including non-CRM data. Preserve remaining legacy message text verbatim and flag incomplete history. Never invent missing events. Test sign-in, exports and a complete inquiry-to-conversion workflow.

At cutover pause writes, capture a final verified snapshot, transfer the remaining changes and reconcile before enabling PostgreSQL writes. Keep SQLite read-only. On a failed check before reopening, resume the original system. After reopening, reconcile all newly accepted writes before any rollback. Assign one operator to authorize cutover and record the result.

## 8. Data Model

### User
- id, name, email, role (`OWNER` | `ADMIN`), created_at, is_active

### Project *(parent land parcel → many Plots)*
- id, title, slug, tagline
- theme (text, optional — e.g. "Kerala Heritage," "Food Forest," "Wellness Farm")
- description (rich text)
- location_district, location_nearest_town, kerala_tn_border (boolean)
- latitude, longitude (decimal degrees, optional — drive the embedded OpenStreetMap/Leaflet map)
- location_distances (JSON: [{city, km, drive_minutes}])
- total_area_acres
- land_revenue_classification (`nilam` | `purayidam` | `converted`) — required
- road_status (`planned` | `in_progress` | `complete`), road_spec (text)
- clubhouse_description, water_source_description, plantation_description (text)
- maintenance_fee_per_cent_per_month (decimal, INR)
- maintenance_fee_included_scope, maintenance_fee_excluded_scope (text)
- maintenance_fee_escalation_policy (text)
- common_asset_handover_status (`owner_held` | `association_pending` | `transferred_to_association` | `transferred_to_panchayat`)
- association_formation_trigger (text)
- road_handover_to_panchayat_status (`not_initiated` | `in_progress` | `complete`)
- nearby_attractions (JSON: [{name, distance_km, drive_minutes, description, seasonal_note}])
- legal_checklist_summary (text)
- status (`draft` | `published` | `sold_out` | `coming_soon`)
- cover_photo_url, photos[] (tagged: land/road/water/clubhouse/plantation/landscape/aerial/seasonal/community)
- video_embed_url (optional)
- created_by (User FK), created_at, updated_at

### Plot *(sub-unit of a Project)*
- id, project_id (FK), plot_number (string), size_cents (decimal)
- price_per_cent (decimal, INR), total_price (decimal, INR)
- position_notes (text)
- status (`available` | `reserved` | `sold`)
- created_at, updated_at

### Listing *(standalone — not part of a Project)*
- id, title, slug, description
- location_district, location_nearest_town, kerala_tn_border (boolean)
- land_type (`agricultural` | `converted_non_agricultural`)
- land_revenue_classification (`nilam` | `purayidam` | `converted`)
- size_acres, price
- status (`draft` | `published` | `under_offer` | `sold`)
- photos[], created_by (User FK), created_at, updated_at

### Lead (existing SQLite model)
- id, name, email, phone (with country code)
- buyer_type (`resident_indian` | `nri` | `oci` | `foreign_citizen`)
- lead_type (`inquiry` | `site_visit_request` | `callback` | `lead_magnet_download`)
- source_project (nullable FK), source_listing (nullable FK), source_blog_post (nullable FK)
- source_page (string)
- message (text, optional)
- status (`new` | `contacted` | `site_visit_requested` | `site_visit_scheduled` | `negotiating` | `converted` | `lost`)
- preferred_call_slot (`morning` | `afternoon` | `evening`, for "Schedule a call")
- preferred_timezone (optional IANA-ish label such as `Asia/Kolkata`, `Asia/Dubai`, `Europe/London`)
- is_cofarmer (boolean, default false)
- follow_up_notes[] (see FollowUpNote)
- created_at, updated_at

### Target CRM records

| Record | Required relationships and meaning |
|---|---|
| Contact | Stable person ID, name, original and normalized contact methods, contact preferences and suppression history. A phone number is a matching hint. |
| Opportunity | Contact, project/listing interest, optional plot, assignee, stage, next action, version, closure details and previous opportunity link. Preserve legacy Lead IDs for reconciliation. |
| Inquiry | Unique submission ID, opportunity, received time, original source and message, campaign and callback preferences. Preserve original context when source content changes. |
| Activity | Opportunity, optional inquiry, actor, channel, event time, direction and outcome. Preserve FollowUpNote authorship and timestamp. Link replies to the inquiries addressed. |
| Task and visit | Opportunity, assignee, due or scheduled instant, buyer time zone, status, outcome, completion and rescheduling history. |
| Notification and audit | Persist pending deliveries with unique event keys and retry state. Maintain a separate restricted history of changes with stable actor references. |

### Event
- id, title, slug, description (rich text), event_date (date)
- project_id (nullable FK), theme (text)
- photos[], status (`upcoming` | `past`)
- created_by (User FK), created_at, updated_at

### HorticultureLog
- id, project_id (FK), plot_id (nullable FK)
- activity_type (`plantation` | `maintenance` | `harvest` | `irrigation` | `pest_control`)
- description (text), activity_date (date)
- logged_by (User FK), created_at

### BlogPost
- id, title, slug, body (plain text, line breaks preserved on render), cover_image_url
- category (`legal_guides` | `investment` | `lifestyle` | `plantation_farming` | `location_spotlight` | `nri_corner` | `community_stories` | `myth_busting` | `farming_guides`)
- meta_title, meta_description, og_image_url
- estimated_read_minutes (integer)
- status (`draft` | `published`)
- author (User FK), published_at, created_at, updated_at

### Testimonial
- id, buyer_name, buyer_city, buyer_type (`resident_indian` | `nri` | `oci`)
- project_id (nullable FK), quote_text (text)
- video_url (optional), display_order (integer), is_active (boolean)
- created_by (User FK), created_at, updated_at

### LeadMagnetAsset
- id, title, file_url, download_count (integer), is_active (boolean)
- created_by (User FK), created_at, updated_at

### FollowUpNote *(sub-entity of Lead)*
- id, lead_id (FK), author (User FK)
- note_text (text)
- contact_method (`whatsapp` | `call` | `email` | `in_person` | `site_visit`)
- created_at

---

## 9. Roles & Permissions Matrix

| Action | Owner | Admin |
|---|---|---|
| Log in to admin panel | ✅ | ✅ |
| CRUD listings | ✅ | ✅ |
| CRUD Projects and Plots | ✅ | ✅ |
| CRUD blog posts | ✅ | ✅ |
| CRUD Events | ✅ | ✅ |
| CRUD Testimonials | ✅ | ✅ |
| CRUD Horticulture logs | ✅ | ✅ |
| Upload/replace lead magnet PDF | ✅ | ✅ |
| View leads / CRM | ✅ | ✅ |
| Update lead status + follow-up notes | ✅ | ✅ |
| Manage tasks and visits (planned) | ✅ | ✅ |
| Reassign staff, merge contacts, review audit history or bulk import (planned) | ✅ | ❌ |
| Mark lead as Co-farmer | ✅ | ✅ |
| Add a new Admin account | ✅ | ❌ |
| Deactivate an Admin or delete an unused Admin account | ✅ | ❌ |
| Export any data (CSV) | ✅ | ❌ |
| Promote/demote/delete the Owner role | ❌ (no code path) | ❌ |
| Duplicate/create a second Owner | ❌ (no code path) | ❌ |

**Staff removal in the upgraded CRM.** If an Admin has history, deactivate the account, revoke sessions and transfer open work to an active staff member in one transaction. Preserve the author on prior notes and activities. Only unused accounts without references may be permanently deleted.

**Hard invariant:** Exactly one Owner at all times. No code path may demote, delete, or duplicate the Owner. Fail-closed: unknown role → deny all.

---

## 10. Feature Status

The PostgreSQL release candidate implements contact and inquiry records, sales queues, callbacks, visits, response tracking, staff assignment, grouped contacts and email retries. The Lead model represents an opportunity. A dated next action and activity history represent follow-up tasks. See DEPLOY.md for the operational acceptance items still open.

| Feature | Status | Notes |
|---|---|---|
| requirements.md drafted (v4.2) | Done | v4.2 doc sync: merged the actionable suggestions from `c:\Users\aruthang\Downloads\prj-1.md` into the current, newer spec without reverting shipped features |
| Tech stack confirmed (v4) | Done | No architectural change; Prisma ≥ 6.2 for SQLite JSON. `sanitize-html` + `sharp` in active use; `leaflet`/`react-leaflet` wired (project-detail map). TipTap removed; lightweight in-app WYSIWYG editor shipped |
| Project scaffolding | Done | Structure complete; `pnpm install` + first run happen on the host/deploy machine (not runnable in this environment) |
| Repo hygiene | Done | — |
| Roles/permissions module | Done | Pure RBAC module + unit tests (incl. `event:manage`); single-Owner invariant. Automated suite to be run on the host machine |
| Typed env validation | Done | Zod-validated `src/lib/env.ts` (incl. upload vars). Automated suite to be run on the host machine |
| Auth (Owner/Admin login) | Done | Better Auth email/password + session; admin guards. Automated suite to be run on the host machine |
| Admin management | Done | Owner-only add/remove admins; single-Owner invariant enforced. Automated suite to be run on the host machine |
| Listing CRUD | Done | Service/API/admin UI + public list/detail. Photos are URL-only for now (gallery upload via the media pipeline is a future enhancement). Automated suite to be run on the host machine |
| Project + Plot CRUD | Done | Service/API/admin UI; theme, coming_soon status, legal_checklist_summary, JSON distances/attractions all included; rich-text sanitised on write. Automated suite to be run on the host machine |
| Event CRUD | Done | `event:manage` permission (Owner + Admin); Zod schemas; gated `server/events.ts` (CRUD, sanitized rich-text description, optional project link resolved fail-open, photo gallery); API `GET`(public)/`POST`(gated) `/api/events` + `PATCH`/`DELETE /api/events/[id]`; admin `EventManager` (list/create/status/inline-edit with `GalleryUploader` + project link) + guarded admin page. Automated suite to be run on the host machine |
| Testimonial CRUD | Done | `testimonial:manage`-gated `server/testimonials.ts` (create/update/delete + active toggle, display order, optional project link + YouTube video) with `/api/testimonials` routes and admin `TestimonialManager`. Separate from the Google Reviews widget. Automated suite to be run on the host machine |
| Horticulture log CRUD | Done | Internal operational log gated under `project:manage`; `HORTICULTURE_ACTIVITY_TYPES` (plantation/maintenance/harvest/irrigation/pest_control); Zod schemas; `server/horticulture.ts` (CRUD, project existence check, optional plot link resolved fail-open and scoped to the project); API `GET`(auth)/`POST`(gated) `/api/horticulture-logs` + `PATCH`/`DELETE /api/horticulture-logs/[id]`; admin `HorticultureLogManager` (table + create/inline-edit/delete with dependent project→plot dropdowns) + guarded admin page. Automated suite to be run on the host machine |
| Lead capture + CRM | Done | v4 fields wired; phone dedup on capture (merge by normalised digits, canonical `+{digits}` storage, leadType upgrade); shared `LeadCaptureSuccess` post-submit copy; colour-coded `LeadStatusBadge`; dashboard summary cards; optional Resend inquiry confirmation when configured. Automated suite to be run on the host machine |
| Site-visit scheduling form | Done | `SiteVisitForm` (distinct `site_visit_request` type) on /contact; project + event pages deep-link with prefilled project. Automated suite to be run on the host machine |
| Lead magnet PDF gate | Done | LeadMagnetAsset CRUD (service/API/admin), public `LeadMagnetGate` + `/resources` page, gated download captures `lead_magnet_download` lead + increments download_count; PDF uploaded via the media pipeline (URL paste still supported). Automated suite to be run on the host machine |
| Media upload pipeline | Done | `lib/uploads.ts` (sharp → WebP, EXIF-stripped, capped) + PDF/video allowlist; auth-gated `POST /api/uploads` to local disk / Docker volume (`UPLOAD_DIR`); assets filed into named **category folders** (`UPLOAD_CATEGORIES`); reusable `MediaUploader` + `GalleryUploader`; wired into Projects, Events, blog, + lead magnets. Object-storage tier is Phase 2. Automated suite to be run on the host machine |
| Media Library admin page | Done | `/admin/media` browses every stored asset by category (filter, copy URL, open, delete) + inline category-aware uploader; server-only `server/media.ts` (`listMedia`/`deleteMedia`, path-traversal hardened) + auth-gated `GET`/`DELETE /api/media`. Automated suite to be run on the host machine |
| Admin "Control Room" shell | Done | Dark sidebar shell distinct from the public site; `/admin` → dashboard redirect; overview with summary cards (Published Listings / New Leads / Leads in Negotiation / Blog Posts Live) + latest leads; restyled login; nav incl. Projects/Listings/Leads/Blog/Events/Lead Magnets/Media. No login surface anywhere on the public website. Automated suite to be run on the host machine |
| Blog/CMS module | Done | Full field set wired end-to-end: `category` (9 editorial buckets incl. `myth_busting`/`farming_guides`), SEO overrides (`metaTitle`/`metaDescription`/`ogImageUrl`), and `estimatedReadMinutes` (auto-estimated from body via `lib/reading-time.ts`, manual override allowed). Admin `BlogManager` has per-post edit + create with all fields; public list/detail show category + read time and honour SEO overrides (with cover-image fallback) incl. JSON-LD `image`/`articleSection`. Automated suite to be run on the host machine |
| "The Farmlands Journal" naming | Done | Public-facing rename of the blog brand: list page title/`<h1>`, metadata description, footer nav label, and a "← The Farmlands Journal" back link on each post; home Block 12 already reads "From the Farmlands Journal". `/blog` URLs and the internal admin "Blog" label are intentionally unchanged (preserves links/SEO). Automated suite to be run on the host machine |
| "Farmland — Real or Hype?" myth-busting hub | Done | `/farmland-real-or-hype` lists published `myth_busting` posts via reusable `CategoryHub` (hero + post grid + site-visit/free-guides CTA); in footer nav + sitemap. Automated suite to be run on the host machine |
| "Farming Guides / Knowledge Base" hub | Done | `/farming-guides` lists published `farming_guides` posts via the same `CategoryHub`; in footer nav + sitemap. Automated suite to be run on the host machine |
| Events public page | Done | `/events` (upcoming + past gallery sections) and `/events/[slug]` detail (sanitized description, photo gallery, project deep-link, site-visit CTA); in header + footer nav + sitemap. Automated suite to be run on the host machine |
| Horticulture & Plantation public page | Done | `/horticulture`: zone crops/trees, seasonal harvest calendar, owner options (common-area vs paid plot-level), site-visit CTA. Automated suite to be run on the host machine |
| "In and Around Eruthempathy" public page | Done | `/in-and-around`: nearby destinations (Silent Valley, Nelliyampathy, Palakkad Fort, Malampuzha, Dhoni, Attappady, Coimbatore) with drive times + site-visit CTA. Automated suite to be run on the host machine |
| "What is Managed Farmland?" public page | Done | `/what-is-managed-farmland`: model explainer, what-the-team-does/what-you-experience, honest "not suitable for" section, `CallbackForm` (name+phone, `callback` lead). Automated suite to be run on the host machine |
| "Why Invest in Farmland?" public page | Done | `/why-invest`: 4 pillars (appreciation/tax/diversification/legacy) + 14 investor-resonance profiles; ends with the lead-magnet PDF gate (falls back to /resources CTA if no active magnet). Automated suite to be run on the host machine |
| "Who Should Buy?" public page | Done | `/who-should-buy`: 6 buyer profiles, each with a "Does this sound like you?" micro-CTA deep-linking to `/contact#site-visit`. Automated suite to be run on the host machine |
| Legal Checklist public page | Done | `/legal-checklist`: due-diligence disclosure (title/EC/boundary/road/classification) + reused `RegistrationSteps`; ends with a WhatsApp deep-link CTA (pre-filled document-review message). Automated suite to be run on the host machine |
| "What Managed Means" public page | Done | `/what-managed-means`: included/excluded scope, maintenance fee, escalation policy, association handover; ends with a site-visit form. Automated suite to be run on the host machine |
| Resale / Exit facilitation public page | Done | `/resale`: explicit resale commitment, 5-step resale process, "why land here appreciates", NRI liquidity reassurance, honest no-guarantee note, and a `CallbackForm` end CTA; in footer Guidance nav + sitemap + always-on floating WhatsApp. Automated suite to be run on the host machine |
| FAQ page + inline home FAQ | Done | Standalone `/faq` (12 Q&A via reusable `FaqList` + shared `lib/faq-data.ts`, FAQPage JSON-LD) **and** inline FAQ on the home page (Block 13) from the same shared data. Automated suite to be run on the host machine |
| Gallery page | Done | `/gallery` aggregates public project photos (by `ProjectPhoto.tag` taxonomy) + event photos (`events` tag) into a client-filtered `GalleryGrid` (tag chips + lazy-loaded grid, hover caption/tag, click-to-open); in footer Explore nav + sitemap. Automated suite to be run on the host machine |
| Project detail page — full layout | Done | Full layout shipped: plots-remaining, plot table, specs, distances/attractions, optional clubhouse/farmhouse support note (including the 20% permanent-structure / 80% open-land guidance and owner-side legal responsibility), an embedded OpenStreetMap/Leaflet location map (when lat/lng are set), mid-page `PlotHoldForm` capture, `RegistrationSteps` (KYC→ownership), bottom inquiry form, both disclaimers, metadata/OG, and a mobile-only `StickyProjectCta`. Automated suite to be run on the host machine |
| Home page — full layout | Done | All 14 blocks per Section 3.1: hero, time-reframe prose, 6-panel fear grid, animated counters (`StatCounters`), 7-discipline team grid, 6-pillar holistic living, featured projects (live), how-to-own 4 steps, owner-testimonial strip (`TestimonialCarousel`, live from the CMS with an invite fallback when none), Google-reviews block (configurable `NEXT_PUBLIC_GOOGLE_REVIEWS_URL`), community events strip (live), blog preview (live), inline FAQ (`FaqList`), final CTA. Automated suite to be run on the host machine |
| Home page — psychological conversion sequence | Done | 3 capture moments wired: Block 8 `HomeVisitForm` (name/phone/WhatsApp/project, `site_visit_request`), Block 9 `FloatingWhatsAppButton` (appears on scroll), Block 14 full `LeadInquiryForm` + call/WhatsApp CTAs. Automated suite to be run on the host machine |
| Testimonials CMS + carousel | Done | `testimonial:manage` permission (Owner + Admin); Zod schemas; gated `server/testimonials.ts` (CRUD, optional project link resolved fail-open, plain-text quotes); API `GET`(public)/`POST`(gated) `/api/testimonials` + `PATCH`/`DELETE /api/testimonials/[id]`; admin `TestimonialManager` (list/create/inline-edit, display-order, active toggle, optional YouTube video + project link); public `TestimonialCarousel` wired into home Block 9 (real owner stories, falls back to an invite when none). Automated suite to be run on the host machine |
| "Land That Comes With a Team" section | Done | 7-discipline grid (Agronomy/Civil/Legal/Operations/Survey/Customer Success/Horticulture) on the home page (Block 5). Automated suite to be run on the host machine |
| WhatsApp floating button (context-aware) | Done | `FloatingWhatsAppButton` + route-aware `PublicWhatsAppFloat` in the public layout: scroll-triggered on home (Block 9 onward), always-on on project-detail + education/region pages, hidden on nav/list/contact pages. Automated suite to be run on the host machine |
| WhatsApp click-to-chat | Done | Unit-tested `lib/whatsapp.ts` link builder + functional `WhatsAppButton` (used on project/listing detail; listing messages pre-fill title, acreage, district, and ₹ price). Context-aware floating button is tracked separately. Automated suite to be run on the host machine |
| SEO (sitemap, meta, schema.org) | Done | Home (Organization + WebSite JSON-LD with founder/contactPoint), projects, listings (RealEstateListing JSON-LD), blog (BlogPosting JSON-LD), both content hubs, Events, and all education/static pages are in the sitemap with per-page metadata/OG; dynamic `robots.txt` via `src/app/robots.ts`; draft listings/posts excluded (integration test). `/faq` emits FAQPage JSON-LD. Automated suite to be run on the host machine |
| Public site shell + polish | Done | Sticky header nav (active-page highlighting via `aria-current`, persistent "Schedule a visit" CTA) + three-column footer (Explore / Learn incl. FAQ / Guidance incl. all education + region pages); home hero adds trust proof-points + quick-path cards; home page fully built; consistent brand chrome across every public route. New pages plug into the existing shell. Automated suite to be run on the host machine |
| Agricultural-land construction disclaimer component | Done | `ConstructionDisclaimer` shipped; rendered on **both** project detail and listing detail (distinct from the FEMA disclaimer). Automated suite to be run on the host machine |
| Data export (Owner-only) | Done | Leads CSV (all v4 fields + project/blog sources), Listings CSV, Projects CSV (location, classification, road status, plot counts, starting price), and Events CSV (date, status, theme, project, photo count); RFC-4180; Owner-only export page restyled to the Control Room. Automated suite to be run on the host machine |
| Legal disclaimer component (NRI/FEMA) | Done | `LegalDisclaimer` in SiteFooter + project detail; construction disclaimer is a separate component. Automated suite to be run on the host machine |
| Embedded location maps | Done | Reusable `LocationMap` (client-only OpenStreetMap/Leaflet via `next/dynamic` `ssr:false`, marker + "View larger map" link). **Project detail**: renders when a project has `latitude`/`longitude` (admin `ProjectEditor` has lat/lng inputs). **Contact page**: renders the office location from `NEXT_PUBLIC_OFFICE_LAT`/`_LNG` (+ optional `_ADDRESS`). Automated suite to be run on the host machine |
| WYSIWYG rich-text editor | Done | `RichTextEditor` gives admins paragraph/heading/bold/italic/list controls for project and event descriptions while preserving the existing sanitised-HTML storage/rendering path. Component test added |
| Multilingual UI (EN/TA/ML) | Done | Cookie-based i18n (`src/lib/i18n/`): English is the default + source-of-truth catalogue; Tamil (`ta`) & Malayalam (`ml`) are partial catalogues with per-key English fallback. Locale persists in the `NEXT_LOCALE` cookie, read server-side (`getTranslations()`) so Server Components re-render after `router.refresh()`; `<html lang>` tracks the locale. `LanguageSwitcher` in the header. Translations cover UI chrome (nav/footer/CTAs) + home hero; remaining page prose falls back to English and can be translated incrementally. Automated suite to be run on the host machine |
| Responsive layout (mobile/tablet/laptop) | Done | Public header is a sticky `HeaderNav` with a desktop link row (active-page highlighting + "Schedule a visit" CTA) + mobile hamburger panel (language switcher always reachable); public + admin data tables scroll horizontally on small screens (`overflow-x-auto`); admin shell stacks on mobile and becomes a sidebar at `md:`. Layouts use Tailwind `sm/md/lg` breakpoints throughout. Automated suite to be run on the host machine |
| Owner contact details | Done | `src/lib/site-contact.ts` (Arun T., mailarunthangavel@gmail.com, 9901955667); `OwnerContactCard` on `/contact`; links on `/about`; Organization JSON-LD `founder` + `contactPoint`. Defaults in `.env.example` (`OWNER_*`, `NEXT_PUBLIC_WHATSAPP_NUMBER`). Automated suite to be run on the host machine |
| Indian price formatting (`formatInr`) | Done | Whole rupees as `₹35,00,000` via `Intl.NumberFormat('en-IN')`; used on listing cards, detail, compare, and WhatsApp pre-fill. Automated suite to be run on the host machine |
| Saved listings (localStorage) | Done | `SaveListingButton` + `src/lib/saved-listings.ts`; `/saved` page; "Saved" nav link (EN/TA/ML). No login. Automated suite to be run on the host machine |
| Listing comparison | Done | `/compare?ids=slug-a,slug-b,slug-c` side-by-side table; linked from `/saved`. Automated suite to be run on the host machine |
| Inquiry confirmation email (Resend) | Done | Optional `src/lib/email.ts` + `RESEND_API_KEY`/`RESEND_FROM_EMAIL`; sent from `POST /api/leads` when lead has email; no-op when unconfigured. Automated suite to be run on the host machine |
| Lead capture success UX | Done | Shared `LeadCaptureSuccess`: "We'll contact you on WhatsApp within 24 hours" on inquiry, site-visit, callback, and home-visit forms. Automated suite to be run on the host machine |
| CRM status badges | Done | Colour-coded `LeadStatusBadge` (New=blue, Contacted=yellow, Negotiating=orange, Converted=green, Lost=grey) in lead manager + dashboard. Automated suite to be run on the host machine |
| Slug collision handling | Done | Auto-generated slugs append `-2`, `-3`, … on title collision; integration test for `wayanad-farm` → `wayanad-farm-2`. Automated suite to be run on the host machine |
| Dynamic robots.txt | Done | `src/app/robots.ts` replaces static placeholder; Sitemap URL from `NEXT_PUBLIC_SITE_URL`. Automated suite to be run on the host machine |
| Inline eligibility note on listing detail | Done | `EligibilityServiceNote` renders above the listing `LeadInquiryForm`, supplementing the persistent NRI/FEMA disclaimer with legally precise service copy. Component test added |
| "Schedule a call" form with time slot | Done | `CallbackForm` now uses active Schedule a call copy, captures `preferredCallSlot` + `preferredTimezone`, stores both on Lead, shows them in CRM/export, and validates accepted slots. Validation and lead-service tests added |
| Buyer-type personalisation widget | Done | `BuyerTypeSelector` renders on `/listings`, persists visitor type in `localStorage`, and `BuyerTrustSnippet` appears on listing cards/detail with resident/NRI/OCI/foreign-citizen trust copy. Component/card tests added |
| Contextual blog links on listing detail | Done | `RelatedArticles` renders below the listing inquiry form using `listRelatedPostsForListing`, which returns published district/category-relevant posts and excludes drafts. Component and blog-service tests added |
| `site_visit_requested` lead status stage | Done | Added to lead status types, Prisma status comment, transition rules, admin badge/dropdown labels, and server update path. Unit/integration/badge tests added |
| Home page "How it works" clarity section | Done | `HomeHowItWorks` renders a concise three-step explainer near the hero while keeping the deeper ownership journey later in the page. Component test added |
| One-click WhatsApp from CRM lead row | Done | Admin `LeadManager` renders a `wa.me` link per lead using WhatsApp number or phone, pre-filled with lead name and source project/listing/blog context. Component test added |
| Public-site UX pass | Done | Sticky `HeaderNav` (active-page highlighting + "Schedule a visit" CTA), home hero proof-points + quick-path cards, card-style `/listings` and `/projects` filter panels (labelled fields, result count, active-filter chips, "Clear filters", friendlier empty state, acreage/status/plot-size ranges + Kerala–TN border toggle), and explicit "View details/View project" links on `ListingCard`/`ProjectCard`. `HeaderNav` test added |
| Baseline security response headers | Done | `next.config.mjs` sends `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `X-DNS-Prefetch-Control`, and `Permissions-Policy` on every route and disables `X-Powered-By`. CSP deferred until third-party origins (map tiles/fonts/analytics) are finalised |

---

## 11. Phase 2 / Future Considerations

- **Lead-quality improvements from `prj-1.md` shipped:** inline listing eligibility note, active "Schedule a call" form with time slot/timezone, buyer-type personalisation widget, contextual blog links on listing detail, explicit `site_visit_requested` CRM status stage, and a simpler home "How it works" explainer above the deeper ownership journey.
- **WhatsApp Business API** — automated follow-ups once lead volume justifies; public/context-aware `wa.me` links and admin CRM one-click WhatsApp links are shipped
- **Automated email drip sequences** — multi-step lead nurturing for NRI/Gulf segment (**single inquiry confirmation email via Resend is shipped** when `RESEND_API_KEY` is configured)
- **Multi-language support** — Malayalam & Tamil UI toggles shipped (Phase 1.5); remaining: Hindi & Arabic, plus full translation of page prose (currently English-fallback) and optional URL-prefixed locales for SEO
- ~~Saved listings / comparison~~ — **shipped** (`/saved` via localStorage; `/compare?ids=` side-by-side table; no buyer login)
- **Owner Portal / Farm Progress Reports** — buyers log in to see plantation updates, harvest logs, maintenance for their specific plot. High-trust, high-retention for NRI buyers who cannot visit frequently.
- **Buyers' Association formation workflow** — tracked admin state: member list, registration status, formal common-asset handover
- **Maintenance fee billing tracker** — per-plot monthly ledger; overdue flagging; PDF statements
- **Produce revenue tracker** — crop yield accounting for plot-level horticulture opt-in
- **Affiliated resorts/clubs tie-ups** — partnerships with Palakkad/Coimbatore/Nelliyampathy properties that Ghats Arcade buyers access as community members; a lifestyle moat and retention mechanism
- **Google Business Profile API integration** — live review pull; at launch use curated testimonials
- **Eco-stay / farmstay revenue** — Heritage Clubhouse hosts paying guests once community establishes; revenue model TBD
- **Senior-living / long-stay product** — very long-term vision; not in scope until community matures
- **TDD activation** — when handing off to professional developers, replace Section 6 with full TDD methodology from v2

---

## 12. Brand Reference Index
*(Remove this section before distributing to external developers)*

The following anonymised brand labels are used in the development history and internal notes for this project. The labels below map them to the actual brands for internal reference only.

| Label | Brand | Why referenced |
|---|---|---|
| Brand A | Jain Farms (jainfarms.com) | Pioneer of Indian gated farmland community model; trust pillars, buyer-fear reframe, 4-step journey, affiliated clubs concept |
| Brand B | Hosachiguru (hosachiguru.com) | "Land That Comes With a Team" section, holistic living pillars, animated counters, "Co-farmer" community terminology, "Farmland Sahi Hai" myth-busting hub, Farming Guides knowledge base, video testimonials grid, inline home-page FAQ, home-page video hero |
| Brand C | Sanjeevani Farms (sanjeevanifarms.com) | Legal checklist public page, registration walkthrough, investment rationale page, buyer profile page, award/CSR trust signal |
| Brand D | Hasiru Farms (hasirufarms.com) | Theme-based project positioning, "The Farmlands Journal" blog name, Events section and community event model, Owner Portal / real-time transparency concept |
| Brand E | Sanctity Ferme (sanctityferme.com) | Plot pricing benchmark (₹/sq ft comparable); 20% construction cap model; BnB rental income layer |
| Brand F | Blooms Eco Village (bloomsecovillage.com) | Maintenance fee structure benchmark (₹7,000/acre/month + 10% escalation); periphery-only fencing model; resale facilitation commitment |
| Brand G | Haydays (haydays.in) | Closest geographic comparable (Kozhinjampara, Palakkad corridor); fruit farm + clubhouse model; pricing benchmark (₹1.75 lakh/cent after roads) |
| Brand H | Coffee by the Stream (coffeebythestream.com) | "In and Around" tourist spots section format; 4-step buyer journey ("Behold / Choose / Register / Reap"); lead magnet PDF gate concept |

