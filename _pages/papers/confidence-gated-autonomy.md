---
layout: default
title: "Confidence-Gated Robot Autonomy"
permalink: /papers/confidence-gated-autonomy/
nav: false
venue: "ICRA 2026 Workshop"
authors: "Johannes A. Gaus · Jhon P. F. Charaja · Daniel Haeufle"
paper_url: "https://arxiv.org/abs/2605.18045"
paper_label: "Read on arXiv"
description: "When a robot uses uncertainty to decide whether to act, how much does the choice of uncertainty estimator matter?"
next_paper:
  url: /papers/when-to-act/
  title: "When to Act"
steps:
  - id: the-threshold
    title: "How the robot decides when to defer"
    text: >-
      For each input, the robot acts if the uncertainty score is low enough and defers to a fallback otherwise. At a fixed level of autonomy, the score decides which cases go into the fallback queue. Two scores can have different numerical values and still send the same cases there.
    equation: "Act if u(x) ≤ τ"
    math_note: "Coverage is the fraction of cases handled autonomously. Selective risk is the error rate within that fraction."
    figure:
      caption: "A threshold of 0.30"
      rows:
        - label: "Uncertainty 0.18"
          value: "Act"
        - label: "Uncertainty 0.42"
          value: "Defer"
      note: "Illustrative scores."
  - id: compare-decisions
    title: "Compare the cases that each method accepts"
    text: >-
      The experiments compare scores from softmax, Monte Carlo dropout, and deep ensembles. Rank correlation tests whether the scores order examples similarly. Act/defer agreement looks directly at whether the same cases are accepted. Paired bootstrap comparisons test whether differences fall within a specified margin of practical equivalence.
    figure:
      caption: "Three questions for two uncertainty scores"
      rows:
        - label: "Ranking"
          value: "Do they order cases similarly?"
        - label: "Agreement"
          value: "Do they defer the same cases?"
        - label: "Practical equivalence"
          value: "Are differences small enough?"
  - id: base-predictor
    title: "Reliable rankings depend on the predictor"
    text: >-
      Across three temporal activity-recognition benchmarks, scores gave unstable error rankings below a dataset-dependent level of predictor performance. With stronger predictors, the methods often led to similar gating decisions, though some differences remained. The threshold affected the number of cases sent to fallback far more directly.
    figure:
      caption: "What to check in an evaluation"
      rows:
        - label: "Predictor"
          value: "Can it recognize the activities?"
        - label: "Score"
          value: "Does it rank errors consistently?"
        - label: "Threshold"
          value: "How many cases are deferred?"
  - id: execution
    title: "Compare at the same amount of autonomy"
    text: >-
      In the robot simulation, policies with different thresholds could appear quite different simply because they acted on different fractions of cases. Matching realized autonomy makes it easier to isolate the effect of estimator choice on collisions and cost. The results support simple scores as a baseline for this gating task. The study also found weak detection of fine-grained semantic novelty.
    figure:
      caption: "Comparing at matched autonomy"
      rows:
        - label: "Threshold for each method"
          value: "Adjust separately"
        - label: "Realized autonomy"
          value: "Match across methods"
        - label: "Execution outcomes"
          value: "Compare collisions and cost"
---

{% include_relative _walkthrough.liquid %}
