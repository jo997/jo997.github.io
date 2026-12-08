---
layout: default
title: "Beyond Drift Detection"
permalink: /papers/drift-monitoring/
nav: false
venue: "NeurIPS 2026 Workshop on Trustworthy AI for Good · Paris"
authors: "Johannes A. Gaus · Yaroslava Nalivayko · Isabell Wochner · Winfried Ilg · Daniel Haeufle"
paper_url: "https://openreview.net/forum?id=K7XYZERwq7"
paper_label: "Read on OpenReview"
description: "A drift alarm tells you that the data changed. This paper asks whether the system can still use its current rule for acting and deferring."
next_paper:
  url: /papers/failure-ranking/
  title: "When Failure Ranking Misses Intervention Value"
steps:
  - id: the-policy
    title: "Can the system keep using its threshold?"
    text: >-
      Imagine an activity recognition system that handles confident predictions automatically and sends the rest for review. A new sensor or a change in user behavior can shift its score distribution. The deployed rule may still work. It may also look accurate because it now accepts too few predictions or defers cases where review adds little.
    figure:
      caption: "Three ways a threshold can fail"
      rows:
        - label: "Accepted cases"
          value: "Too many errors"
        - label: "Autonomous coverage"
          value: "Too few cases accepted"
        - label: "Deferred cases"
          value: "Too little benefit from review"
  - id: three-checks
    title: "Check the deployed threshold and its alternatives"
    text: >-
      At a checkpoint, the proposed monitor evaluates the current threshold and possible replacements. A candidate needs to meet three conditions together. Selective risk measures the errors among accepted predictions. Coverage measures how often the system acts on its own. Deferral value asks whether the cases sent for review are a better use of that review capacity than cases chosen at random.
    equation: "R(τ) ≤ r<sub>max</sub>, C(τ) ≥ c<sub>min</sub>, ΔV(τ) ≥ v<sub>min</sub>"
    math_note: "The monitor compares risk R, coverage C, and excess deferral value ΔV with the chosen limits."
    figure:
      caption: "Illustrative threshold at a checkpoint"
      rows:
        - label: "Risk ≤ 5%"
          value: "4%, passes"
        - label: "Coverage ≥ 70%"
          value: "75%, passes"
        - label: "Deferral value ≥ 0"
          value: "−0.01, fails"
      note: "Illustrative limits and measurements. Passing the first two checks alone would authorize this threshold."
  - id: operational-action
    title: "From monitoring to an operational decision"
    text: >-
      The controller can keep the current threshold, authorize a replacement, watch for more evidence, escalate or collect labels, or revoke autonomy. Continuing and retuning authorize autonomous operation. Watching and escalating give the system a way to handle uncertainty about the evidence itself.
    figure:
      caption: "Five possible responses"
      rows:
        - label: "Current threshold passes"
          value: "Continue"
        - label: "A replacement passes"
          value: "Retune"
        - label: "Evidence is incomplete"
          value: "Watch or escalate"
        - label: "Autonomy cannot be justified"
          value: "Revoke"
  - id: window-results
    title: "What the deployment replay showed"
    text: >-
      In the PAMAP2 wearable activity-recognition evaluation, risk-only retuning authorized thresholds that failed the full set of feasibility checks in 54 of 1,200 windows. The guarded approach recorded zero such authorizations. These counts describe the replay under the study’s criteria and depend on the evidence available at each checkpoint.
    figure:
      caption: "Observed infeasible authorizations"
      rows:
        - label: "Risk-only retuning"
          value: "54"
          bar: 90
        - label: "Guarded monitoring and retuning"
          value: "0"
          bar: 0
      note: "PAMAP2 evaluation, 1,200 windows. Bars share a 0–60 count scale."
---

{% include_relative _walkthrough.liquid %}
