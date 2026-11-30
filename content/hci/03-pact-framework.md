---
title: "Ch 2 — The PACT Framework"
summary: People, Activities, Contexts and Technologies — physical, psychological and usage differences in people; the ten characteristics of activities (temporal, cooperation, complexity, safety-critical, data and media); physical, social and organisational contexts; input, output, communication and content technologies; scoping a problem with PACT, with the lab-access example and a fully worked CampusEats case-study answer.
tags: [chapter-2, pact, people, activities, contexts, technologies, case-study]
sort: 3
---

*Chapter 2 Parts 2 and 3 (Benyon). This is the theory behind Q5 (3 marks for the PACT analysis).*

## What Is PACT?

**Definition:** PACT is a framework for thinking about a design situation: **People** use **Technologies** to undertake **Activities** in **Contexts**.

**Why use it**
- Design should be **human-centred**: designers must understand the people, what they want to do, where they do it, and what technology can support it.
- It **scopes** a design problem and is used for both **analysis** (understanding today) and **design** (envisioning the future).

**Quick examples from the slides**

| Sentence | P | A | C | T |
|---|---|---|---|---|
| Teenagers text friends while sitting on a bus | Teenagers | Texting | Bus (public, moving) | Mobile phone |
| Secretaries write documents in a solicitors' firm | Secretaries | Writing documents | Law office | MS Word |
| Air traffic controllers keep an airport running | Controllers (team) | Coordinating flights | Control tower, safety-critical | Radar, radio, displays |
| A woman pays with her phone | Shopper | Paying | Shop, queue | NFC phone wallet |

**In conclusion:** PACT reminds you that the same technology can succeed or fail depending on who uses it, for what and where.

## People

**Definition:** the people part covers **who** will use the system and **all stakeholders** — including those who never touch it but are affected (e.g. cleaners, security staff, managers).

People differ in three ways:

| Difference | Examples | Design impact |
|---|---|---|
| **Physical** | Height, reach, strength (anthropometrics); sight, hearing, touch; colour blindness (~8 % of men); wheelchair users; age | Button size and height, contrast, captions, not relying on colour alone |
| **Psychological** | Attention, memory, mental models, cognitive style, language, literacy, spatial ability, personality (Big-5) | Simple wording, recognition over recall, multiple languages |
| **Usage** | Novice vs expert; frequent vs occasional; **discretionary** (choose to use) vs **mandatory** (must use, e.g. at work) | Wizards for novices, shortcuts for experts; mandatory users tolerate more but must still be efficient |

**In conclusion:** design for a range of people and for how they change over time and situations, not for "the average user" (and never for yourself).

## Activities

**Definition:** activities range from simple tasks to long, complex ones. First focus on the **overall purpose**, then analyse **ten characteristics**:

| # | Group | Characteristic | Question to ask |
|---|---|---|---|
| 1 | Temporal | **Frequency** | Daily or once a year? Frequent tasks must be easy; infrequent ones easy to learn/remember |
| 2 | Temporal | **Time pressure, peaks and troughs** | Does the design still work when busy? |
| 3 | Temporal | **Continuous vs interrupted** | Can people find their place again after an interruption? |
| 4 | Temporal | **Response time** | ~0.1 s for hand–eye tasks; ~1 s for cause–effect (click → result); **> 5 s frustrates** (Dix) |
| 5 | Cooperation | **Alone or with others** | Awareness, communication and coordination needed? |
| 6 | Complexity | **Well-defined vs vague** | Well-defined → simple step-by-step; vague → browsing, moving between information |
| 7 | Safety-critical | **Could mistakes injure?** | Confirmations, voice alerts (Google Maps, pilots), visual alerts (check-engine light) |
| 8 | Safety-critical | **Errors** | What happens when people make mistakes? Design for recovery |
| 9 | Content | **Data requirements** | Lots of text → keyboard; a library just scans a barcode |
| 10 | Content | **Media requirements** | Two-tone numeric display vs full-motion video |

**Example: mobile phone** — people learn to make calls quickly (frequent) but struggle to change the battery (rare).

**In conclusion:** frequent tasks should be fast, rare tasks learnable, and safety-critical tasks protected against error.

## Contexts

**Definition:** activities always happen in a context, so they are analysed together. Context can be seen as what **surrounds** an activity or what **glues** activities together.

| Context | Includes | Example (ATM "withdraw cash") |
|---|---|---|
| **Physical** | Location, light, noise, temperature, weather, dirt, network speed | Hole in the wall; sun glare on the screen; security of the street |
| **Social** | Alone or with others, help available (manuals, tutors), privacy, social norms | Queue behind you; time pressure; others looking at the PIN |
| **Organisational** | Power structures, communication, jobs (deskilling), policy, time and place rules | Impact on the bank's ways of working and its relationship with customers |

- **Social norm example:** sound output is unacceptable in an open-plan office but fine when working alone.

**In conclusion:** the same activity (e.g. logging in) may need different designs in a fast city office and a remote village with slow Internet.

## Technologies

**Definition:** technologies are the medium UX designers work with: hardware and software that transform **input** into **output**, **communicate**, and hold **content**.

**Input**

| Device | Notes |
|---|---|
| Buttons & switches | Simple and direct but take space; consider **size, placement, single vs multi-function** (iPhone has a dedicated mute switch) |
| QWERTY keyboard | Sholes, 1868; for lots of alphanumeric data |
| Touchscreen | Infra-red or capacitive; no moving parts → good for public places; multi-touch allows pinch-zoom and rotate |
| Light pen / stylus | Light pen = original pointer; robust, can be disinfected (medical, industrial). Stylus for small screens |
| Mouse | Stanford, mid-1960s; scroll wheel; cordless versions |
| Trackball / joystick | Trackball = upside-down mouse; good for kiosks (hard to steal, no flat surface needed). Joystick for games, CAD, VR |
| Gesture | Nintendo Wii (2007) infra-red wand; cameras or limb sensors |
| Sensors, BCI, speech | Accelerometers, motion, biometrics; brain–computer interfaces; speech recognition |

**Output**
- **Screens:** CRT → flat LCD/TFT/plasma; resolution depends on the graphics card; data projectors for huge images.
- **Sound:** earcons, audio icons, text-to-speech (sat-nav, Siri) — under-used.
- **Printers, plotters, 3D printers** (rapid physical prototyping).
- **Haptics:** force feedback in game controllers, phone vibration, the feel of a key.

**Communication**
- Wired (Ethernet, fibre); IP addresses (IPv4 running out → IPv6).
- Wireless: 3G/4G/**5G**, WiMAX, **Bluetooth** (short range), **NFC** (≤ 4 cm, tap to pay).
- Bandwidth, speed and **feedback** ("something is happening") matter.

**Content**
- Good content is **accurate, up-to-date, relevant and well presented**.
- **Pull** (fetched on request) vs **push** (sent from the server, e.g. push e-mail, RSS).
- **Streamy** media (video, speech) vanish and must be remembered; **chunky** media (text, icons) stay and can be re-read.
- Barcodes suit data that rarely changes.

**In conclusion:** choose input/output to fit the activity's data and context, not the newest gadget.

## Scoping a Problem with PACT

**How to do a PACT analysis**
1. **Scope out** the variety of Ps, As, Cs and Ts possible in the domain.
2. Gather data through brainstorming, observation, interviews and workshops.
3. Look for **trade-offs** between combinations and how they affect design.

**Checklist**
- **People:** physical, psychological, social differences; all stakeholders.
- **Activities:** complexity, temporal features, cooperation, safety, data.
- **Contexts:** physical, social, organisational.
- **Technologies:** input, output, communication, content.

**Example: university lab access control (from the slides)**

| PACT | Analysis |
|---|---|
| **People** | Students, lecturers, technicians — educated, know swipe cards and passwords. Wheelchair users, colour blindness, language differences. Visitors vs frequent users. Other stakeholders: cleaners, security. Why does management want control? |
| **Activities** | Purpose: enter security clearance and open the door. Well-defined, one step, very frequent with **peaks** at the start of lab sessions. Simple numeric/alphanumeric code. No cooperation needed. Not safety-critical but security matters |
| **Contexts** | Physical: indoors, hands full of books. Social: crowds, or alone late at night. Organisational: security, who can access which room when — politically charged |
| **Technologies** | Small amount of data entered quickly; obvious to visitors; reachable from a wheelchair; clear output (accepted/rejected, door opens); link to a central database; little other content |

**In conclusion:** a good PACT answer is specific to the case — always mention stakeholders, peaks, context problems and accessibility.

## Worked Example: CampusEats Case Study (Exam-Style)

*Sample solution. Case: "CampusEats is a university food-ordering app. Students and staff browse the cafeteria menu, order and pay, track their order and collect it; cafeteria workers update order status; the manager maintains the menu."*

![CampusEats use case diagram](/notes/hci/campuseats-use-case.png)

**People**
- **Primary:** students (18–25, tech-savvy, on a budget, short breaks) and staff (25–60, varied tech skill, little time).
- **Secondary:** cafeteria workers (busy, standing, wet or gloved hands); manager (updates menu and prices).
- **Stakeholders:** university administration, payment provider, students with disabilities (low vision, motor impairments), non-native English speakers.
- **Usage:** discretionary for students (they can just queue), mandatory for workers.

**Activities**
- **Purpose:** get food quickly without queueing.
- **Temporal:** daily, with huge **peaks** at 12:00–14:00 and between lectures; often **interrupted** (walking to class); response must be < 1 s for taps, clear progress for payment.
- **Cooperation:** mostly alone; workers coordinate orders as a team.
- **Complexity:** well-defined (browse → order → pay → collect) → step-by-step flow; browsing the menu is more open.
- **Safety/errors:** not safety-critical, but **allergy information** and **double payment** are serious errors → confirmation and clear receipts.
- **Data/media:** small data (item, quantity, notes), photos of meals, order number/QR code.

**Contexts**
- **Physical:** noisy, crowded cafeteria; outdoors with sun glare; weak Wi-Fi in some buildings; one hand holding a bag.
- **Social:** ordering for friends; embarrassment if payment fails in a queue; peer ratings.
- **Organisational:** university payment rules, opening hours, cafeteria staffing, food-safety regulations.

**Technologies**
- **Input:** touchscreen (large targets), search, saved favourites for one-tap **reorder**; tablet for workers.
- **Output:** order status screen, push notifications ("Your order is ready"), vibration in noisy places.
- **Communication:** 4G/5G and campus Wi-Fi, payment gateway, NFC/Apple Pay; offline caching of the menu.
- **Content:** menu with prices, allergens, photos — must be **up-to-date** (push updates when an item sells out).

**In conclusion:** four headings, specific bullets, at least one accessibility point and one context problem — that is the 3-mark answer.

## Self-test

<details><summary>What does PACT stand for and what is the one-sentence summary?</summary>

People, Activities, Contexts, Technologies — "People use technologies to undertake activities in contexts."

</details>

<details><summary>List the ten characteristics of activities.</summary>

Temporal: (1) frequency, (2) time pressure/peaks and troughs, (3) continuous vs interrupted, (4) response time; (5) cooperation; (6) complexity; safety-critical: (7) danger, (8) errors; content: (9) data, (10) media.

</details>

<details><summary>What response times do people expect?</summary>

About 0.1 s for hand–eye coordination, about 1 s for cause–effect (click → result); more than 5 s causes frustration.

</details>

<details><summary>Name the three types of context with an ATM example of each.</summary>

Physical (sun glare, street location), social (queue, privacy of PIN), organisational (effect on the bank's way of working with customers).

</details>

<details><summary>What is the difference between push and pull content? Streamy and chunky media?</summary>

Pull = fetched when requested; push = sent from the server automatically. Streamy media (speech, video) disappear and must be remembered; chunky media (text, icons) stay and can be re-read.

</details>

<details><summary>What are the three ways people differ?</summary>

Physically, psychologically and in usage (novice/expert, frequent/occasional, discretionary/mandatory).

</details>
