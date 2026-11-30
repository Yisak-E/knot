---
title: "Ch 3 — The Human-Centred Design Process, Personas and Scenarios"
summary: The four activities of human-centred UX design (understanding, design, envisionment, evaluation) with evaluation at the centre, the ISO 9241-210 cycle, personas (what, why, how to use, system personas), the four scenario types (story, conceptual, concrete, use case) and how to document them, with a filled Microsoft Teams persona template and all four scenario types worked for CampusEats.
tags: [chapter-3, design-process, iso-9241-210, personas, scenarios, use-cases, case-study]
sort: 4
---

*Chapter 3 (Benyon): The process of human-centred interactive systems design, personas and scenarios. Directly examined in Q5 (persona, 3 marks) and Q6 (scenarios, 3 marks).*

## What Is Human-Centred Design?

**Definition:** Human-Centred Interactive Systems Design (HCISD) designs software, apps, websites and devices by **prioritising the needs, abilities and limitations** of the people who will use them.

**Examples from the slides**
- **Banking apps** (Emirates NBD, HSBC): easy transfers, clear history, secure login.
- **E-commerce** (Amazon, Noon): intuitive navigation, fast checkout, recommendations.
- **Healthcare** (EHRs, Okadoc): quick access to patient data, video consultations for all ages.
- **Smart devices** (Nest, Philips Hue, Alexa): simple controls, clear feedback.
- **Transport** (Uber, Careem, Waze, Dubai Metro app): real-time updates, voice directions, QR entry.

**Example: same product, different people** — online banking for a **farming site** (slow internet; only balance, transfer, bills) vs an **industrial zone** (fast internet; e-commerce links, credit cards and more).

**In conclusion:** the "right" design depends on who uses it and where, so you must understand people before designing.

## The Four Activities of UX Design

**Definition:** Benyon's process has four activities — **understanding, design, envisionment and evaluation** — arranged around **evaluation at the centre**. You can start anywhere and move in any order, but every step is evaluated.

| Activity | Purpose | Typical outputs |
|---|---|---|
| **Understanding** | What do people need? What are the requirements? | PACT analysis, stories, personas, requirements (FR/NFR) |
| **Design** | **Conceptual** design (what the system does, its objects and actions) and **physical** design (how it looks and behaves) | Conceptual model, metaphor, design language, use cases |
| **Envisionment** | Make ideas visible and concrete | Sketches, storyboards, concrete scenarios, wireframes, prototypes |
| **Evaluation** | Check designs with experts and users | Heuristic evaluation, usability tests, experiments |

**Why evaluation is central:** every representation (requirement, sketch, prototype) is checked before moving on, so problems are found when they are cheap to fix.

**In conclusion:** the process is **iterative**, not a waterfall — you loop until the design satisfies people and the business.

## ISO 9241-210: Human-Centred Design for Interactive Systems

**Definition:** an international standard describing the **cyclical** user-centred design process.

**Steps**
1. **Identify need** for human-centred design (involve users).
2. **Specify the context of use** → PACT analysis: who, which tasks, under what conditions.
3. **Specify requirements** → business and user goals; models such as use cases, rich pictures, user stories.
4. **Produce design solutions** → develop and prototype alternatives.
5. **Evaluate designs** → test with users against usability and goals.
6. **System satisfies usability and business goals → success.** Otherwise loop back to 2, 3 or 4.

**In conclusion:** ISO 9241-210 is the formal version of "understand → design → evaluate → repeat".

## Personas

**Definition:** **personas** are concrete, **fictional but research-based** profiles of the different types (archetypes) of people a system is designed for. Introduced by **Alan Cooper** (late 1990s) and linked to his **goal-directed design**.

**What a persona must have**
- A **name** and photo, age, occupation, location.
- **Background**: skills, attitudes, technology experience.
- **Goals and aspirations** (the most important part — personas want to *achieve* things).
- Pain points / frustrations, typical day, valued features.

**Why use personas**
- ✅ Designers are **not designing for themselves**; personas let them "put themselves in other people's shoes".
- ✅ Turn "the user" into specific people, so features are judged against **real goals**: *Will it meet our personas' goals? Is it important enough to be worth the cost?*
- ✅ A shared reference for the whole team (marketing, QA, documentation, sales).
- Build **several** personas — e.g. the Robert Louis Stevenson website had a German schoolteacher, a UK lecturer, a child in Africa and a US enthusiast.

**Disadvantages**
- ❌ Only as good as the research behind them; invented personas lead to biased designs.
- ❌ Too many personas dilute focus; stereotypes are a risk.

**System persona:** a persona for the *system itself* — its personality, tone and voice (e.g. the **Mycroft** voice assistant: friendly, helpful, concise). Useful for chatbots and voice UIs.

**Example (slides):** *Ali, 35, project manager, tech-savvy but always multitasking. Wants quick, reliable tools because he has little time during work hours.*

**How to create one (usability.gov)**
1. Research real users (interviews, surveys, observation).
2. Find patterns and group users by goals and behaviour.
3. Write one persona per group, with goals and scenarios.
4. Validate with stakeholders and keep updating.

**In conclusion:** a persona's **goals and pain points** must drive design decisions — otherwise it is just a nice character sketch.

## Worked Example: Persona for Microsoft Teams

*Sample answer using the exam template.*

**Persona for Microsoft Teams App**

- **Name:** Fatima Al-Mansouri
- **Age:** 29
- **Occupation:** Marketing coordinator at a mid-size retail company
- **Location:** Abu Dhabi, UAE (works hybrid: 3 days office, 2 days home)

**Background:**
Fatima has a bachelor's degree in business and five years of work experience. She is comfortable with smartphones and Office apps but is not a "power user". She coordinates campaigns with designers, an external agency and the sales team, so most of her day is meetings and quick messages. She speaks Arabic and English and often joins calls from her phone while travelling between sites. She feels overwhelmed by notifications from several channels and sometimes misses important messages.

**Daily Routine:**
- **Morning:** Checks Teams on her phone at 7:30 for urgent chats while having breakfast; reviews the calendar for the day.
- **Work Hours:** 4–6 meetings a day (Teams video calls), shares files with the agency, chats in 8 team channels, edits Word/PowerPoint files together with colleagues.
- **Evening:** Mutes notifications at 7 pm but sometimes checks one channel when a campaign is launching.

**Goals:**
- Find the latest version of a file and the decision made in a chat **within one minute**.
- Join meetings in one tap from any device with reliable audio.
- Keep work and personal time separate.

**Pain Points:**
- Too many notifications; important @mentions get lost.
- Hard to find old messages and files across channels.
- Poor call quality on mobile data; app is slow to open.
- Confusing difference between chats, channels and meeting chats.

**Key Features Valued in the Microsoft Teams App:**
- One-tap **Join** from the calendar and meeting reminders.
- **Search** and the **Files** tab; co-editing Office files inside Teams.
- **Notification settings**, quiet hours and @mention highlighting.
- Meeting recording with automatic transcripts and translated captions (Arabic/English).

**Why this scores well:** every pain point links to a goal and a valued feature; details are specific (times, numbers, locations).

## Scenarios

**Definition:** **scenarios** are **stories about people undertaking activities in contexts using technologies** — PACT in narrative form. Scenario-based design is a core 21st-century approach.

**Uses of scenarios at different stages**
- **Understanding** current practice and its problems.
- **Generating and testing ideas** (envisionment).
- **Documenting and communicating** ideas to others.
- **Evaluating** designs, and as **use cases** in the formal specification.

**The four types**

| Type | Level | Contains | Used for |
|---|---|---|---|
| **Story** | Real, rich | Real-world experiences, feelings, context, problems — told by real people | Understanding |
| **Conceptual scenario** | Abstract | What happens, **no technology details**; generalises many stories | Generating ideas, requirements |
| **Concrete scenario** | Specific | A conceptual scenario + **design decisions**: technology, interface, interaction details | Envisionment, prototyping, evaluation |
| **Use case** | Formal | Actor, steps, alternatives; what people do and what the system does | Specification for programmers |

**How they relate**
- **Many stories → a few conceptual scenarios** (designers *abstract* from details).
- **One conceptual scenario → many concrete scenarios** (one per design option).
- **Several concrete scenarios → one use case** (designers *formalise*).

**Documenting scenarios (structure)**
- Give each scenario an **ID, title, type and overview** describing People, Activities, Context and Technology.
- Record **history/authorship**, how it **generalises**, and the **rationale**.
- **Number each paragraph** (P1, P2 …) and add **endnotes** [1], [2] where design issues or **claims** are raised.
- Collect examples of relevant data and media.

**Example: Scenario MP3/01 "How does that song go again?" (slides)**
- **Overview:** P = single female, computer literate, works at home; A = searching for MP3 tracks; C = apartment, HIC (Home Information Centre) in the kitchen next to the study; T = HIC and a PC.
- **P1–P2:** Anne, a freelance journalist, can't remember song lyrics; takes a coffee break and checks the HIC for messages [1], then realises its MP3 player [2] can help.
- **P3–P4:** selects *play* on the Actions Bar [5] → *MP3 search* → Rolodex interface; types the track name [7]; HIC finds it and asks if she wants to play it [8]; she touches the screen [9].
- **P5–P7:** increases volume [10], leaves the HIC on [11], later replays the song, then switches to TV [12].
- **Endnotes raise design questions:** competing screen objects [1], file management [4], other input modalities such as stylus or voice [7], how results are listed and selected by touch [8], auto-adjusting volume to background noise [10], screen saver [11], what happens to MP3 controls when TV is on [12].

**In conclusion:** stories describe the real world, conceptual scenarios abstract it, concrete scenarios design it, and use cases formalise it.

## Worked Example: The Four Scenario Types for CampusEats "Reorder Meal"

*Sample solution for a Q6-style question.*

**1. Story** — *Mariam, a second-year IT student, has 15 minutes between two lectures. Every Tuesday she eats the same chicken wrap. Last week she queued for 12 minutes, had to shout her order over the noise and arrived late to class with her food still in her hand. "If I could just order my usual from the lecture hall, I'd never be late again," she said.*

**2. Conceptual scenario** — *A student who often eats the same meal wants to order it again quickly before arriving at the cafeteria. They choose a previous order, confirm it, pay and are told when the meal is ready to collect.* (No devices, buttons or screens are named.)

**3. Concrete scenario** — *At 11:50 Mariam opens the CampusEats app on her iPhone. The Home screen shows a "Your usuals" card with "Chicken wrap + water, AED 18". She taps **Reorder**, the order summary appears with pickup time "12:05", and she pays with Apple Pay using Face ID. A progress bar shows "Received → Preparing → Ready". At 12:03 her phone vibrates with "Order #A214 is ready at Counter 2". She shows the QR code at the counter and collects her food in 30 seconds.*

**4. Use case** — *"Reorder meal"*

| Field | Content |
|---|---|
| **Use case** | Reorder meal |
| **Actors** | Student or Staff (primary); Payment gateway (secondary) |
| **Preconditions** | User is logged in and has at least one previous order |
| **Main flow** | 1. User opens *Order history* or *Your usuals*. 2. System lists previous orders. 3. User selects an order and taps *Reorder*. 4. System checks item availability and shows the summary and pickup time. 5. User confirms. 6. **«include» Make payment**: system sends the amount to the payment gateway. 7. Gateway confirms payment. 8. System shows order number and status *Received*. |
| **Alternative flows** | 4a. An item is sold out → system offers similar items or removal. 5a. User taps *Apply discount code* (**«extend»**) → system validates and updates the total. 7a. Payment declined → system shows the reason and lets the user retry or change method. |
| **Postconditions** | Order is placed and paid; cafeteria worker sees it on the orders screen |

**Reading the use case diagram**
- **Actors** (stick figures) sit **outside** the system boundary: Student or Staff, Cafeteria worker, Manager; the **Payment gateway** is an external system actor.
- **«include»** (Place order → Make payment): the included use case **always** happens as part of the base one.
- **«extend»** (Apply discount code → Place order): the extending use case is **optional** and adds behaviour under a condition. The arrow points **to the base** use case.

**In conclusion:** check that your story has emotion and a real problem, your conceptual scenario has **no technology**, your concrete scenario has **specific UI details**, and your use case has numbered steps and alternatives.

## Self-test

<details><summary>Name Benyon's four design activities and say which is at the centre.</summary>

Understanding, design, envisionment and evaluation; **evaluation** is at the centre.

</details>

<details><summary>List the steps of ISO 9241-210.</summary>

Identify the need for HCD → specify context of use → specify requirements → produce design solutions → evaluate designs → (repeat until) the system satisfies usability and business goals.

</details>

<details><summary>Who introduced personas and what is their most important part?</summary>

Alan Cooper (late 1990s, goal-directed design). Their **goals** and aspirations.

</details>

<details><summary>Compare a conceptual and a concrete scenario.</summary>

A conceptual scenario is abstract and contains no technology or interface details; it generalises many stories. A concrete scenario adds specific design decisions (devices, screens, buttons) and is used for envisionment and evaluation. One conceptual scenario can lead to many concrete ones.

</details>

<details><summary>How many of each scenario type relate to each other?</summary>

Many stories → few conceptual scenarios → many concrete scenarios → several concrete scenarios become one use case.

</details>

<details><summary>What is the difference between «include» and «extend»?</summary>

«include» = always performed as part of the base use case (Place order always includes Make payment). «extend» = optional behaviour added under a condition (Apply discount code extends Place order).

</details>

<details><summary>Why number paragraphs and add endnotes in a scenario?</summary>

For easy reference and to record design issues and claims that arise while writing the scenario.

</details>
