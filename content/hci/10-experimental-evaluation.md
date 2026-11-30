---
title: "Dix Ch 9 — Empirical Methods: Experimental Evaluation"
summary: Controlled experiments — subjects, independent and dependent variables, hypotheses and the null hypothesis, within- vs between-subjects design (learning effects, counterbalancing), choosing parametric vs non-parametric tests (t-test, ANOVA, Mann-Whitney, Wilcoxon, chi-square), the icon-design example, group studies — and two fully filled exam experiment tables.
tags: [dix-ch9, experiment, variables, hypothesis, within-subjects, between-subjects, statistics, exam-table]
sort: 10
---

*Dix et al. Chapter 9 (Evaluating implementations: experimental evaluation). This is Q6 B (3 marks): fill the experiment table with details **and** justifications.*

## What Is a Controlled Experiment?

**Definition:** **experimental evaluation** is a **controlled** evaluation of specific aspects of interactive behaviour. The evaluator chooses a **hypothesis**; several **conditions** are set up that differ **only in the value of one controlled variable**; any change in the measured behaviour is attributed to the different conditions.

**Requires an artefact:** a simulation, prototype or full implementation.

**The four experimental factors**
1. **Subjects** — who, how many.
2. **Variables** — what to change (IV) and what to measure (DV).
3. **Hypothesis** — what you want to show.
4. **Experimental design** — how you will do it.

**In conclusion:** an experiment changes one thing, measures another, and keeps everything else the same.

## Subjects (Participants)

**Definition:** the people taking part. They must be **representative** of the real users and **sufficient** in number.

- **Representative:** same age range, skills and experience as the target users (testing a student app with professors gives wrong results).
- **Sample size:** enough for statistics; Dix recommends **at least 10** per condition for a controlled experiment (more is better).
- If real users are unavailable, choose people **as similar as possible** (e.g. similar computer experience).
- **Ethics:** informed **consent**, right to withdraw, anonymity.

## Variables

| | **Independent variable (IV)** | **Dependent variable (DV)** |
|---|---|---|
| Definition | Characteristic **changed** by the experimenter to produce the conditions | Characteristic **measured** in the experiment |
| Controlled by | Experimenter | Depends on the IV |
| Examples | Interface style, number of menu items, icon design, font size | Time taken, number of errors, task completion, satisfaction rating |
| Levels | Each value = one condition (e.g. 2 levels: Design A, Design B) | Must be measurable and objective |

- An experiment can have **more than one IV** (e.g. icon style × experience level) → more conditions.
- Other variables that could affect results (time of day, lighting, prior experience) must be **controlled** — they are **confounding variables**.

## Hypothesis

**Definition:** a **prediction of the outcome**, framed in terms of the IV and DV.

- **Experimental hypothesis (H1):** "Error rate **will increase** as font size **decreases**."
- **Null hypothesis (H0):** "There is **no difference** in error rate between font sizes." The aim is to **disprove (reject) H0**.
- Statistics give the probability that the observed difference happened **by chance**; if **p < 0.05**, reject H0 → the result is **significant**.

## Experimental Design: Within vs Between Subjects

| | **Within-subjects (within groups / repeated measures)** | **Between-subjects (between groups)** |
|---|---|---|
| Who does what | **Each** participant performs under **every** condition | Each participant performs under **only one** condition |
| Participants needed | Fewer — **less costly** | **More** users required |
| Individual differences | Less affected by user variation (each person is their own control) | **Variation between people can bias results** |
| Learning / order effects | **Transfer of learning possible** (practice, fatigue) → use **counterbalancing** | **No transfer of learning** |
| Use when | Few participants; tasks don't teach each other | Learning would contaminate, or conditions are long |

**Counterbalancing:** half the participants do A then B, the other half B then A, so learning affects both conditions equally.

**Mixed / matched design:** participants matched in pairs on key characteristics, one per condition.

**In conclusion:** within-subjects = fewer people but watch for learning; between-subjects = no learning effect but more people and more variation.

## Analysis of Data and Statistical Tests

**Before any statistics:** **look at the data** (plot it, spot outliers) and **save the original data**.

**Choice of test depends on:** the **type of data** and the **information required**.

**Type of data**
- **Discrete:** finite number of values (e.g. rating 1–5, yes/no, categories).
- **Continuous:** any value (e.g. time in seconds).

**Parametric vs non-parametric**

| | **Parametric** | **Non-parametric** |
|---|---|---|
| Assumption | Data are **normally distributed** (interval/ratio, continuous) | **No** normal distribution assumed (ordinal ranks, ratings, skewed data) |
| Strength | **More powerful**, robust | **Less powerful**, but **more reliable** when assumptions fail |
| Examples | **t-test** (2 conditions), **ANOVA** (3+ conditions or 2+ IVs) | **Mann-Whitney U** (between, 2 groups), **Wilcoxon signed-rank** (within, 2 conditions), Kruskal-Wallis (3+ groups) |
| Typical DV | Task time, typing speed | Likert ratings, rankings, error counts with odd distributions |

- **Contingency table (chi-square):** classify data by **discrete attributes** and **count** the items in each group (e.g. how many users succeeded/failed with each design).
- **Information required:** Is there a difference? How big? How accurate is the estimate? Parametric and non-parametric tests mainly answer the **first**.

**Which test? (quick guide)**

| Design | 2 conditions, normal data | 2 conditions, not normal / ratings |
|---|---|---|
| Within-subjects | Paired t-test | Wilcoxon signed-rank |
| Between-subjects | Independent t-test | Mann-Whitney U |

## Example: Evaluating Icon Designs (Dix)

- **Question:** are **natural** icons (pictures of real objects) easier to remember than **abstract** icons?
- **Subjects:** representative users.
- **IV:** icon style (natural vs abstract).
- **DV:** time to select the right icon (and number of errors).
- **H1:** users remember natural icons more easily than abstract ones → shorter selection time. **H0:** no difference.
- **Design:** **within-subjects** (each user sees both icon sets), so user variation is controlled; **counterbalanced** — half see natural first, half abstract first — to cancel learning.
- **Analysis:** time is continuous; after checking normality, a **parametric** test (Dix uses ANOVA; a paired t-test works for two conditions). If p < 0.05, reject H0 and conclude icon style affects selection time.

## Studies of Groups of Users

Group experiments are **harder** than single-user ones:

| Problem | Details | Solution |
|---|---|---|
| **Subject groups** | More people → more expensive; longer to "settle down"; even more variation; hard to timetable | Often only 3–4 groups |
| **The task** | Must encourage **cooperation**, maybe several channels | Creative task ("write a short report"), decision games (desert survival), control task (ARKola bottling plant) |
| **Data gathering** | Several video cameras + logging; synchronisation; huge volume | Record from each perspective |
| **Analysis** | Vast variation between groups | Within-groups experiments, micro-analysis (gaps in speech), anecdotal/qualitative analysis, look at group–media interactions |

- Controlled group experiments may "waste" resources → **field studies** are more realistic: distributed cognition, **situated action**, physical and social environment both crucial. Contrast: psychology = controlled experiment; sociology and anthropology = open study, rich data.

## Worked Example: CampusEats Reorder Experiment

*Sample solution for Q6 B. Scenario: we designed a new one-tap "Reorder" (Design B) and want to know if it is faster than ordering through the full menu (Design A).*

| Experimental factor | Details | Justification |
|---|---|---|
| **Subjects** | 20 university students and staff (18–55), all smartphone users who buy food on campus at least twice a week; 10 per counterbalanced order | Representative of the CampusEats target users; 20 (≥ 10 per condition) gives enough data for statistical analysis |
| **Statistical test** | **Parametric: paired t-test** on completion time (after checking normality); Wilcoxon signed-rank as backup if not normal | Time is continuous and usually normally distributed; the design is within-subjects so the data are paired |
| **Independent variable (IV)** | Ordering method: **Design A** (search menu → add items → checkout) vs **Design B** (one-tap Reorder) | This is the design feature we changed and want to compare; two levels = two conditions |
| **Dependent variable (DV)** | (1) **Time** to place a previous order (seconds, from opening the app to payment confirmation); (2) **number of errors** (wrong items, back-steps) | Speed and accuracy are the usability goals of the feature and are objective and measurable |
| **Hypothesis** | **H1:** users place a repeat order faster and with fewer errors using Design B than Design A. **H0:** there is no difference in time or errors between Design A and Design B | Stated in terms of IV and DV; we aim to reject H0 (p < 0.05) |
| **Experimental design** | **Within-subjects**: every participant uses both designs; **counterbalanced** (10 do A→B, 10 do B→A) | Fewer participants needed and controls individual differences in phone skill; counterbalancing cancels the learning effect of doing the task twice |

**Alternative answer (between-subjects version):** 40 participants, 20 per design; **independent t-test** (or Mann-Whitney U for satisfaction ratings); justification: no transfer of learning between designs, but more users needed and individual variation may bias results.

## Worked Example: Rating-Based Experiment

*If the DV is a **satisfaction rating** (e.g. 1–7 Likert) the test changes:*

| Factor | Details | Justification |
|---|---|---|
| Subjects | 24 Teams users (students and office staff) | Representative; enough for statistics |
| Statistical test | **Non-parametric: Wilcoxon signed-rank** | Likert ratings are ordinal, not normally distributed |
| IV | Notification layout: grouped by priority vs chronological list | The change being tested |
| DV | Satisfaction rating (1–7) and number of missed @mentions | Measures user feeling and effectiveness |
| Hypothesis | H1: grouped layout gets higher satisfaction and fewer missed mentions; H0: no difference | Prediction framed in IV/DV |
| Design | Within-subjects, counterbalanced | Controls personal differences; counterbalancing removes order effects |

**In conclusion:** every row needs a **specific detail** and a **"because…"** — the justification is half the marks.

## Self-test

<details><summary>Define IV and DV with an example.</summary>

IV = what the experimenter changes (menu style); DV = what is measured (time to select, errors).

</details>

<details><summary>What is the null hypothesis and what do we try to do with it?</summary>

It states there is no difference between conditions; we try to disprove (reject) it, e.g. when p < 0.05.

</details>

<details><summary>Compare within- and between-subjects designs.</summary>

Within: every participant does all conditions; fewer people, less individual variation, but learning transfer → counterbalance. Between: each participant does one condition; no learning transfer, but more people and individual variation can bias results.

</details>

<details><summary>Parametric vs non-parametric tests?</summary>

Parametric assume normal distribution; more powerful (t-test, ANOVA). Non-parametric make no such assumption; less powerful but more reliable for ranks/ratings (Mann-Whitney, Wilcoxon).

</details>

<details><summary>Which test for comparing task times of two designs when every user tries both?</summary>

Paired t-test (parametric), or Wilcoxon signed-rank if the data are not normal.

</details>

<details><summary>What is a contingency table used for?</summary>

Classifying data by discrete attributes and counting items in each group (chi-square test), e.g. success/failure per design.

</details>

<details><summary>Give three problems of experiments with groups of users.</summary>

Subject groups (cost, settling, variation, timetabling), choosing a cooperative task, data gathering (synchronising many recordings, volume), and analysis (huge variation between groups).

</details>
