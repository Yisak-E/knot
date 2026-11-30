---
title: "Ch 5 — Accessibility, Usability, Acceptability and the 12 Design Principles"
summary: The three goals of good design (accessible, usable, acceptable), then Benyon's twelve design principles grouped as learnable, effective and accommodating — visibility, consistency, familiarity, affordance, navigation, control, feedback, recovery, constraints, flexibility, style, conviviality — with examples and how they apply to Windows, websites, mobiles and ubiquitous computing.
tags: [chapter-5, usability, accessibility, acceptability, design-principles, affordance]
sort: 5
---

*Chapter 5 (Benyon). The design-principles section follows the lecture slides; accessibility, usability and acceptability were not in the uploaded slides, so that part follows the textbook (marked "textbook").*

## Accessibility (textbook)

**Definition:** **accessibility** is about **removing the barriers** that would otherwise exclude some people from using a system at all.

**Barriers to access**

| Barrier | Example |
|---|---|
| **Physical** | Small buttons for people with tremors; screen-only output for blind users |
| **Conceptual** | Jargon, complex mental models |
| **Economic** | Expensive devices or data plans |
| **Cultural** | Wrong metaphors, symbols or language for the culture |
| **Social** | Design assumes a social setting people are not part of |

**How to design for accessibility**
- **Universal design / design for all:** design so the widest range of people can use it (equitable, flexible, simple and intuitive, perceptible information, tolerance for error, low physical effort, appropriate size and space).
- **Inclusive design:** design with excluded groups, not just for them.
- **Guidelines and law:** W3C **WCAG** (alt text, captions, contrast, keyboard access); disability laws in many countries.

**Example:** a voice-over screen reader, captions on videos, and high-contrast mode make an app usable by people with vision or hearing impairments — and also help everyone in bright sun or noisy places.

**In conclusion:** accessibility comes first — a system cannot be usable for someone who cannot access it.

## Usability (textbook)

**Definition:** **usability** is the quality of the interaction — how **efficiently, effectively, safely and easily** people can do their activities. ISO 9241-11: **effectiveness, efficiency and satisfaction** in a specified context of use.

**A highly usable system is**
1. **Efficient** — people do things with the right amount of effort.
2. **Effective** — it has the right functions and content (utility).
3. **Easy to learn** and easy to remember.
4. **Safe** — usable in all contexts, with protection from errors.
5. **High utility** — does what people want.

**How it is measured:** time to complete tasks, number of errors, time to become competent, satisfaction ratings (e.g. SUS questionnaire).

**In conclusion:** usability is about the balance between the four PACT elements: the right technology for these people doing these activities in these contexts.

## Acceptability (textbook)

**Definition:** **acceptability** is about fitting technologies into people's lives — whether people **will** use it, given their context and values.

**Five aspects**

| Aspect | Question | Example |
|---|---|---|
| **Political** | Is it ethical and fair? Does it change power? | Workplace monitoring software |
| **Convenience** | Is it intrusive or annoying? | Too many push notifications |
| **Cultural and social habits** | Does it fit norms? | Phone ringing in a mosque or cinema; speaking to a voice assistant in public |
| **Usefulness** | Does it go beyond usability to be genuinely useful? | A beautiful app nobody needs |
| **Economic** | Is it worth the cost? | Subscription price vs benefit |

**In conclusion:** a system can be accessible and usable and still fail if people find it unacceptable.

## Design Principles and Patterns

**Definition:** **design principles** are generalisable abstractions — the do's and don'ts — derived from theory, experience and common sense. They can be **broad** ("make things visible"), **specific** ("provide clearly marked exits") or **psychological** ("minimise memory load").

**Uses**
- **Guide** the designer during design.
- **Evaluate and critique** prototypes (heuristic evaluation is based on principles).
- Lead to established **patterns**: the *Undo* command, the browser *Back* button, greyed-out menu options.

**The 12 principles grouped by goal**

| Goal | Principles |
|---|---|
| **Learnable** | 1 Visibility · 2 Consistency · 3 Familiarity · 4 Affordance |
| **Effective** | 5 Navigation · 6 Control · 7 Feedback · 8 Recovery · 9 Constraints |
| **Accommodating** | 10 Flexibility · 11 Style · 12 Conviviality |

**In conclusion:** memorise the 12 in three groups — LEA: Learnable, Effective, Accommodating.

## Principles 1–4: Helping Access (Learnability)

**1. Visibility**
- **Definition:** make things visible so people can see **what functions are available** and **what the system is doing**.
- Based on "recognition is easier than recall". If it can't be visible, make it **observable** (sound, touch).
- **Visibility vs observability:** visibility = it is clear *what* to do and *how*; observability = it is *easy to recognise*, no searching needed (e.g. Word's ribbon makes formatting controls observable).
- ❌ Example: an error box that says "Error" with no explanation of what went wrong or what to do.

**2. Consistency**
- **Definition:** be consistent in the use of design features and with similar systems and standard ways of working.
- **Conceptual consistency:** mappings and the conceptual model stay clear, **internally** and **externally**.
- **Physical consistency:** same behaviours, colours, names and layout.
- Example: Airbnb, Booking.com and Agoda all put search (where, dates, guests) at the top — external consistency.

**3. Familiarity**
- **Definition:** use language and symbols the intended audience knows; if concepts are new, use a suitable **metaphor**.
- Example: the **recycle bin** for delete (but is "recycle" really what happens?).

**4. Affordance**
- **Definition:** design things so it is clear what they are for — buttons look like buttons, a card slot looks like a card slot.
- Affordance = properties that things have (or are **perceived** to have) and how they relate to how things could be used. Buttons afford pressing, chairs sitting, Post-its writing and sticking.
- Affordances are **culturally determined**.
- ❌ Example: a plain-text website where links look like ordinary text.

**In conclusion:** users should be able to *see*, *recognise* and *understand* what to do without being taught.

## Principles 5–9: Giving the Right Sense of Control (Effectiveness)

**5. Navigation**
- **Definition:** support people moving around the system — maps, directional signs, information signs; menus and labels show where else you can go.

**6. Control**
- **Definition:** make it clear **who or what is in control** and let people take control.
- Helped by a clear, logical **mapping** between controls and their effect (e.g. stove knobs laid out like the burners).

**7. Feedback**
- **Definition:** send information back about **what has been done**, so people know the effect of their actions.
- Constant, consistent feedback increases the feeling of control. Sound ("click"), highlighting, animation, progress bars.
- Example: "Payment successful — receipt sent to your email".

**8. Recovery**
- **Definition:** enable quick, effective **recovery from actions**, especially mistakes. Example: **Undo**, "Restore from trash".

**9. Constraints**
- **Definition:** prevent people doing inappropriate things, especially **serious errors**, by constraining allowed actions and asking for **confirmation** of dangerous operations.
- Constraints protect **content**, **organisational rules** and **system functions**. Examples: greyed-out options, date pickers instead of free text, "Are you sure you want to delete the database?"

**In conclusion:** good feedback and recovery let people explore without fear; constraints stop the worst errors happening.

## Principles 10–12: Accommodating People

**10. Flexibility**
- **Definition:** allow **multiple ways of doing things** (menus *and* shortcuts) for different levels of experience, and allow **personalisation**.

**11. Style**
- **Definition:** designs should be **stylish and attractive** (aesthetics).

**12. Conviviality**
- **Definition:** systems should be **polite, friendly and pleasant**; no aggressive messages or abrupt interruptions. Also means joining in — using technology to connect and support people.
- **Polite software** (Reeves & Nass): people treat media like people, so software should behave like a likeable person.

**In conclusion:** flexibility serves both novices and experts; style and conviviality turn a usable system into an enjoyable one.

## Applying the Principles in Different Contexts

| Principle | Windows (WIMP) apps | Websites | Mobiles | Ubiquitous computing |
|---|---|---|---|---|
| **Key issue** | **Consistency** with guidelines | **Navigation** | **Limited screen space** | Knowing what is connected to what |
| Visibility | Avoid clutter | Clear labels, few scrolls | Very hard; functions hidden in menus | Critical |
| Consistency | Standard menus, dialogues, widgets | Own design language, style sheets; links look like links (blue underline) | Poor (left or right button to answer?) | Only once standards evolve |
| Affordance | Widgets follow guidelines; non-greyed items afford selecting | Links distinguishable from text | Physical buttons afford pressing; obscure icons don't | Big challenge (how does a picture frame show a baby's status?) |
| Navigation | Menus, dialogues, **wizards** | "Where am I? Where can I go? Where have I been?" — banner, left nav bar, breadcrumb path | Many menu levels | — |
| Control & recovery | Autosave, **Undo**, "Are you sure?" | Back button (can break mid-transaction) | Modes reduce control | Errors matter when devices control heaters |
| Feedback | Egg-timer/bee, progress bars, sounds | Hard during long payments | Generally poor | Essential |
| Flexibility | Shortcut keys, preferences | Alternative routes; plan for entry at any page | Limited (any key answers) | — |
| Style & conviviality | Limited; improve error-message wording | Most room for creativity; communities | Size and weight of device, swappable covers | — |

**Website navigation:** people learn **route knowledge** (following signs), add **landmarks**, and finally build **survey knowledge** (an overall map). Home page should have a directory, news summary and search. About **50 % of users are search-dominant, 20 % link-dominant**, the rest mixed.

**In conclusion:** the same principles apply everywhere, but which one is hardest changes with the platform.

## Self-test

<details><summary>List the 12 design principles in their three groups.</summary>

Learnable: visibility, consistency, familiarity, affordance. Effective: navigation, control, feedback, recovery, constraints. Accommodating: flexibility, style, conviviality.

</details>

<details><summary>Visibility vs observability?</summary>

Visibility: it is clear what can be done and how. Observability: it is easy to recognise without searching; used when something can't be made directly visible (e.g. through sound or touch).

</details>

<details><summary>What is affordance? Give an example of good and poor affordance.</summary>

The (perceived) properties of a thing that suggest how it can be used. Good: a raised button that looks pressable. Poor: links styled as plain text, or a door with a pull handle that must be pushed.

</details>

<details><summary>Name the five aspects of acceptability.</summary>

Political, convenience, cultural and social habits, usefulness, economic.

</details>

<details><summary>Conceptual vs physical consistency?</summary>

Conceptual: the mappings and conceptual model stay clear, internally and with outside systems. Physical: consistent behaviours, colours, names and layout.

</details>

<details><summary>Why is visibility hard on mobiles?</summary>

Limited screen space hides functions in deep menus, buttons do many jobs (modes), and feedback is poor.

</details>
