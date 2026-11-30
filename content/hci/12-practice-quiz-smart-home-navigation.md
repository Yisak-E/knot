---
title: "Practice Quiz: Smart Home App and Campus Navigation App (Model Answers)"
summary: Model answers for a likely quiz — define envisionment, prototyping, persona, storyboard and cognitive walkthrough; conceptual design; how sketches and storyboards help compare two designs; a smart home app case (PACT, persona, user stories and how to evaluate them, conceptual vs concrete model); a university navigation app with announcements; and the extra questions most likely to appear with them.
tags: [practice-quiz, smart-home, campus-navigation, persona, user-stories, conceptual-model, storyboard, cognitive-walkthrough]
sort: 12
---

*Sample solutions written for revision. Course terms come from the slides; the two cases are worked examples. Conceptual design is not in the uploaded slides, so that answer follows Benyon's textbook.*

## Part 2: Definitions

**Envisionment**
- **Definition:** making design ideas **visible** — turning thoughts into stories, sketches, storyboards, mood boards, wireframes and prototypes so they can be **generated, communicated and evaluated**.
- Example: sketching three layouts for a smart home dashboard on paper.

**Prototyping**
- **Definition:** a **prototype** is a **concrete but partial representation or implementation** of a design that people can **interact with**; it is used to test ideas with users. Lo-fi (paper) early, hi-fi (software) later.
- Example: a clickable Figma version of the dashboard where "Lights off" really changes the screen.

**Envisionment vs prototyping (if asked to compare)**

| | Envisionment | Prototyping |
|---|---|---|
| Scope | All ways of making ideas visible | One envisionment technique |
| Interactive? | Not necessarily (sketch, mood board) | **Yes** — something happens when you "press" |
| Purpose | Generate and communicate ideas | Test and evaluate ideas with users |

**Persona**
- **Definition:** a **fictional but research-based** description of an archetypal user — name, age, job, background, **goals**, frustrations and a typical day — used so designers design for real people, not themselves (Alan Cooper).
- Example: "Sara, 34, working mother who wants to check the house is locked from the office."

**Storyboard**
- **Definition:** a **comic-strip sequence of sketches** showing the **key moments of an interaction in its context**, with short captions; it shows the **flow** of the experience and is usually based on a concrete scenario.
- Types: traditional, scored, text-only, narrative (5 scenes).

**Cognitive walkthrough**
- **Definition:** an **expert-based evaluation** in which an evaluator **walks through a specific task step by step**, checking whether a **first-time user** could work out what to do at each step. Focus = **learnability**.
- **Needs:** a prototype or description, a task, the correct action sequence, and a user profile.
- **At each step ask (classic four questions):**
  1. Will the user be trying to achieve the right effect (the correct goal)?
  2. Will the user **notice** that the correct action is available?
  3. Will the user **know** the action will achieve what they want?
  4. After the action, will the user **understand the feedback**?
- Slides' wording: what impact does the interaction have, which cognitive processes are required, what learning problems may occur?
- Each "no" = a **failure story** → a usability problem to fix.

## Part 3: Conceptual Design

**Definition:** **conceptual design** decides **what** the system will do and how it is organised **in the abstract** — its **objects, their attributes, the actions on them and their relationships** — without any decisions about screens, colours or devices. The result is a **conceptual model**.

**How it is done**
1. Start from **conceptual scenarios** (no technology).
2. List **objects** (nouns) and **actions** (verbs) from the scenarios (object–action analysis).
3. Group them and draw relationships → the conceptual model.
4. Choose a **metaphor** if useful (e.g. "rooms in a house").

**Example (smart home):** objects = Home, Room, Device, Scene, Schedule, User; actions = turn on/off, set level, group into a scene, schedule, share access. A Home has many Rooms; a Room has many Devices; a Scene controls many Devices.

**Conceptual vs physical (concrete) design**

| | Conceptual | Physical / concrete |
|---|---|---|
| Question | **What** does it do? | **How** does it look and behave? |
| Content | Objects, actions, relationships, metaphor | Screens, buttons, gestures, colours, devices |
| Example | "A user can switch off all devices in a room" | "Long-press the Living Room card; a 'All off' button appears" |

**In conclusion:** get the concepts right first; one conceptual model can have many physical designs.

## Part 3: How Sketches and Storyboards Help Evaluate Two Designs

**Situation:** the team has two designs, e.g. **Design A** — the user turns lights off manually from a room dashboard; **Design B** — the app turns lights off automatically when the user's phone leaves home (geofence) and sends a notification.

**How sketches help**
- ✅ **Cheap and fast** → both designs can be drawn in minutes and thrown away; no commitment to either.
- ✅ **Side-by-side comparison** of screens: number of steps, what is visible, clutter.
- ✅ **Ambiguity invites feedback**: users and team suggest changes instead of judging polish.
- ✅ Designers can apply **design principles / heuristics** to each sketch (visibility, feedback, control).

**How storyboards help**
- ✅ Show the **whole flow in context** (person leaves home → phone in pocket → notification) → evaluate how each design fits real **PACT** situations.
- ✅ Reveal **problems in the sequence**: missing feedback, dead ends, too many steps, moments of confusion.
- ✅ Can be **walked through with users** (or used in a cognitive walkthrough) to get early reactions and choose a design.
- ✅ Communicate both options clearly to the team and client.

**Example comparison from storyboards**

| Scene | Design A (manual) | Design B (automatic) |
|---|---|---|
| 1. Sara leaves home | Remembers at the bus stop that lights are on | Phone detects she has left |
| 2. Action | Opens app → Living room → taps "All off" (3 steps) | No action needed |
| 3. Feedback | Lights icon turns grey | Notification "3 lights turned off. Undo?" |
| Problems found | Relies on memory (recall) | Loss of control; false trigger if phone battery dies |

**Conclusion of the comparison:** storyboards show B is faster but weaker in **control** → combine: automatic off **with an Undo** in the notification.

**In conclusion:** sketches compare screens; storyboards compare whole experiences in context — both are cheap ways to evaluate before building.

## Case A: Smart Home App — PACT

*Case: a smart home app lets a household control lights, air conditioning, door lock and cameras, create scenes ("Good night") and schedules, and get alerts.*

**People**
- Primary: homeowners/parents (25–55) of varied tech skill; teenagers; elderly relatives (low vision, less tech confidence).
- Secondary: guests, house cleaners or drivers given temporary access; installer/technician.
- Stakeholders: device manufacturers, internet provider, security company.
- Usage: frequent daily use for lights/AC; rare use for setup; discretionary.

**Activities**
- Purpose: control and monitor the home easily, save energy, feel safe.
- Temporal: frequent short tasks (lights, AC); peaks morning and night; **interrupted** (done while cooking or leaving); response must be < 1 s for a light switch.
- Cooperation: several family members share devices → conflicts (two people set different temperatures).
- Complexity: simple control is well-defined; creating scenes/schedules is more complex.
- **Safety-critical**: door lock, gas/smoke alerts, cameras → confirmations and clear status.
- Data/media: device states, temperatures, live camera video, notifications.

**Contexts**
- Physical: at home (dark bedroom at night, hands full) and away (office, car — must not distract the driver).
- Social: shared family control, privacy of camera feeds, guests.
- Organisational: building rules, service contracts, data privacy laws.

**Technologies**
- Input: touchscreen app, **voice** (Alexa/Siri), widgets, wall panel.
- Output: device status, notifications, live video, sounds/vibration.
- Communication: Wi-Fi, Bluetooth, Zigbee hub, 4G/5G when away; must work offline at home.
- Content: up-to-date device status, energy-use history, event log.

## Case A: Persona

- **Name:** Sara Al-Hammadi · **Age:** 34 · **Occupation:** HR manager · **Location:** Abu Dhabi, villa with husband, two children (6 and 10) and her mother.
- **Background:** Sara uses her phone for banking and shopping but is not technical. The family installed smart lights, AC, a smart lock and two cameras last year. Her husband set them up; she finds the app confusing and often calls him. Her mother has weak eyesight and cannot read small icons.
- **Daily routine — Morning:** leaves at 7:15 with the children, often unsure if the door is locked and lights are off. **Work hours:** checks the camera when the children come home at 14:00; cools the house before she returns. **Evening:** puts the children to bed at 20:30, wants all downstairs lights off and the door locked with one action.
- **Goals:** know in **one glance** that the house is safe; switch everything off with one tap; let her mother control her own room easily.
- **Pain points:** too many screens to find one device; no clear "locked/unlocked" status; notifications for every small event; small text.
- **Key features valued:** home status summary ("All locked, 2 lights on"); "Leaving home" and "Good night" scenes; large-text mode and voice control; alerts only for important events.

## Case A: User Stories and How to Evaluate Them

**User stories (agile format: As a … I want … so that …)**
1. As a **parent**, I want to see on one screen whether the door is locked and which lights are on, **so that** I know the house is safe when I leave.
2. As a **parent**, I want to run a "Good night" scene with one tap, **so that** all downstairs lights turn off and the door locks.
3. As an **elderly user**, I want large buttons and voice control for my room, **so that** I can control lights without reading small icons.
4. As a **parent**, I want to give the cleaner temporary access to the door lock, **so that** I don't have to share my code.

**Acceptance criteria (story 2)**
- Given the "Good night" scene exists, when Sara taps it, then all chosen lights turn off and the lock closes within 3 seconds.
- The app shows "Good night done: 5 lights off, door locked" (feedback).
- If a device fails (e.g. lock offline), the app says which one and offers Retry.

**Evaluating the user stories (INVEST checklist)**

| Criterion | Question | Story 2 |
|---|---|---|
| **I**ndependent | Can it be built alone? | ✅ Yes |
| **N**egotiable | Is it a goal, not a fixed design? | ✅ Says what, not which button |
| **V**aluable | Does it help a real user goal? | ✅ Safety + convenience (persona goal) |
| **E**stimable | Can developers size it? | ✅ Clear scope |
| **S**mall | Fits in one iteration? | ✅ |
| **T**estable | Can we check it is done? | ✅ Acceptance criteria above |

- ❌ A **bad** story: "As a user, I want a good app" — not valuable to a specific persona, not testable.

**Evaluating the design that implements the stories**
- **Cognitive walkthrough** of "run Good night scene" with Sara's mother as the user profile (learnability).
- **Heuristic evaluation**: H1 status of lock/lights visible? H3 Undo for scenes? H5 confirm before unlocking the door? H9 clear message when a device is offline?
- **Usability test / experiment:** IV = scene button on Home vs inside Scenes menu; DV = time to run scene, errors; within-subjects, counterbalanced; paired t-test.

## Case A: Conceptual Model and Concrete Model

**Conceptual model (what — no technology)**

| Object | Attributes | Actions |
|---|---|---|
| Home | Name, members, mode (home/away/night) | Change mode, view status |
| Room | Name, devices | View, switch all off |
| Device | Type, state (on/off, level), room | Turn on/off, set level, view status |
| Scene | Name, device settings | Create, edit, run |
| Schedule | Time, days, scene | Create, enable/disable |
| Member | Name, role (owner/guest), access period | Invite, remove, limit access |
| Alert | Type, time, device | Notify, view, dismiss |

**Relationships:** a Home has many Rooms and Members; a Room has many Devices; a Scene sets many Devices; a Schedule runs a Scene.

**Conceptual scenario:** *A parent preparing for bed wants the house to be secure. They choose a saved routine that turns off downstairs lights and locks the door, and are told that it worked.*

**Concrete model / concrete scenario (how — specific design)**

*At 20:45 Sara opens the SmartNest app. The Home screen shows a green banner "Door unlocked · 4 lights on" and three large scene buttons: Leaving, Good night, Movie. She taps **Good night**. A progress ring fills for 2 seconds, then the banner turns blue: "Good night done — 4 lights off, door locked" with an **Undo** link. Her phone vibrates once.*

**In conclusion:** the conceptual model lists the things and actions; the concrete scenario commits to screens, buttons, wording and feedback.

## Case B: University Smart Navigation App with Announcements

*Case: a campus app helps students and visitors find buildings, rooms and services with indoor/outdoor directions, and pushes announcements (room changes, cancelled classes, events, emergencies).*

**PACT (summary)**
- **People:** new students and visitors (don't know campus), existing students, staff, wheelchair users and visually impaired users, international students (Arabic/English); admin staff who post announcements.
- **Activities:** find a room fast before class (time pressure, peaks at class change), follow directions while walking (interrupted, one hand), read announcements; **emergency announcements are safety-critical**.
- **Contexts:** outdoors in sun and heat, crowded corridors, weak GPS indoors, noisy halls; university rules on who can post announcements.
- **Technologies:** phone GPS + indoor beacons/QR codes, map, AR arrows, push notifications, accessibility (VoiceOver, step-free routes), Wi-Fi/4G.

**Persona:** *Lina Haddad, 18, first-year Business student from Jordan, living in the dorms. Background: first time on a large campus, confident with phones, reads English well but prefers Arabic labels. Morning: checks the timetable at 7:30, 9:00 class in a building she has never visited. Work hours: 4 classes in 3 buildings, 10 minutes between some. Evening: club events. Goals: reach any room in under 10 minutes without asking; hear about room changes before walking to the old room. Pain points: building names don't match signs, indoor maps missing, announcements buried in email. Valued features: "Navigate to my next class" button, room-change alerts linked to directions, Arabic/English switch.*

**User stories**
- As a **new student**, I want directions to my next class from my timetable, so that I arrive on time.
- As a **student**, I want to be notified when my class room changes, with a "Navigate" button, so that I go to the right place.
- As a **wheelchair user**, I want step-free routes, so that I avoid stairs.
- As an **admin**, I want to send an announcement to one course or the whole campus, so that only affected people are notified.

**Story (real experience)**
*Lina ran across campus to Building 5, Room 214, only to find a note on the door: "Class moved to B2-110". The email had been sent at 7:50 but she hadn't checked it. She arrived 15 minutes late and missed the quiz instructions.*

**Conceptual scenario**
*A student is told that their next class has moved to another room. They accept directions to the new room and are guided there, arriving on time.*

**Concrete scenario**
*At 8:40 Lina's phone shows a push notification: "ITE 409 moved: B5-214 → B2-110 (9:00)". She taps **Navigate**. The map opens with a blue walking route, "6 min, step-free". At the entrance of Building 2 the app switches to indoor mode using beacons and shows "Take the lift to floor 1, turn left". She arrives at 8:52; the app says "You have arrived — B2-110".*

**Use case: Receive room-change announcement**

| Field | Content |
|---|---|
| Actors | Student (primary); Admin (posts announcement); Timetable system |
| Preconditions | Student is logged in and enrolled in the course; notifications allowed |
| Main flow | 1. Admin posts a room change for a course. 2. System finds enrolled students. 3. System sends push notification. 4. Student opens it. 5. System shows old and new room and a Navigate button. 6. Student taps Navigate → **«include» Get directions**. |
| Alternative flows | 3a. Notifications off → announcement appears in the in-app inbox. 6a. Student taps "Remind me later" (**«extend»**). |
| Postconditions | Student has read the announcement; timetable shows the new room |

**Evaluation ideas**
- **Heuristic evaluation**: H1 (show "you are here" and distance), H2 (room names match the signs), H5 (prevent going to the old room), H8 (announcements not flooding the screen).
- **Experiment**: IV = announcement with Navigate button vs plain text announcement; DV = time to reach the new room, wrong-room visits; 20 first-year students, within-subjects, counterbalanced with two different rooms; paired t-test (time), Wilcoxon (satisfaction).
- **Field study** on campus at class change (context matters: crowds, sun, weak GPS).

## Other Questions Likely to Come With This Quiz

| Question | Short model answer |
|---|---|
| Sketch vs storyboard? | A sketch shows **one screen/idea**; a storyboard is a **sequence** of sketches showing the flow of an interaction in context. |
| Storyboard vs scenario? | A scenario is a **written story**; a storyboard **draws** the key moments of that scenario. |
| User story vs scenario vs use case? | User story = one-line need (As a… I want… so that…); scenario = narrative of PACT; use case = formal steps of actor and system with alternatives. |
| Persona vs real user? | A persona is a fictional archetype built from research on many real users. |
| Conceptual model vs mental model? | Conceptual model = the designer's abstract description of the system; mental model = what the user believes about how it works. Good design makes them match. |
| Cognitive walkthrough vs heuristic evaluation? | CW: task-based, step by step, learnability for new users. HE: whole interface checked against 10 heuristics by 3–5 experts. |
| Why use a Wizard of Oz prototype for a smart home voice assistant? | Speech/AI is hard to build; a hidden person can play the system to test commands and wording early. |
| Lo-fi or hi-fi first for the navigation app? | Lo-fi (paper map screens, storyboards) first to test flow cheaply; hi-fi later for timing and look. |
| What is a mood board for the smart home app? | A collage of images, colours and textures (calm, warm, safe) to agree on look and feel. |
| What does a navigation map reveal? | Orphan screens, dead ends, routes that are too long. |
| Which design principles matter most for a smart home app? | Visibility (device status), feedback, control and recovery (Undo), constraints (confirm before unlocking). |
| Which PACT activity characteristic is most important for emergency announcements? | Safety-critical + response time: must be immediate, loud/vibrating, and clear. |
