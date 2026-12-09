# Website Content

This is a plain-text copy of the wording on the site, for review. The code is the source of truth: when wording changes, change it in the file named beside each heading, then update this document.

Every page title has " | Wales Design" added automatically, except the home page.

## Home Page (`src/pages/index.tsx`)

**Page Title:** Architectural Designer in Pembrokeshire & West Wales | Wales Design
**Meta Description:** Welsh-speaking architectural designer in Pembrokeshire and West Wales, specialising in alterations, extensions, renovations and planning permission. Contact Wales Design for a free initial chat.

### Hero Section (`src/components/Hero.tsx`)
**Title:** Architectural Designer in Pembrokeshire & West Wales
**Subtitle:** I’m a Welsh-speaking architectural designer with over 30 years of experience, including three decades as a director of a Wales-based architecture practice.
**Body:**
I’ve worked across the UK, but the work I enjoy most is designing homes for the people who live and work in them. I now work independently, concentrating on alterations, extensions, renovations and one-off homes.
I know the area well and have long-standing working relationships across the region, and I stay hands-on from initial ideas to completion.
**Buttons:** Start a conversation (to Contact) · See my work (to Portfolio)

### What I can help with
The four service headings and their descriptions, taken from the Services page. Link: All services.

### How I work
The six process step titles, numbered 01 to 06, taken from the Process page. Link: The full process.

### Closing call to action (`src/components/CallToAction.tsx`)
**Title:** Talk to me about your project
**Text:** The first conversation is free and informal, in person or by phone. We can talk through your ideas, your budget and what might be possible.
**Buttons:** Get in touch (to Contact) · Call, followed by the phone number

This call to action also closes the About and Services pages. The Portfolio and Process pages use their own wording, given below.

---

## About Page (`src/pages/about.tsx`)

**Page Title:** About Me: Architectural Designer
**Meta Description:** About me: a Welsh-speaking architectural designer with over 30 years of experience in Pembrokeshire and West Wales.

**Header:** About Me

### About Me Content (`src/data/about.ts`)
I’ve worked in architecture for over 30 years. After studying at UWIST Cardiff and travelling across Europe to explore historic buildings and design, I began my career in Cambridge before returning to Pembrokeshire, where I spent three decades as a director of Pembroke Design Limited.

Over the years I’ve worked on city flats, commercial and community projects, extensions, new builds and listed buildings. The work I find most rewarding is with families and individuals, helping them create and shape a home that suits them and will last.

I was born and raised in West Wales and have a wealth of experience with its planning systems, its landscape and its people. I’m a fluent Welsh speaker and work closely with local professionals and trades, which helps keep projects moving.

As a keen DIYer I’ve designed and renovated several homes and extensions for myself, so I also know what the process is like from the client’s side: the decisions, the costs and the excitement. If you’re planning something new, I’d be glad to help.

---

## Portfolio Page (`src/pages/portfolio.tsx`)

**Page Title:** Portfolio: Architectural Design Work
**Meta Description:** The kinds of projects I work on as an architectural designer: homes and extensions, barn conversions and rural projects, listed buildings and conservation areas.

**Header:** My Work
**Introductory Text:**
Over the past 30 years I’ve worked on a broad mix of projects, from commercial and rural community buildings to traditional renovations and modern homes. Each one is different, but I approach them all the same way: practically, and with an understanding of how people really use their space.
Here are some of the project types I’ve worked on:

### Portfolio Sections

**Section 1: Homes & Extensions**
**Text:** From modest additions to full new-builds, I design homes around how you live now and how that might change in future.

**Section 2: Barn Conversions & Rural Projects**
**Text:** Converting traditional stone barns and agricultural outbuildings to new uses, while respecting the landscape, the history and the fabric of the original building.

**Section 3: Listed Buildings & Conservation Areas**
**Text:** Design for listed buildings and sites in conservation areas. This includes working with conservation officers, preparing listed building consent applications, and detailing that respects the building’s heritage.

### Closing call to action
**Title:** Ask for examples
**Text:** If you’d like to know more about any of these types of projects, or discuss something specific you have in mind, I’d be happy to chat and provide some examples that I’ve worked on in the last few years.

---

## Process Page (`src/pages/process.tsx`)

The address is `/process`. The old `/process-and-services` address redirects to it.

**Page Title:** My Process: Initial Ideas to Final Details
**Meta Description:** How I work: a free initial chat, site visit and brief, concept design, planning permission, detailed design and support on site.

**Header:** How I Work
**Introductory Text:**
A practical, supportive approach, from initial ideas to final details.
Every project is different. But whether you’re planning a small extension or a full new-build, the process should be clear, and we work through it together.
With over 30 years of experience, and strong working relationships with local authorities, consultants and trades, I am able to guide clients through the process step by step, keeping things on track and stress to a minimum.
Here’s how I typically work:

### Process Steps (`src/data/process.ts`)
*   **Initial Chat:** A free, informal conversation, in person or by phone, to explore your ideas, your budget and what might be possible.
*   **Site Visit & Brief:** I visit the site, get to know your aspirations and what you need, then prepare a detailed brief to guide the design.
*   **Concept Design:** I prepare sketches and ideas for your project. We refine them together until the brief works and feels right.
*   **Planning & Permissions:** I prepare and submit drawings for planning or listed building consent, and liaise with the local authority, ecologists and engineers on your behalf.
*   **Detailed Design:** I prepare technical drawings for building regulations and coordinate with engineers and specialists as needed, so the project is ready for construction.
*   **On-site Support:** I can help with choosing builders and reviewing quotes, and stay involved during the build, as much or as little as you need.

### Common questions (`src/data/process.ts`)
These are new and need checking. Each answer only restates something said elsewhere on the site.

*   **What does the first conversation cost?** Nothing. The initial chat is free and informal, in person or by phone.
*   **Do I need planning permission?** It depends on the project and the site. Some work falls under permitted development, while listed buildings and sites in a National Park or Conservation Area need more care. I can advise early on, and prepare a lawful development certificate, planning or listed building consent application where one is needed.
*   **Can you help with a listed building or a site in the National Park?** Yes. I prepare listed building consent applications and heritage impact statements, and liaise with the local authority, National Park and conservation officers on your behalf.
*   **Do you stay involved once building work starts?** As much or as little as you need. I can help with choosing builders and reviewing quotes, and stay involved during the build through to completion.
*   **Where do you work?** Across Pembrokeshire and West Wales.
*   **Can we work in Welsh?** Yes. I’m a fluent Welsh speaker and happy to work in either Welsh or English.

**Concluding Text:** No two projects are the same, but my aim is always to keep things clear and practical, and to build the project around you.

### Closing call to action
**Title:** At the start of a project?
**Text:** If you’re at the start of a project, or even just thinking about what’s possible, feel free to get in touch.

---

## Services Page (`src/pages/services.tsx`, wording in `src/data/services.ts`)

**Page Title:** Architectural Design Services
**Meta Description:** Architectural design, planning applications, listed building consent, measured surveys and co-ordination of the design and construction process.

**Header:** My Services
**Introductory Text:** With over 30 years of professional practice, I offer a full range of architectural and design services to support clients through each stage of their project, from concept ideas to final completion. That might mean adapting an existing building, designing something new, or simply giving advice on where to begin.

### Architectural Design
I offer a complete design service, from initial feasibility studies to detailed construction drawings, shaped by your needs and your site.

*   Site analysis and feasibility studies
*   Concept and outline design
*   Planning applications and listed building consents
*   Building Regulation drawings and submissions
*   Detailed technical and construction information
*   Work with a quantity surveyor to prepare tender packages
*   Interior layout and spatial planning
*   Discuss sustainable design principles
*   Reuse and adaptation of existing buildings
*   Liaise with local authority, National Park and conservation officers

### Co-ordination of the Design & Construction Process
A good design still has to be built well. I offer practical support with the services needed to help your build run smoothly, and keep you informed throughout.

*   Pre-application planning and programming
*   Work with various consultants, depending on project requirements
*   Overseeing the project through to completion

### Planning Services
The planning system can be difficult, especially in sensitive areas such as National Parks or Conservation Areas. With over 30 years of local experience, I help clients prepare and submit well-considered applications that stand the best chance of success, and I keep the process as straightforward as possible.

*   Pre-application advice and feasibility studies
*   Full planning applications for new builds, extensions, and renovations
*   Listed building consent applications and heritage impact statements
*   Applications for works within National Parks and Conservation Areas
*   Lawful development certificates (proving permitted development rights)
*   Change of use applications for residential and commercial property
*   Coordination with local planning authorities, heritage officers, and consultants
*   Supporting documentation, including design & access statements

### Building Surveys
If you’re working with an existing building, or planning maintenance or alterations, I provide measured surveys and drawings, and work with building surveyors, to inform your decisions and support your applications.

*   Measured surveys and accurate building records
*   Work with building surveyors on condition surveys and repair advice
*   Drawings of existing buildings for planning or design
*   Maintenance planning and building advice

---

## Contact Page (`src/pages/contact.tsx`)

**Page Title:** Contact Me
**Meta Description:** Get in touch about alterations, extensions, renovations and new homes across Pembrokeshire and West Wales.

**Header:** Contact Me
**Introductory Text:** If you have a project in mind, or a question about my work, please get in touch by phone or with the form below.

The phone number and postal address follow, taken from `src/config/site.ts`. An email address appears here too once one is added to that file.

### Contact Form (`src/components/ContactForm.tsx`)
*   Name (required)
*   Email (required, must be a valid address)
*   Phone (optional)
*   Message (required)
*   Note above the button: I’ll only use the details you send here to reply to your enquiry.
*   Send Message (button)
*   Success Message: Thank you, your message has been sent. I’ll be in touch soon.
*   Error Message: Sorry, your message could not be sent. Please try again, or call me instead.

---

## Header Navigation (`src/config/site.ts`)
The site name on the left links to the home page.

*   Portfolio
*   About
*   Process
*   Services
*   Contact

## Footer (`src/components/Footer.tsx`)
A ruled box with four cells: the name with "Architectural Designer, Pembrokeshire & West Wales"; the telephone number; the address; and links to each page. Beneath it:

Thoughtful design for everyday life. © (current year) WD, Wales Design. All Rights Reserved.
