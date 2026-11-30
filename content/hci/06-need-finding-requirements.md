---
title: "Ch 7 — Understanding: Need Finding and Requirements"
summary: What requirements are (functional vs non-functional, MoSCoW, documenting), and the techniques for understanding people and their activities in context — interviews, questionnaires (Likert, semantic differential, SUS/QUIS/SUMI, design tips), crowdsourcing, card sorting, focus groups, brainstorming, observation, artefact collection, benchmarking and log analysis — with a comparison of when to use each.
tags: [chapter-7, requirements, functional, non-functional, interviews, questionnaires, card-sorting, observation]
sort: 6
---

*Chapter 7 (Benyon), Need finding Part 2 slides. Part 1 (requirements and interviews) was not uploaded, so that section follows the textbook (marked "textbook").*

## What Are Requirements? (textbook)

**Definition:** a **requirement** is something the product **must do** or a **quality it must have**. Understanding (need finding) produces the requirements that design must satisfy.

**Functional vs non-functional requirements**

| | Functional (FR) | Non-functional (NFR) |
|---|---|---|
| **Describes** | **What** the system must do — functions, data, behaviour | **How well** — qualities and constraints |
| **Test** | "The system shall…" + an action | "The system shall be…" + a quality |
| **Examples (CampusEats)** | Users can reorder a previous meal; the system sends a notification when the order is ready; the manager can edit prices | Order screen loads in < 2 s; usable by a first-time user without help; meets WCAG AA contrast; payment data encrypted; works on iOS and Android |
| **Categories** | Functions, data | Usability, performance, security, reliability, look and feel, legal, cultural |

**Prioritising — MoSCoW:** **M**ust have · **S**hould have · **C**ould have · **W**on't have this time.

**Documenting:** a **requirements specification** (e.g. the Volere template: ID, description, rationale, source, **fit criterion** = how to test it, priority), supported by scenarios, personas and illustrations.

**In conclusion:** a good requirement is specific and testable — "fast" is not a requirement; "< 2 seconds" is.

## Interviews (textbook)

**Definition:** a one-to-one conversation to learn about people's activities, goals and problems.

| Type | Description | Best for |
|---|---|---|
| **Structured** | Fixed questions in fixed order | Comparing many people |
| **Semi-structured** | Prepared topics, free to follow up | Most requirements work |
| **Unstructured** | Open conversation | Early exploration |
| **Contextual interview** | Interview **in the person's place of work/use**, with artefacts at hand — "Can you show me how you do that?" | Seeing real practice |

- ✅ Flexible, explores issues deeply, finds unexpected problems.
- ❌ Time-consuming, subjective, people say what they *think* they do (hence observation).
- Stop interviewing when **no new information** appears.

**In conclusion:** interviews give depth, but should be combined with observation.

## Questionnaires

**Definition:** a set of fixed questions given to many people — a way of **streamlining** requirements when there are many people and too few resources to interview them all.

**When to use**
- ✅ Large numbers of people; **quantifiable** data; people who can't be involved directly.
- ✅ Online tools (SurveyMonkey, Google Forms) make distribution easy.
- ❌ For up to ~10 people an **interview** gets the same and more information.
- ❌ Hard and slow to write well; no chance to clear up misunderstandings.
- ❌ **Low response rates** — under 10 % is common without a stake or an incentive (e.g. a prize draw).

**A good questionnaire's items are:** understandable · unambiguous · collect data that answers the questions · easy to analyse. It must be **designed, prototyped and evaluated** like any interaction design — always **pilot** it with a few people like the target group.

**Analysis problem:** feature A scores 5/7 and feature B 6/7 — is B better, or are both just above the midpoint? Was A misunderstood? Without follow-up questions it is hard to say. Open answers need a **coding scheme**.

**Rating scales**
- **Likert scale** (Likert, 1932): agreement with a statement on 5 points (Strongly agree → Strongly disagree), or 4, 7 or 10 points.
- **Semantic differential** (Osgood, 1952): **bipolar** adjective pairs, e.g. *Boring 1 2 3 4 5 6 7 Exciting*; reveals feelings towards products and brands.
- **Ready-made, validated usability questionnaires:** **QUIS** (Maryland), **SUMI** (Cork) — usually paid; **SUS** (System Usability Scale), **UEQ** — free.

**Design tips**
1. **Specific beats general** — "Which of these packages have you used? ☐ Word ☐ Excel…" not "List the software you've used".
2. **Closed beats open** usually — easier to analyse; open questions help when you lack knowledge to write options, want people's own words, or for sensitive items.
3. Consider a **no-opinion** option — or omit the middle and add an **intensity item** ("How strongly do you feel?").
4. **Vary the orientation** of scales (or mix question types) so people don't tick the same column all the way down.
5. **Appearance, order and instructions:** look easy, easy and interesting first questions, clear instructions; the introduction explains the purpose and **assures confidentiality**.
6. **Make return easy** (collection box, email, web, prepaid envelope).

**Interviews vs questionnaires**

| | Interviews | Questionnaires |
|---|---|---|
| Number of people | Few | Many |
| Data | Rich, qualitative | Quantifiable |
| Flexibility | High; can probe and clarify | Low; fixed questions |
| Cost per person | High (time) | Low after design |
| Risk | Interviewer bias | Misunderstood questions, low response |

**Open vs closed questions**

| | Open | Closed |
|---|---|---|
| Answer | Own words | Choose from options |
| Analysis | Hard (needs coding) | Easy, statistical |
| Use | Exploring, sensitive issues | Measuring, comparing |
| Example | "What is important to you in a job?" | "Which ONE of these five is most important: good pay, achievement, own decisions, good colleagues, job security?" |

**In conclusion:** questionnaires reach many people cheaply but only if the questions are specific, piloted and easy to analyse.

## Crowdsourcing

**Definition:** small, specific tasks are posted on the web and volunteers do them for a small payment — e.g. **Amazon Mechanical Turk**. Needs careful task design to be effective.

## Card Sorting

**Definition:** concepts are written on cards and people **group them** in ways that make sense to them, with a facilitator; reveals how people **classify** things.

- Especially useful for **website structure and menus** ("finding things on a website is like looking for scissors in someone else's kitchen").
- Results: a **taxonomy** (classification) and high-level concepts (an **ontology**); with many people, statistical clustering can be used.
- Similar to the **affinity diagram** of Contextual Inquiry.

**Example:** students sort 30 cards ("Exam timetable", "Parking", "Library hours", "Course registration"…) into groups → the university portal's main menu labels.

## Focus Groups

**Definition:** a facilitator poses questions to a **group** and encourages people to react to each other's comments.

- ✅ People stimulate each other's memories; discussion flows naturally; good for cooperative activities.
- ✅ Enhanced with **stimuli**: scenarios, prototypes, an AIBO robot pet (companionship with older people), mock ATM screenshots, maps for a mobile guide.
- ❌ Groups may **inhibit** comments on sensitive issues (e.g. breaking official procedure) and **over-emphasise unusual incidents**; dominant members.

## Brainstorming

**Definition:** a group session to generate many ideas quickly, led by an **experienced facilitator**.

- Needs **stimuli** (pictures, text, video) and recording tools (whiteboard, flip chart, coloured Post-its → later affinity analysis).
- **Don't dismiss ideas too soon:** start "anything goes", generate plenty, *then* filter for feasibility.
- Give people **roles**: ideas generator, critic, sceptic, pragmatist, documenter.

## Observing Activities in Situ

**Definition:** watching people do the activity in its real setting — because what people **say** they do often differs from what they **do**.

- Simplest form: "Can you show me how you do that?" during an interview.
- Do it **after some interviews** so you know what to look for.
- Be **unobtrusive**; presence makes people self-conscious (the effect fades with time).
- Try to see variations and **things going wrong**; note what you did **not** observe so you don't over-generalise. Stop when no new information appears.
- Take notes; **video** helps share with the team.
- **Ethics:** everyone present must be informed and give **permission**; keep **anonymity**.
- Hard for pure computer data-entry work → ask for demonstrations instead.

## Artefact Collection, Benchmarking and Logs

- **Artefact collection:** collect documents, forms, printouts — or photograph/video items that can't be removed (sticky notes on monitors reveal workarounds).
- **Similar products (benchmarking / market analysis):** study competitors' solutions in use to find good and poor designs; also look at **similar activities** in different settings with a similar structure.
- **Behavioural log analysis** (Russell, "Understanding User Behavior"): study logs of real use (clicks, searches, time on page) at large scale.

## Choosing Techniques

| Technique | Data | People | Strength | Weakness |
|---|---|---|---|---|
| Interviews | Qualitative, deep | Few | Probe, clarify | Slow, say ≠ do |
| Questionnaires | Quantitative | Many | Cheap per person | Low response, shallow |
| Observation | Real behaviour | Few | Shows actual practice | Obtrusive, time-consuming |
| Focus groups | Group views | 6–10 per group | Ideas spark ideas | Groupthink, sensitive topics hidden |
| Card sorting | Mental categories | 15+ | Builds navigation | Only for classification |
| Artefacts | Documents | — | Cheap, concrete | Need interpretation |
| Logs | Behaviour at scale | Thousands | Objective | No "why" |

- Use **more than one technique** to compensate for limitations (**triangulation**).
- Document requirements in a **specification** with illustrative material; start **conceptual scenarios** early.
- There is no firm line between requirements, design and evaluation — these techniques are used at all stages.

**In conclusion:** combine asking (interviews, questionnaires), watching (observation, logs) and collecting (artefacts, benchmarks).

## Self-test

<details><summary>Functional vs non-functional requirement — define and give one example of each.</summary>

FR = what the system must do ("The user can reorder a previous meal"). NFR = a quality or constraint ("The menu loads in under 2 seconds"; "usable without training").

</details>

<details><summary>When is an interview better than a questionnaire?</summary>

For small numbers (up to ~10 people) and when you need depth, follow-up and clarification.

</details>

<details><summary>What is a semantic differential?</summary>

A bipolar rating scale between opposite adjectives (e.g. boring–exciting) used to uncover feelings about products (Osgood, 1952).

</details>

<details><summary>Give three tips for designing questionnaires.</summary>

Prefer specific to general questions; prefer closed questions; consider a no-opinion option; vary scale orientation; easy first questions and clear instructions; pilot it; make return easy.

</details>

<details><summary>What does card sorting produce and where is it used?</summary>

A taxonomy and ontology of how people categorise concepts; mainly for website/app information structure and menus.

</details>

<details><summary>Two weaknesses of focus groups?</summary>

Sensitive issues may not be discussed, and unusual incidents may be over-emphasised (also dominant members).

</details>
