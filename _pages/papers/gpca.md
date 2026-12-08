---
layout: default
title: "Human-Interpretable Uncertainty Explanations for Point Cloud Registration"
permalink: /papers/gpca/
nav: false
venue: "ICRA 2026 · Vienna"
authors: "Johannes A. Gaus · Loris Schneider · Yitian Shi · Jongseok Lee · Rania Rayyes · Rudolph Triebel"
paper_url: "https://arxiv.org/abs/2509.18786"
paper_label: "Read on arXiv"
description: "When two 3D scans fail to align, an explanation of the uncertainty can suggest what to try next."
next_paper:
  url: /papers/super/
  title: "SUPER"
steps:
  - id: alignment
    title: "Why two scans might fail to align"
    text: >-
      A point cloud is a set of 3D points sampled from a scene. Iterative Closest Point (ICP) repeatedly matches points and updates the estimated transformation between two scans. Noisy measurements, a poor starting pose, and limited overlap can all lead to a bad alignment. These causes can look similar if the only output is a single uncertainty score.
    figure:
      caption: "Three causes, three possible checks"
      rows:
        - label: "Noisy points"
          value: "Inspect the measurements"
        - label: "Poor starting pose"
          value: "Improve the initial guess"
        - label: "Limited overlap"
          value: "Look for a more informative view"
      note: "Example responses an operator could try."
  - id: attributing-causes
    title: "How GP-CA identifies likely causes"
    text: >-
      Gaussian Process Concept Attribution (GP-CA) uses learned representations of point clouds and examples of recognizable failure sources. It estimates uncertainty and associates it with interpretable concepts. A concept score describes evidence for a cause such as limited overlap. The method also estimates how uncertain the concept prediction itself is.
    figure:
      caption: "Two outputs with different meanings"
      rows:
        - label: "Concept score"
          value: "How strongly is a source supported?"
        - label: "Predictive variance"
          value: "How uncertain is that attribution?"
  - id: learning
    title: "Use uncertain cases to choose what to label"
    text: >-
      Labeling every registration attempt is expensive. Active learning selects informative cases for annotation, and the added examples can help the model identify sources of uncertainty that it did not describe before. This links the uncertainty estimate to a concrete next step in training.
    figure:
      caption: "The labeling loop"
      rows:
        - label: "Estimate"
          value: "Concept scores and uncertainty"
        - label: "Query"
          value: "An informative registration"
        - label: "Update"
          value: "Fit with the new label"
  - id: experiments
    title: "Test the explanations on a robot"
    text: >-
      The study evaluates GP-CA on three public datasets and in a real robot experiment. It compares attribution accuracy, runtime, and how quickly performance improves as labels are added. The experiments connect the explanation to practical recovery, where identifying the dominant problem can guide another registration attempt.
    figure:
      caption: "How the method was evaluated"
      rows:
        - label: "Public data"
          value: "Three datasets"
        - label: "Physical system"
          value: "Robot experiment"
        - label: "Ablations"
          value: "Test design choices"
---

{% include_relative _walkthrough.liquid %}
