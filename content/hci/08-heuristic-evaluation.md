---
title: "Week 10 — Heuristic Evaluation and Nielsen's Ten Heuristics"
summary: What heuristic evaluation is (expert, discount inspection), how many evaluators and how to run it, Nielsen's ten heuristics each with meaning, good and bad examples, severity ratings and the Heuristic Evaluation Workbook format, plus a fully worked exam answer evaluating the Microsoft Word Home screen.
tags: [week-10, heuristic-evaluation, nielsen, usability-inspection, severity, ms-word]
sort: 8
---

*Week 10 slides (Heuristic Evaluation) with Nielsen's "How to Conduct a Heuristic Evaluation" and his Heuristic Evaluation Workbook. This is Q4 (5 marks).*

## What Is Heuristic Evaluation?

**Definition:** **heuristic evaluation (HE)** is an **expert-based usability inspection** method: evaluators systematically examine an interface and judge whether it complies with recognised usability principles (**heuristics**). Proposed by **Nielsen and Molich**.

**Key features**
- Relies on the **evaluator's judgement**, not on testing with users.
- A **"discount" usability method**: cheap and fast. One case study: inspection cost **$10,500**, benefit **$500,000** → about **48 ×** return (Nielsen, 1994).
- It "**debugs**" the design.

**Advantages and disadvantages**
- ✅ Cheap, quick, usable early (even on paper prototypes), no users or lab needed.
- ✅ Finds many problems, including minor ones, and points to the violated principle.
- ❌ Depends on evaluators' skill; single evaluators miss most problems.
- ❌ May report **false alarms** and miss problems real users meet (no real context or tasks).

**In conclusion:** HE is the fastest way to find usability problems, but it complements — it does not replace — testing with users.

## How to Conduct a Heuristic Evaluation

**How many evaluators?**
- A single evaluator finds only about **35 %** of problems (averaged over six projects).
- Different evaluators find **different** problems, so aggregate several: Nielsen recommends **3–5, optimum about 4**.
- Trained evaluators are better: about **22 % vs 41 % vs 60 %** of problems found by novice, usability-expert and "double expert" (usability + domain) evaluators.

**Procedure**
1. **Brief** evaluators (domain, users, optional **task scenarios**).
2. **Each evaluator inspects alone** (independence), going through the interface **at least twice**: first for flow, then element by element against the heuristics.
3. The designer may **answer evaluators' questions**.
4. Record each problem: **where**, **which heuristic**, **why** it is a problem.
5. **Aggregate** the lists in a debrief.
6. Rate the **severity** of each problem.
7. Propose **fixes** (redesign recommendations).

**Result:** a list of problems, the guidelines violated, severity and proposed fixes.

**Severity rating (0–4)** — combines frequency, impact and persistence.

| Rating | Meaning |
|---|---|
| 0 | Not a usability problem |
| 1 | Cosmetic — fix if time allows |
| 2 | Minor — low priority |
| 3 | Major — important, high priority |
| 4 | Catastrophe — must fix before release |

- Guidelines last: Nielsen re-checked 60 guidelines from 1986 in 2005 and found **90 % still valid**; only 2 were wrong.

**In conclusion:** several independent evaluators + severity ratings + concrete fixes = a useful HE report.

## Nielsen's Ten Heuristics

| # | Heuristic | One-line meaning |
|---|---|---|
| H1 | Visibility of system status | Keep users informed with timely feedback |
| H2 | Match between system and the real world | Speak the users' language; familiar metaphors and order |
| H3 | User control and freedom | Clearly marked exits: cancel, undo, redo |
| H4 | Consistency and standards | Same words and actions mean the same thing; follow platform conventions |
| H5 | Error prevention | Stop errors happening in the first place |
| H6 | Recognition rather than recall | Make options visible; don't make users remember |
| H7 | Flexibility and efficiency of use | Shortcuts and accelerators for experts; customisation |
| H8 | Aesthetic and minimalist design | No irrelevant information; good visual design |
| H9 | Help users recognise, diagnose and recover from errors | Plain-language error messages that suggest a fix |
| H10 | Help and documentation | Easy to search, task-focused help if needed |

**Memory trick:** **V**isibility, **M**atch, **C**ontrol, **C**onsistency, **E**rror prevention, **R**ecognition, **F**lexibility, **A**esthetic, **E**rror recovery, **H**elp — "**V**ery **M**any **C**ats **C**an **E**at **R**aw **F**ish **A**nd **E**at **H**am".

## H1–H3 in Detail

**H1. Visibility of system status (Show system status)**
- Tell users **where they are** (which page, which step) and **what the system is doing** and how it interpreted their input.
- Feedback depends on **response time**: < 1 s → just show the outcome; ~1 s → show that activity is underway; ≫ 1 s → show **fractional progress** and time left.
- Show: **time**, **space** (Gmail storage used), **change** (TextEdit's "Edited" in the title), **action**, **next steps** (Amazon's checkout steps), **completion** (HandBrake "Encode done").
- ❌ "Really ungroup?" with no hint that associated behaviour will be lost.

**H2. Match between system and the real world (familiar metaphors and language)**
- User's terms, not computer jargon; from the user's perspective: "You have bought…" not "We have sold you…".
- Error messages refer to **user objects**; allow full-length names.
- ❌ "Hit any key to continue" (which key is "any"?). ✅ Familiar metaphors (a calendar picker that looks like a calendar), familiar categories.

**H3. User control and freedom (don't let users get stuck)**
- Easy to **abort** (Cancel buttons — cancel an order, cancel profile changes) and easy to **undo/redo**.
- Web issue: what does the **Back** button do mid-transaction?
- ❌ No way to get out of editing a text field.

## H4–H6 in Detail

**H4. Consistency and standards**
- The **same command always has the same effect**; same location for information, names of commands; consistent size, colour, wording, sequencing.
- Follow **platform/industry standards** (Ctrl+C = Copy; links coloured as links; templates, CSS, style guides).
- ❌ Naming "F#1.C#1" in one place and "F#1", "C#1" in another; unclear choices like "Repair" vs "Reinstall" licence buttons.

**H5. Error prevention**
- **Selection rather than entry** (Expedia asks which Columbus you mean); **grey out or remove illegal choices**; **auto-fill**; **confirmation** for dangerous actions.
- **Avoid modes** (same action, different results) or make them **visible** — typing "daytime" into a mail program where "d" deleted a message.

**H6. Recognition rather than recall**
- Make objects, actions and options **visible** — see and pick, don't generate.
- STM = 7 ± 2 items, lasting 30 s – 2 min unless interrupted.
- Menus (short) rather than typing; auto-fill; prompts that show **format and limits** (e.g. "DD/MM/YYYY"); don't make users retype; generic rules (cut/paste).

## H7–H10 in Detail

**H7. Flexibility and efficiency of use**
- **Shortcuts** for experts (command keys), jump directly to a location, **reuse** previously entered information, good **default values**, customisation.

**H8. Aesthetic and minimalist design**
- Good graphic design: direct attention, group related objects (alignment), balance and **white space**, **few fonts and colours (5–7 colours)**, good contrast; remember **8 % of men are colour-blind**.
- **"Less is more"**: if it's hard to explain, redesign; concise language; fewer options reduce planning time and confusion.

**H9. Help users recognise, diagnose and recover from errors**
- Clear language, **no codes**; be precise (not "syntax error"); say **why** and **how to fix it**.
- Polite, not accusing: **blame the system, not the user** — "Unrecognized command" not "Illegal command"; not "FATAL ERROR"; no humour or snide comments.
- ✅ Good example: travel.yahoo.com told users exactly what to fix.

**H10. Help and documentation**
- Ideally the system is usable without docs ("true walk-up-and-use"); most people read help only the first time or **in a panic**, so it must be **searchable, task-focused, concrete and short**.
- Help is another feature to learn — "if you need help, maybe fix the feature". Iteratively design documentation (SuperBook: answers found in 4.3 min vs 7.6 min before).

**In conclusion:** for each heuristic, know **one meaning + one good example + one violation**.

## Heuristics vs Benyon's Design Principles

| Nielsen heuristic | Related Benyon principle |
|---|---|
| H1 Visibility of system status | Visibility, Feedback |
| H2 Match with real world | Familiarity, Affordance |
| H3 User control and freedom | Control, Recovery |
| H4 Consistency and standards | Consistency |
| H5 Error prevention | Constraints |
| H6 Recognition rather than recall | Visibility (memory load) |
| H7 Flexibility and efficiency | Flexibility |
| H8 Aesthetic and minimalist | Style |
| H9 Error recognition and recovery | Recovery, Conviviality |
| H10 Help and documentation | Navigation (support) |

## Worked Example: MS Word Home Screen

*Sample solution for Q4. Screen: Microsoft Word for Windows, a document open on the Home tab (ribbon with Clipboard, Font, Paragraph, Styles and Editing groups; status bar at the bottom).*

**Heuristic Evaluation Workbook**

| # | Heuristic | Location / problem found | Severity | Recommendation |
|---|---|---|---|---|
| 1 | **H1 Visibility of system status** | When a file is stored only on the local PC, AutoSave is off and the title bar gives little sign that recent changes are unsaved; users discover it only when closing | 3 | Show a clear "Unsaved changes" indicator and last-saved time in the title/status bar |
| 2 | **H6 Recognition rather than recall** | Many ribbon commands are small unlabelled icons (e.g. Change Case "Aa", Clear Formatting, Shading); users must remember them or hover to see tooltips | 2 | Add text labels to less familiar icons or allow a "show labels" option |
| 3 | **H8 Aesthetic and minimalist design** | The Home tab packs 40+ controls; the dense ribbon and full Styles gallery overwhelm novice users | 2 | Offer a simplified ribbon by default with the most common commands; let users expand it |
| 4 | **H4 Consistency and standards** | When a table is selected, two tabs called **"Layout"** appear (page Layout and Table Layout), which confuses users about where an option lives | 2 | Rename the contextual tab "Table Layout" and colour it distinctly |
| 5 | **H5 Error prevention** | Pressing the Insert key switches to Overtype mode and silently overwrites text; the mode is not shown by default | 3 | Disable Overtype by default or show the mode clearly in the status bar |
| 6 | **H9 Recover from errors** | Messages such as "Word experienced an error trying to open the file" give no cause or fix | 3 | Explain the cause (corrupted/locked file) and offer actions: "Open and Repair", "Open read-only" |
| 7 | **H10 Help and documentation** | Help opens in a side pane with generic web articles, not task-specific steps | 1 | Context-sensitive help linked to the selected command, with short steps |

**Positive findings (what Word does well)**
- **H3 User control:** Undo/Redo with a history list; Cancel on every dialogue.
- **H7 Flexibility:** keyboard shortcuts (Ctrl+B, Ctrl+Z), Quick Access Toolbar customisation, Format Painter.
- **H1:** status bar shows page number and **word count** live.
- **H2/H4:** familiar icons (floppy-disk Save, scissors Cut) consistent with other Office apps.

**Exam tips**
- One problem per heuristic: 5 different heuristics for 5 marks.
- Always give **location + why it is a problem + severity + fix**.
- Describe only what is **on the screen in the exam paper**; the examples above are typical but check what is shown.

**In conclusion:** a structured table with specific, located problems and concrete fixes is what earns marks.

## Self-test

<details><summary>Why is HE called a "discount" usability method?</summary>

It is cheap and fast: a few experts inspect the interface without recruiting users or a lab (one case: $10,500 cost, $500,000 benefit, ≈48×).

</details>

<details><summary>How many evaluators does Nielsen recommend and why?</summary>

3–5 (about 4). One evaluator finds only ~35 % of problems, and different evaluators find different problems.

</details>

<details><summary>List Nielsen's ten heuristics.</summary>

Visibility of system status; match with the real world; user control and freedom; consistency and standards; error prevention; recognition rather than recall; flexibility and efficiency of use; aesthetic and minimalist design; help users recognise, diagnose and recover from errors; help and documentation.

</details>

<details><summary>What is the severity scale?</summary>

0 not a problem, 1 cosmetic, 2 minor, 3 major, 4 catastrophe.

</details>

<details><summary>Which heuristic does "Illegal command — FATAL ERROR" violate and how would you fix it?</summary>

H9 (and H2). Use plain, polite language that blames the system, explains the cause and how to fix it: "Command not recognised. Check the spelling or choose from the menu."

</details>

<details><summary>Error prevention vs error recovery?</summary>

Prevention (H5) stops errors happening (constraints, confirmation, greyed-out options, avoid modes). Recovery (H9) helps users understand and fix errors after they happen (clear messages, undo).

</details>
