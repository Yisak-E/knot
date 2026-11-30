---
title: "Ch 9 — Design: Conceptual and Physical Design"
summary: Conceptual design (what the system does — objects, actions, conceptual model) vs physical design (operational, representational and interaction design), how metaphors and blends work, object–action analysis from a concrete scenario to a conceptual model, design languages and interaction patterns, and specifying designs for programmers with use cases — worked for CampusEats.
tags: [chapter-9, conceptual-design, physical-design, metaphor, object-action-analysis, design-language, patterns, use-cases]
sort: 8
---

*Chapter 9 (Benyon). No slides for this chapter were uploaded, so this note follows the textbook (textbook material); check it against your lecture if one was given.*

## Conceptual vs Physical Design

**Definition:**
- **Conceptual design** is about **what** the system will do: the **abstract** objects, actions and structure the system must have — a **conceptual model** with no physical details.
- **Physical design** is about **how** it will look and behave: the concrete decisions about layout, media, interaction and technology.

**The three parts of physical design**

| Part | Decides | CampusEats example |
|---|---|---|
| **Operational design** | How things work: specifying the functions, data flows, who does what | Payment goes to gateway; status changes Received → Preparing → Ready |
| **Representational design** | Look: colours, fonts, icons, layout, sounds, overall "mood" | Orange brand colour, meal photos, large tappable cards |
| **Interaction design** | Allocation of functions between people and technology; the order of steps and interaction style | One-tap reorder; notification when ready; QR code at counter |

**Comparison**

| | Conceptual design | Physical design |
|---|---|---|
| Question | What? | How? |
| Level | Abstract | Concrete |
| Content | Objects, attributes, actions, relationships, metaphor | Screens, widgets, colours, devices, sequences |
| Representations | Conceptual model, object–action lists, conceptual scenarios | Wireframes, concrete scenarios, prototypes, style guides |
| Example | "A user has orders; an order contains items; an order can be placed, paid, tracked" | "A 'Reorder' button on the order card; Apple Pay sheet slides up" |

**In conclusion:** decide the concepts first; the same conceptual model can have many physical designs.

## How Metaphor Works in Design

**Definition:** a **metaphor** maps a familiar **source domain** onto a new **target domain** so people can use what they already know (Lakoff & Johnson: we think in metaphors — "time is money").

**Blends (conceptual integration, Fauconnier & Turner)**
- A UI metaphor is really a **blend**: some features come from the source, some from the computer, and the blend has its own new structure.
- **Example — the desktop:** documents and folders (from an office) + windows that overlap and a trash can that sits *on* the desk (not real). In the blend you drag a disk to the trash to eject it — confusing because it breaks the source logic.
- **Example — shopping cart** on a website: add, remove, "proceed to checkout" — from a supermarket, but you can save it for weeks.

**Good metaphors**
- ✅ Help learning and set expectations.
- ❌ Can mislead when the source and target differ (mailbox flag, recycle bin, "save" icon as a floppy disk unknown to young users).
- Choose metaphors that fit the users' culture and the **design concept**.

**In conclusion:** metaphors are powerful but always partial — design the parts where the blend breaks the metaphor carefully.

## Object–Action Analysis

**Definition:** a technique for producing a **conceptual model** by going through scenarios and listing the **objects** (nouns) and **actions** (verbs), then grouping them.

**How it works**
1. Take a set of **concrete scenarios** (or conceptual ones).
2. Underline **nouns** → candidate **objects** (and their attributes).
3. Underline **verbs** → candidate **actions** on those objects.
4. Remove duplicates and synonyms; decide which are inside the system.
5. Group into **object classes** with attributes and actions; draw relationships → **conceptual model**.

**Example: from the CampusEats concrete scenario**

*"Mariam opens the app, sees her **usual order**, taps Reorder, **pays** with Apple Pay and **receives** a **notification** that her **order** is ready at the **counter**."*

| Object | Attributes | Actions |
|---|---|---|
| **User** | Name, role (student/staff), payment methods | Log in, browse, order, pay, rate |
| **Menu item** | Name, price, allergens, photo, available? | View, add to order, update (manager), mark sold out |
| **Order** | Number, items, total, status, pickup time | Place, reorder, pay, track, cancel |
| **Payment** | Amount, method, status | Make, refund, decline |
| **Notification** | Message, time | Send, view |

**Relationships:** a User places many Orders; an Order contains many Menu items; each Order has one Payment.

**In conclusion:** nouns → objects, verbs → actions; the result is the conceptual model that physical design must present.

## Design Language

**Definition:** a **design language** is the consistent set of **elements, organising principles and qualities** that gives a product or service its recognisable look and behaviour (Rheinfrank & Evenson).

**It consists of**
- **Elements:** the vocabulary — colours, typefaces, icons, components (buttons, cards), sounds.
- **Organising principles:** the grammar — grids, layout rules, how elements combine.
- **Qualities:** the character it should convey (friendly, serious, playful).

**Why**
- ✅ **Consistency** across screens and channels (app, website, print) → learnability and brand.
- ✅ Helps designers and developers work in the same way (style guides, design systems like Material Design or Apple HIG).

**In conclusion:** the design language is the "look and feel" made systematic.

## Interaction Patterns

**Definition:** a **pattern** is a proven **solution to a recurring design problem in a context** (from architect Christopher Alexander; HCI patterns by Tidwell and others).

**Pattern structure:** name · problem · context · solution · example.

| Pattern | Problem | Solution |
|---|---|---|
| **Breadcrumbs** | "Where am I in this site?" | Show the path Home > Menu > Drinks |
| **Wizard** | Long task with many steps for novices | Step-by-step screens with Back/Next and progress |
| **Undo** | Fear of making mistakes | Let users reverse the last action |
| **Search box at top right** | Users expect to search | Put search where users look for it |
| **Card list** | Browse many items with images | Grid or list of cards with photo and key info |
| **Bottom tab bar** (mobile) | Switch between main sections with one thumb | 3–5 tabs at the bottom |

- **Pattern language:** a set of related patterns that work together (e.g. for e-commerce).
- ✅ Reuse proven solutions, shared vocabulary, faster design. ❌ Can make designs generic; must fit the context.

**In conclusion:** patterns are design principles turned into reusable, concrete solutions.

## Specifying the Design with Use Cases

**Definition:** **use cases** specify, for programmers, **what interactions the system must support** — each describes how an **actor** achieves a goal, with the **steps of user and system**.

**Use case parts:** name · actors · preconditions · main (normal) flow · alternative flows · postconditions.

**Use case diagram notation**
- **Actor** (stick figure) outside the **system boundary** (box); can be a person or external system (payment gateway).
- **Use case** = oval inside the boundary; line = association.
- **«include»:** always part of the base use case (Place order **includes** Make payment).
- **«extend»:** optional extra behaviour under a condition (Apply discount code **extends** Place order).

![CampusEats use case diagram](/notes/hci/campuseats-use-case.png)

*Full written use case: [Reorder meal](/hci/design-process-personas-scenarios#worked-example-the-four-scenario-types-for-campuseats-reorder-meal).*

**In conclusion:** use cases are the last step of the scenario chain — story → conceptual → concrete → use case — and the bridge to implementation.

## Self-test

<details><summary>Conceptual vs physical design?</summary>

Conceptual = what the system does (abstract objects, actions, structure; conceptual model). Physical = how it looks and behaves (operational, representational and interaction design).

</details>

<details><summary>What are the three parts of physical design?</summary>

Operational design (how things work), representational design (look and mood), interaction design (allocation of functions and order of interaction).

</details>

<details><summary>How do you carry out an object–action analysis?</summary>

Go through scenarios, list nouns as objects and verbs as actions, remove duplicates, group into classes with attributes and actions, and draw relationships to form the conceptual model.

</details>

<details><summary>What is a blend? Give an example of where one breaks.</summary>

A combination of a familiar source domain and the computer domain that creates new structure. Desktop: dragging a disk to the trash to eject it makes no sense in a real office.

</details>

<details><summary>What three things make up a design language?</summary>

Elements, organising principles and qualities.

</details>

<details><summary>What is an interaction pattern? Give an example.</summary>

A proven solution to a recurring design problem in a context, e.g. breadcrumbs to show where you are in a website.

</details>
