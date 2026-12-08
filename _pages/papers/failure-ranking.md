---
layout: default
title: "When Failure Ranking Misses Intervention Value"
permalink: /papers/failure-ranking/
nav: false
venue: "NeurIPS 2026 Workshop on Trustworthy AI for Good · Paris"
authors: "Johannes A. Gaus · Jhon P. F. Charaja · Winfried Ilg · Daniel Haeufle"
paper_url: "https://openreview.net/forum?id=pet8zXl6WD"
paper_label: "Read on OpenReview"
description: "When review capacity is limited, a model’s most likely errors need not be the best cases to send for help."
next_paper:
  url: /papers/confidence-gated-autonomy/
  title: "Confidence-Gated Robot Autonomy"
steps:
  - id: review-budget
    title: "Two cases compete for one review"
    text: >-
      Suppose the first case is likely to be wrong, but a reviewer would have little information to correct it. The second case is less likely to be wrong, but review could avoid a costly error. A score that ranks by failure probability may prefer the first case. Which choice makes sense depends on what the intervention can accomplish and what it costs.
    figure:
      caption: "One review slot"
      rows:
        - label: "Case A"
          value: "More likely to fail"
        - label: "Case B"
          value: "More to gain from review"
      note: "Conceptual example. Intervention benefit depends on the application."
  - id: value-at-a-budget
    title: "How much does deferral help?"
    text: >-
      The paper compares a threshold’s review allocation with random review at the same rate. Let D be 1 for deferred cases and 0 otherwise. Let B be the benefit of intervening for a case. Expected benefit under the policy is E[DB]. At the same rate of random deferral, the average benefit is E[D]E[B]. The difference tells us whether the policy concentrates review where it helps.
    equation: "ΔV = E[DB] − E[D]E[B] = Cov(D, B)"
    math_note: "Positive ΔV means the threshold allocates more benefit than random review at the same rate."
    figure:
      caption: "Two policies with the same review budget"
      rows:
        - label: "Select cases with a threshold"
          value: "E[DB]"
        - label: "Send cases at random"
          value: "E[D]E[B]"
        - label: "Subtract the two"
          value: "Excess allocation value"
  - id: validation
    title: "Choose a rule for the available review budget"
    text: >-
      The threshold-corrected calibration value audit compares prespecified scores and thresholds on calibration data. It evaluates benefit at the operating point and accounts for searching across candidates. Failure AUROC instead measures how well a score ranks errors overall. Its ranking can disagree with the ranking that is useful at a particular review budget.
    figure:
      caption: "What each evaluation asks"
      rows:
        - label: "Failure AUROC"
          value: "How well are errors ranked?"
        - label: "Calibration-time audit"
          value: "Which policy offers review value?"
  - id: score-choice
    title: "What changed on MineThatData"
    text: >-
      The paper considers clinical referral, public policy, and activity recognition. In the MineThatData comparison, the audit and failure AUROC selected different scores for 16 of 18 predictors. The reported audit-selected policy achieved 12.5% of the value available to an oracle, while failure-selected policies had negative excess allocation value. The comparison depends on how each task defines the benefit of intervention.
    figure:
      caption: "Score selection on MineThatData"
      rows:
        - label: "Different scores chosen"
          value: "16 of 18 predictors"
        - label: "Audit-selected policy"
          value: "12.5% of oracle value"
        - label: "Failure-selected policies"
          value: "Below random allocation"
---

{% include_relative _walkthrough.liquid %}
