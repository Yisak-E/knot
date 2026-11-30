---
title: "Ch 10 / Dix Ch 9 — Evaluation Techniques"
summary: Goals of evaluation; expert-based methods (cognitive walkthrough, heuristic evaluation, review-based, model-based/GOMS); participant-based methods — lab vs field studies, observational methods (think aloud, cooperative evaluation, protocol analysis, automated analysis, post-task walkthrough), query techniques (interviews, questionnaires), physiological methods (eye tracking, GSR, EMG, EEG) — data analytics and A/B testing, and the seven factors for choosing a method.
tags: [chapter-10, evaluation, cognitive-walkthrough, think-aloud, lab-vs-field, eye-tracking, analytics]
sort: 10
---

*Week 13 slides (Dix et al. Chapter 9, Evaluation techniques) plus Benyon Ch 10. The data-analytics section follows the textbook (no slides uploaded).*

## What Is Evaluation?

**Definition:** **evaluation** tests the **usability and functionality** of a system. It happens in the **laboratory, the field and/or in collaboration with users**, evaluates both **design and implementation**, and should be done at **all stages** of the life cycle.

**Three goals of evaluation**
1. Assess the **extent of system functionality** (does it do what users need?).
2. Assess the **effect of the interface on the user** (learnability, satisfaction, errors).
3. **Identify specific problems.**

**Two big families**

| | Expert-based (evaluating designs) | Participant-based (evaluating with users) |
|---|---|---|
| Who | Usability/HCI experts | Real or representative users |
| When | Early, even on specs and paper | Usually needs a prototype or system |
| Cost | Low | Higher (recruiting, lab, time) |
| Finds | Violations of principles; predicted problems | Real problems, real behaviour |
| Weakness | Experts are not real users; false alarms | Expensive; artificial in labs |
| Examples | Cognitive walkthrough, heuristic evaluation, review-based, model-based | Experiments, think aloud, interviews, questionnaires, eye tracking |

**In conclusion:** use cheap expert methods early and often, then confirm with users.

## Expert-Based Evaluation

**1. Cognitive walkthrough (Polson et al.)**
- **Definition:** an expert (usually in cognitive psychology) **walks through a task step by step** to see how well the design supports a user **learning** the task.
- Needs: a description/prototype, a **task**, the **correct action sequence**, and the **user profile**.
- For **each step** ask: *What impact will the interaction have on the user? What cognitive processes are required? What learning problems may occur?* Does the design lead users to form the **correct goals**? Will they see the control, know it does what they want, and understand the feedback?
- Forms guide the analysis. Focus: **learnability for first-time users**.

**2. Heuristic evaluation (Nielsen & Molich)** — experts check the design against usability **heuristics** (predictable, consistent, feedback provided…). It "debugs" the design. Full detail: [Heuristic evaluation](/hci/heuristic-evaluation).

**3. Review-based evaluation** — use **results from the literature** (e.g. published experiments on menu size) to support or refute parts of the design. Care: results must be **transferable** to the new design and context.

**4. Model-based evaluation** — use **cognitive models** to filter design options, e.g. **GOMS** (Goals, Operators, Methods, Selection rules) and the **Keystroke-Level Model** predict expert task time. **Design rationale** also gives evaluation information.

**Heuristic evaluation vs cognitive walkthrough**

| | Heuristic evaluation | Cognitive walkthrough |
|---|---|---|
| Basis | List of heuristics | A specific task and its action sequence |
| Scope | Whole interface | Selected tasks, step by step |
| Focus | General usability problems | **Learnability** for new users |
| Evaluators | 3–5 usability experts | Expert(s) in cognitive psychology |
| Output | Problems + heuristic + severity | Step-by-step success/failure stories |

## Participant-Based Evaluation: Lab vs Field

| | **Laboratory studies** | **Field studies** |
|---|---|---|
| Advantages | Specialist equipment (cameras, one-way mirrors, eye trackers); uninterrupted, controlled environment | Natural environment; context retained (though observation may change it); **longitudinal** studies possible |
| Disadvantages | Lack of context; hard to observe several users cooperating | Distractions, noise, less control |
| Appropriate when | The real location is dangerous or impractical; constrained single-user systems; you need controlled manipulation | Context is crucial; long-term (longitudinal) studies |
| Example | Testing a new menu design with timed tasks | Observing nurses using a tablet app on a busy ward for a month |

**In conclusion:** labs give control; the field gives realism.

## Observational Methods

**Think aloud**
- **Definition:** the user is observed doing a task and asked to **describe what they are doing and why**, what they think is happening.
- ✅ Simple, little expertise needed; useful insight; shows how the system is actually used.
- ❌ **Subjective**; **selective**; describing may **alter task performance** (slower, more careful).

**Cooperative evaluation**
- **Definition:** a variation of think aloud where the **user collaborates** as a co-evaluator; **both user and evaluator can ask each other questions**.
- ✅ Extra advantages: less constrained, easier to use; the user is **encouraged to criticise**; **clarification** possible.

| | Think aloud | Cooperative evaluation |
|---|---|---|
| User's role | Subject being observed | Collaborator |
| Questions | Evaluator mostly silent, prompts "keep talking" | Both ask questions freely |
| Criticism | Not explicitly invited | Encouraged |
| Constraint | More constrained | Less constrained, more natural |

**Protocol analysis** — methods of recording what happens:

| Method | ✅ | ❌ |
|---|---|---|
| Paper and pencil | Cheap | Limited to writing speed |
| Audio | Good for think aloud | Hard to match with other protocols |
| Video | Accurate, realistic | Special equipment, obtrusive |
| Computer logging | Automatic, unobtrusive | Huge amounts of data, hard to analyse |
| User notebooks (diaries) | Useful insights, good for longitudinal studies | Coarse, subjective |

- In practice a **mix** is used; transcription is difficult and skilled. **Automated analysis** tools (e.g. **EVA**, Workplace project) help synchronise and annotate.

**Post-task walkthrough**
- **Definition:** after the task, the transcript/video is **played back to the participant**, who comments on their actions — used to fill in **intention**.
- **Immediately** (fresh in mind) or **delayed** (evaluator has time to prepare questions).
- ✅ Analyst can focus on relevant incidents; avoids interrupting the task; identifies reasons and alternatives considered; needed when think aloud is impossible (e.g. fast or safety-critical tasks).
- ❌ Lack of freshness; risk of **post-hoc interpretation**.

## Query Techniques

**Interviews**
- Analyst questions the user **one-to-one**, usually from prepared questions; informal, subjective, relatively cheap.
- ✅ Varied to suit context; issues explored fully; elicit views and **unanticipated problems**.
- ❌ Very subjective; time-consuming.

**Questionnaires**
- Fixed set of questions given to users.
- ✅ Quick, reaches a **large user group**, analysed more rigorously.
- ❌ Less flexible, less probing.
- Design needs care: what information is required and how will answers be analysed?
- **Question styles:** general (background), **open-ended**, **scalar** (Likert), **multi-choice**, **ranked** (order these options).

## Physiological Methods

**Eye tracking**
- Head- or desk-mounted equipment tracks eye position; eye movement reflects the **cognitive processing** a display needs.
- **Fixations:** eye holds still; number and duration show difficulty.
- **Saccades:** rapid movements between points of interest.
- **Scan paths:** moving straight to a target with a short fixation is optimal.
- Output: heat maps, gaze plots.

**Physiological measurement** — emotional response links to physical changes:
- **Heart activity** (blood pressure, volume, pulse).
- **GSR** — Galvanic Skin Response (sweat glands).
- **EMG** — electromyogram (muscle activity).
- **EEG** — electroencephalogram (brain activity).
- ❌ Hard to interpret; more research needed.

## Data Analytics (textbook)

**Definition:** **data analytics** evaluates live systems from **automatically logged data** about real use at scale (e.g. Google Analytics, app analytics).

- **Metrics:** visits/sessions, unique users, page views, **bounce rate**, time on page, **conversion rate**, funnels (where users drop out), click maps.
- **A/B testing:** randomly show two versions to different users and compare a metric (e.g. checkout completion) — an online **between-subjects experiment**.
- ✅ Real users, real context, huge samples, objective, cheap once set up.
- ❌ Shows **what** happens, not **why** → combine with interviews or usability tests; privacy and consent issues.

**Example:** CampusEats analytics show 40 % of users abandon the payment page → run a usability test to find out why, then A/B test a simpler payment screen.

## Choosing an Evaluation Method

| Factor | Options |
|---|---|
| **When in process** | Design (expert methods) vs implementation (user methods) |
| **Style** | Laboratory vs field |
| **Objectivity** | Subjective (think aloud, interviews) vs objective (experiments, logging) |
| **Type of measures** | Qualitative vs quantitative |
| **Level of information** | High-level (overall satisfaction) vs low-level (font legibility) |
| **Level of interference** | Obtrusive (think aloud, video) vs unobtrusive (logging) |
| **Resources** | Time, subjects, equipment, expertise |

**In conclusion:** there is no single best method — choose by stage, setting and resources, and combine methods.

## Self-test

<details><summary>What are the three goals of evaluation?</summary>

Assess system functionality, assess the effect of the interface on the user, and identify specific problems.

</details>

<details><summary>What does a cognitive walkthrough ask at each step?</summary>

What impact the interaction has on the user, which cognitive processes are required, and what learning problems may occur — does the design lead the user to the correct goal and action?

</details>

<details><summary>Compare lab and field studies.</summary>

Lab: controlled, equipment, no interruptions, but no context and hard to study cooperation. Field: natural context, longitudinal studies, but distractions and noise.

</details>

<details><summary>Think aloud vs cooperative evaluation?</summary>

In think aloud the user describes their actions while the evaluator observes; in cooperative evaluation the user is a collaborator and both ask each other questions, so criticism and clarification are easier.

</details>

<details><summary>Explain fixations, saccades and scan paths.</summary>

Fixations = eye stays still (more/longer = more difficulty); saccades = rapid jumps between points; scan paths = route of the eye; a direct path with a short fixation on the target is optimal.

</details>

<details><summary>Name the seven factors for choosing an evaluation method.</summary>

Stage in process, style (lab/field), objectivity, type of measures, level of information, level of interference, resources.

</details>

<details><summary>What is the main weakness of analytics and how do you compensate?</summary>

It shows what users do but not why; combine it with qualitative methods such as interviews or think-aloud tests.

</details>
