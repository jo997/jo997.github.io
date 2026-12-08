---
layout: default
title: "Grouping Loss After Recalibration: Effects of Predictor Strength and Predictive Averaging"
permalink: /papers/grouping-loss/
nav: false
venue: "Transactions on Machine Learning Research"
authors: "Johannes A. Gaus · Winfried Ilg · Daniel Haeufle"
paper_url: "https://openreview.net/forum?id=nSLuW2hFNF"
paper_label: "Read on OpenReview"
description: "A calibrated model can give the same score to cases where an event is much more likely in one than the other. Grouping loss measures how much those underlying probabilities differ."
guide: /papers/grouping-loss/study-guide/
next_paper:
  url: /papers/drift-monitoring/
  title: "Beyond Drift Detection"
steps:
  - id: the-same-score
    title: "Two situations, one score"
    text: >-
      Imagine a robot predicting whether someone will reach for a cup in the next two seconds. A person already preparing to move might reach 85% of the time. A person who is only looking at the cup might reach 35% of the time. If both situations occur equally often, a model that always predicts 60% is perfectly calibrated for this example. The score still gives the robot no way to tell the two situations apart.
    figure:
      caption: "A reach within two seconds"
      rows:
        - label: "Preparing to move"
          value: "85%"
          bar: 85
        - label: "Looking at the cup"
          value: "35%"
          bar: 35
        - label: "Single score for both"
          value: "60%"
          bar: 60
      note: "Illustrative probabilities from the paper’s opening example."
  - id: recalibration
    title: "Changing a score leaves its group intact"
    text: >-
      Grouping loss measures how much the true event probability varies among inputs with the same score. In the cup example, the two probabilities lie 0.25 above and below their shared average, so the binary grouping loss is 0.25² = 0.0625. A strictly monotone transformation can relabel a score, but every input with that score moves with it. An improved predictor can instead assign distinct scores if it uses information that the original score discarded.
    equation: "GL = E[Var(η(X) | S)]"
    math_note: "For a single event, η(X) is its true probability given the input and S is the reported score. The paper adds the corresponding losses over classes."
    figure:
      caption: "What happens to the two situations?"
      rows:
        - label: "Original predictor"
          value: "Same score"
        - label: "Strictly monotone recalibration"
          value: "Same group"
        - label: "Predictor that distinguishes cues"
          value: "Separate groups"
  - id: score-audit
    title: "What the Brier score can tell us"
    text: >-
      The Brier score averages squared probability errors. Comparing two predictors on the same population cancels the irreducible part of that error. After class-wise recalibration, the remaining score difference consists of the grouping-loss difference plus the difference in residual calibration loss.

      This gives a certified interval only if valid population bounds on the calibration terms are available. With real data, judges may disagree and each input’s true class probabilities are unknown. CIFAR-10H annotator responses provide a proxy that the paper evaluates separately from its representation-based diagnostic.
    equation: "ΔBrier<sub>recal</sub> = ΔGrouping loss + ΔCalibration loss<sub>recal</sub>"
    math_note: "Here Δ is the reference predictor’s loss minus the comparison predictor’s loss. A positive Δ grouping loss favors the comparison predictor."
    figure:
      caption: "Interpreting the score comparison"
      rows:
        - label: "Synthetic data with known probabilities"
          value: "Population check"
        - label: "Repeated human judgments"
          value: "Proxy"
        - label: "Residual calibration estimated from data"
          value: "Diagnostic"
  - id: evidence
    title: "What stronger predictors and ensembles changed"
    text: >-
      On CIFAR-10H, five-member ResNet-18 ensembles lowered proxy grouping loss in all eight training blocks, by 0.0130 on average. A stronger single network could also do better than an ensemble. Label smoothing went the other way: proxy grouping loss increased while accuracy stayed nearly the same.

      In a separate abstention experiment, the system kept the 90% most confident predictions. Error among those predictions fell from 1.94% to 1.19%. Swapping confidence rankings and predicted labels indicated that most of the gain came from choosing which cases to keep. This experiment does not establish that lower grouping loss caused the ranking improvement.
    figure:
      caption: "Error among predictions kept at 90% coverage"
      rows:
        - label: "Single model"
          value: "1.94%"
          bar: 77.6
        - label: "Five-member ensemble"
          value: "1.19%"
          bar: 47.6
      note: "Figure 7 of the paper. Bars share a 0–2.5% scale."
---

{% include_relative _walkthrough.liquid %}
