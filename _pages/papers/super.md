---
layout: default
title: "SUPER: Risk Assessment in Visual-Inertial Odometry"
permalink: /papers/super/
nav: false
venue: "Under review"
authors: "Johannes A. Gaus · Daniel Häufle · Woo-Jeong Baek"
paper_url: "https://arxiv.org/abs/2512.14189"
paper_label: "Read on arXiv"
description: "SUPER uses quantities an odometry system already computes to warn when its estimated trajectory is becoming unreliable."
next_paper:
  url: /papers/guard/
  title: "GUARD"
steps:
  - id: pose-tracking
    title: "Early signs of unreliable motion estimates"
    text: >-
      Visual-inertial odometry estimates motion from camera images and inertial measurements. It may keep producing a plausible path as image features disappear or their geometry becomes less informative. In deployment, the true trajectory is usually unavailable, so a warning must come from the estimator itself.
    figure:
      caption: "What the estimator has at runtime"
      rows:
        - label: "Camera and inertial observations"
          value: "Available"
        - label: "Residuals and optimization matrices"
          value: "Available"
        - label: "Ground-truth trajectory"
          value: "Used for evaluation"
  - id: sensitivity
    title: "How sensitive is the estimated pose?"
    text: >-
      Near a solution, linearizing an optimization problem lets us estimate how a small change in the inputs would move the solution. A poorly constrained direction may amplify a small disturbance. SUPER uses Schur complement blocks of the Gauss–Newton normal matrix to capture how uncertainty propagates through the coupled estimation problem.
    equation: "H Δx ≈ −Δg"
    math_note: "In a local linear approximation, H describes the curvature of the optimization problem and Δg is a change in its gradient. Δx is the resulting change in the estimated state."
    figure:
      caption: "The same disturbance can have different effects"
      rows:
        - label: "Well-constrained geometry"
          value: "Smaller change in the estimate"
        - label: "Weakly constrained geometry"
          value: "Larger change in the estimate"
      note: "Conceptual illustration of sensitivity."
  - id: warning
    title: "When the warning triggers recovery"
    text: >-
      The risk indicator uses residual magnitude, geometric conditioning, and recent trends. A brief disturbance need not trigger the same response as a sustained rise in risk. The paper tests a policy that stops or relocalizes when the signal stays elevated, using sequence-specific thresholds in that evaluation.
    figure:
      caption: "From a frame score to a response"
      rows:
        - label: "Each frame"
          value: "Estimate risk"
        - label: "Across recent frames"
          value: "Check persistence"
        - label: "Sustained high risk"
          value: "Stop or relocalize"
  - id: evaluation
    title: "What the benchmarks show"
    text: >-
      The paper evaluates the indicator on EuRoC, KITTI, and TUM-VI, including observations with injected noise or occlusion. The reported implementation adds less than 0.2% backend CPU cost. The score serves as a warning signal for the tested settings. A new deployment would still need to choose and evaluate its own recovery policy.
    figure:
      caption: "Evaluation at a glance"
      rows:
        - label: "Benchmarks"
          value: "EuRoC, KITTI, TUM-VI"
        - label: "Additional CPU cost"
          value: "<0.2%"
        - label: "Example response"
          value: "Stop or relocalize"
---

{% include_relative _walkthrough.liquid %}
