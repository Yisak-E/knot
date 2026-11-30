---
title: "Mock Final Exam with Model Answers (30 marks)"
summary: A full practice paper in the exact final-exam structure — 16 MCQs, 4 definitions, 3 short essays + 1 comparison, a heuristic evaluation, a PACT + persona case study (campus library room booking) and a scenario + experiment question (clinic check-in kiosk) — with model answers hidden until you click.
tags: [mock-exam, practice, answers, exam-prep]
sort: 12
---

*Practice paper written for revision (not an official past paper). Try each question first, then click to reveal the model answer.*

## Question 1 — MCQs (4 marks, 16 × 0.25)

<details><summary>1. In PACT, the "C" stands for: (a) Computers (b) Contexts (c) Cognition (d) Content</summary>

**(b) Contexts** — physical, social and organisational.

</details>

<details><summary>2. Short-term memory capacity is about: (a) 3 ± 1 (b) 5 ± 2 (c) 7 ± 2 chunks (d) unlimited</summary>

**(c) 7 ± 2 chunks** (Miller, 1956).

</details>

<details><summary>3. Which Gestalt principle explains seeing a dashed circle as a circle? (a) Proximity (b) Similarity (c) Closure (d) Continuity</summary>

**(c) Closure.**

</details>

<details><summary>4. Personas were introduced by: (a) Jakob Nielsen (b) Alan Cooper (c) Don Norman (d) Bill Buxton</summary>

**(b) Alan Cooper**, late 1990s.

</details>

<details><summary>5. Which scenario type contains NO technology details? (a) Story (b) Conceptual scenario (c) Concrete scenario (d) Use case</summary>

**(b) Conceptual scenario.**

</details>

<details><summary>6. A prototype that covers all top-level functions but none in depth is: (a) Vertical (b) Horizontal (c) Full (d) Evolutionary</summary>

**(b) Horizontal.**

</details>

<details><summary>7. A hidden person simulating speech recognition is a: (a) Video prototype (b) Wizard of Oz prototype (c) Storyboard (d) Wireframe</summary>

**(b) Wizard of Oz.**

</details>

<details><summary>8. Nielsen recommends about how many evaluators for heuristic evaluation? (a) 1 (b) 3–5 (c) 10 (d) 20</summary>

**(b) 3–5** (optimum about 4).

</details>

<details><summary>9. "Illegal command" violates mainly: (a) H4 Consistency (b) H9 Help users recover from errors (c) H7 Flexibility (d) H10 Help and documentation</summary>

**(b) H9** — blame the system, use polite, precise language.

</details>

<details><summary>10. Greying out unavailable menu items is an example of: (a) Error prevention / constraints (b) Aesthetic design (c) Help (d) Navigation</summary>

**(a) Error prevention (H5) / Benyon's constraints principle.**

</details>

<details><summary>11. In an experiment, the time taken to complete a task is the: (a) Independent variable (b) Dependent variable (c) Hypothesis (d) Control group</summary>

**(b) Dependent variable.**

</details>

<details><summary>12. Which design risks transfer of learning? (a) Between-subjects (b) Within-subjects (c) Field study (d) Questionnaire</summary>

**(b) Within-subjects** — solve with counterbalancing.

</details>

<details><summary>13. Non-parametric tests: (a) assume normal distribution (b) are more powerful (c) do not assume normal distribution (d) only work with time data</summary>

**(c) Do not assume a normal distribution** (less powerful, more reliable).

</details>

<details><summary>14. Rapid eye movements between points of interest are: (a) Fixations (b) Saccades (c) Scan paths (d) GSR</summary>

**(b) Saccades.**

</details>

<details><summary>15. "The system shall load the menu in under 2 seconds" is a: (a) Functional requirement (b) Non-functional requirement (c) Use case (d) Persona</summary>

**(b) Non-functional requirement** (performance).

</details>

<details><summary>16. Which technique best reveals how users group website content? (a) Card sorting (b) Eye tracking (c) GOMS (d) Mood board</summary>

**(a) Card sorting.**

</details>

## Question 2 — Definitions (4 marks)

<details><summary>Define: (a) Affordance (b) Cognitive walkthrough (c) Mood board (d) Null hypothesis</summary>

- **(a) Affordance:** the properties an object has, or is perceived to have, that suggest how it can be used — e.g. a raised button affords pressing.
- **(b) Cognitive walkthrough:** an expert-based evaluation where an expert steps through a task, asking at each step whether a new user would know what to do, see how to do it and understand the feedback; focuses on learnability.
- **(c) Mood board:** a collage of images, colours, textures and words used to capture and communicate the intended look and feel of a design; "anything goes".
- **(d) Null hypothesis:** the statement that there is no difference between experimental conditions (e.g. "icon style has no effect on selection time"); the experiment aims to reject it.

</details>

## Question 3 — Short Essays (5 marks)

<details><summary>A. (1 mark) Why is evaluation at the centre of the human-centred design process?</summary>

Because every activity — understanding, design and envisionment — produces representations that must be checked with people before moving on. Evaluating early and often finds problems when they are cheap to fix and keeps the design focused on users' needs; the process is iterative (ISO 9241-210 loops until usability and business goals are met).

</details>

<details><summary>B. (1 mark) Explain three of Benyon's design principles that make a system learnable.</summary>

- **Visibility:** users can see what functions exist and what the system is doing (recognition, not recall).
- **Consistency:** the same features look and behave the same, internally and with other systems.
- **Familiarity:** language and symbols users know, or a suitable metaphor.
(Affordance is the fourth: things look like what they do.)

</details>

<details><summary>C. (1 mark) Give two advantages and two disadvantages of questionnaires for requirements gathering.</summary>

✅ Reach many people cheaply; give quantifiable data that can be analysed statistically. ❌ Low response rates (often < 10 %); no chance to clarify misunderstandings or probe further; hard to design well.

</details>

<details><summary>D. (2 marks) Compare low-fidelity and high-fidelity prototypes.</summary>

| Criterion | Lo-fi | Hi-fi |
|---|---|---|
| Material | Paper, cards, Post-its | Software (Figma, Axure, code) |
| Look | Sketchy, not like the final product | Looks and feels like the final product |
| Cost and speed | Cheap, fast, thrown away | More time and effort |
| Stage | Early: explore concepts, structure, navigation | Later: detailed usability testing, client sign-off |
| Changes | Very easy; users can redesign on the spot | Harder; developers reluctant to discard |
| Risk | Hard for users to imagine the final system | Users "believe" it; may suggest unbuildable features |

</details>

## Question 4 — Heuristic Evaluation (5 marks)

**Task:** Using Nielsen's ten heuristics and the Heuristic Evaluation Workbook, evaluate the **Microsoft Word Home screen** shown in the exam paper. Identify five problems, the heuristic violated, the severity (0–4) and a recommendation.

<details><summary>Model answer</summary>

| # | Heuristic | Problem | Sev. | Recommendation |
|---|---|---|---|---|
| 1 | H1 Visibility of system status | Local files: no clear indicator that changes are unsaved | 3 | "Unsaved changes" label and last-saved time in title bar |
| 2 | H6 Recognition vs recall | Unlabelled small icons (Change Case, Clear Formatting) need hover/recall | 2 | Show text labels or a "show labels" option |
| 3 | H8 Aesthetic and minimalist | Very dense ribbon; full Styles gallery overwhelms novices | 2 | Simplified ribbon by default |
| 4 | H4 Consistency and standards | Two "Layout" tabs when a table is selected | 2 | Rename to "Table Layout", distinct colour |
| 5 | H5 Error prevention | Insert key silently switches to Overtype mode | 3 | Disable by default or show the mode in the status bar |

Positive: Undo/Redo (H3), shortcuts and Quick Access Toolbar (H7), live word count (H1). Full explanation: [Heuristic evaluation note](/hci/heuristic-evaluation#worked-example-ms-word-home-screen).

</details>

## Question 5 — Case Study (6 marks)

**Case:** *Your university wants a "StudySpace" app that lets students book library group-study rooms. Students search for a free room by time and size, book it for up to 2 hours, check in with a QR code at the door within 15 minutes (or the booking is released), and invite group members. Librarians manage rooms and see no-shows. The library is busy during exam weeks and many students book from their phones on the bus.*

<details><summary>A. (3 marks) Carry out a PACT analysis.</summary>

**People**
- Undergraduate and postgraduate students (18–35), mostly tech-savvy, different languages; students with disabilities (wheelchair users need accessible rooms; low-vision users need screen-reader support).
- Librarians (manage rooms, handle complaints); IT staff; university management (wants fair use). Group members invited to bookings.
- Usage: discretionary for students, mandatory for librarians; frequent users in exam weeks, occasional users the rest of the year.

**Activities**
- Purpose: find and reserve a suitable room fairly and quickly.
- Temporal: frequent, **peaks** in exam weeks and at the hour; time pressure — check-in within 15 minutes; often interrupted (booking on the bus).
- Cooperation: inviting and coordinating group members.
- Complexity: well-defined (search → book → check in) → step-by-step flow.
- Not safety-critical; errors: double booking, missing check-in → reminders and confirmations.
- Data: room number, capacity, time, member names; media: room photos, QR code.

**Contexts**
- Physical: on a moving bus (one hand, poor signal), noisy library entrance, QR scanning in dim corridors.
- Social: group pressure, fairness between students, embarrassment when a booking is released.
- Organisational: library rules (2-hour limit, no-show penalties), opening hours, university IT login (single sign-on).

**Technologies**
- Input: smartphone touchscreen, camera for QR check-in, web version for laptops.
- Output: room availability grid, push notifications (reminder 10 min before, "booking released"), colour + text status (not colour alone).
- Communication: Wi-Fi/4G/5G, university SSO, calendar integration.
- Content: real-time availability (must be up-to-date), room capacity and facilities (screen, whiteboard, accessibility).

</details>

<details><summary>B. (3 marks) Complete the persona template for one main user.</summary>

- **Name:** Omar Haddad · **Age:** 21 · **Occupation:** third-year Computer Engineering student · **Location:** Al Ain, commutes 40 minutes by bus to campus.
- **Background:** Omar is comfortable with apps and uses his phone for everything. He works on two group projects each semester and is usually the one who books rooms. He works part-time two evenings a week, so his time on campus is limited. He gets stressed during exam weeks when all rooms are taken.
- **Daily routine — Morning:** books a room on the bus at 7:45 before the 9:00 lecture, messages the group. **Work hours:** lectures; meets the group in a study room 12:00–14:00; checks in on arrival. **Evening:** part-time job; checks the app to book a room for the next day.
- **Goals:** book a room for 4 people in under one minute; never lose a booking because he is a few minutes late; easily share the booking with his group.
- **Pain points:** rooms fully booked in exam weeks; forgets to check in and loses the room; poor mobile signal on the bus; no idea which rooms have a screen.
- **Key features valued:** quick "book again" for recurring meetings; check-in reminder notification; invite group via link; filters by size and facilities; offline-saved booking QR code.

</details>

## Question 6 — Small Scenario (6 marks)

**Scenario:** *A health clinic is introducing a self-service check-in kiosk so patients do not have to queue at reception. Patients scan their Emirates ID or enter their phone number, confirm their appointment, and receive a queue number.*

<details><summary>A. (3 marks) Develop a story, a conceptual scenario, a concrete scenario and a use case.</summary>

**Story:** *Aisha, 62, arrived at the clinic 10 minutes early for her diabetes check-up. The reception queue was 12 people long. By the time she reached the desk her appointment time had passed and the receptionist said she had to wait for another slot. "I was here early and still missed it," she said, upset.*

**Conceptual scenario:** *A patient arrives at the clinic, identifies themselves, confirms their appointment and is given a place in the waiting queue without waiting at reception. They are told when it is their turn.* (No technology named.)

**Concrete scenario:** *Aisha walks to the kiosk by the entrance. The 21-inch touchscreen shows large buttons in Arabic and English: "Check in". She inserts her Emirates ID into the card reader. The screen shows "Good morning, Aisha. Appointment: 10:30, Dr. Khan, Room 4. Is this correct?" She taps the green **Yes** button. The kiosk prints a ticket "A017" and the screen says "Please take a seat. Your number will appear on the screen and be called." Two minutes later the waiting-room display shows "A017 → Room 4".*

**Use case: Check in for appointment**

| Field | Content |
|---|---|
| Actors | Patient (primary); Appointment system (secondary) |
| Preconditions | Patient has an appointment today; kiosk is online |
| Main flow | 1. Patient selects language and "Check in". 2. Patient scans Emirates ID. 3. System finds today's appointment and displays details. 4. Patient confirms. 5. System marks patient as arrived and issues queue number. 6. System prints ticket and shows waiting instructions. |
| Alternative flows | 2a. ID not readable → patient enters phone number and receives an SMS code. 3a. No appointment found → system directs patient to reception. 4a. Details wrong → patient taps "No" and is directed to reception. |
| Postconditions | Patient is in the queue; receptionist and doctor see "arrived" status |

</details>

<details><summary>B. (3 marks) Develop an experiment to evaluate this design by filling the table.</summary>

| Factor | Details | Justification |
|---|---|---|
| **Subjects** | 24 adult patients (18–75), mix of ages and tech experience, including older adults; recruited in the clinic waiting area | Representative of real kiosk users, including the older patients most at risk; 24 (12 per order) is enough for statistics |
| **Statistical test** | **Parametric:** paired t-test on check-in time; **non-parametric** Wilcoxon for satisfaction ratings | Time is continuous and roughly normal; ratings are ordinal; within-subjects data are paired |
| **IV** | Check-in method: **Emirates ID scan** vs **phone number entry** | The two identification designs we want to compare |
| **DV** | Time to complete check-in (s); number of errors/requests for help; satisfaction (1–5) | Objective measures of efficiency and effectiveness plus user satisfaction |
| **Hypothesis** | H1: ID scan is faster and causes fewer errors than phone entry. H0: no difference in time or errors between the two methods | Framed in IV and DV; aim to reject H0 at p < 0.05 |
| **Experimental design** | **Within-subjects**, counterbalanced (12 ID→phone, 12 phone→ID) | Every participant tries both, controlling for age and skill differences; counterbalancing cancels learning effects |

</details>

## Marking Checklist

- **Q4:** five different heuristics, each with location, severity and a fix.
- **Q5:** all four PACT headings with case-specific points; every persona field filled; goals ↔ pain points ↔ features linked.
- **Q6 A:** the conceptual scenario has **no technology**; the concrete one has **specific UI details**; the use case has numbered steps and alternatives.
- **Q6 B:** each row has a **detail** and a **justification**.
