---
layout: default
title: "GUARD: Uncertainty-Aware Collision Avoidance"
permalink: /papers/guard/
nav: false
venue: "IROS 2026 submission"
authors: "Johannes A. Gaus · Junheon Yoon · Woo-Jeong Baek · Seungwon Choi · Suhan Park · Jaeheung Park"
paper_url: "https://arxiv.org/abs/2509.23312"
paper_label: "Read on arXiv"
description: "GUARD uses uncertainty about an obstacle’s location to decide how much room a robot arm should leave and how quickly it should move."
next_paper:
  url: /papers/grouping-loss/
  title: "Grouping Loss After Recalibration"
steps:
  - id: the-obstacle
    title: "Collision avoidance starts with a perception estimate"
    text: >-
      A robot arm following a path needs to know where nearby obstacles are. The controller can plan around an estimated obstacle position, but that position may be unreliable when point clouds are noisy or only partially visible. GUARD connects that uncertainty to the controller’s constraints and speed.
    figure:
      caption: "From perception to motion"
      rows:
        - label: "Point clouds"
          value: "Estimate obstacle pose"
        - label: "Registration"
          value: "Estimate uncertainty and its sources"
        - label: "Predictive controller"
          value: "Adjust clearance and speed"
  - id: perception
    title: "Use the likely source to adjust registration"
    text: >-
      The perception module aligns point clouds with iterative closest point (ICP). It uses residuals and concept scores to estimate uncertainty and the probable causes. When the evidence warrants an update, probabilistic kernel optimization adjusts the alignment parameters within allowed bounds. If the control deadline is close, the method can skip that adaptation step.
    figure:
      caption: "When the registration looks unreliable"
      rows:
        - label: "Sufficient evidence"
          value: "Adjust registration parameters"
        - label: "Deadline approaching"
          value: "Use the current uncertainty estimate"
        - label: "A cause persists"
          value: "Consider changing viewpoint"
  - id: clearance
    title: "How uncertainty changes clearance and speed"
    text: >-
      The model-predictive contouring controller tries to keep the arm near its reference path while limiting collision risk. As the perception risk score increases, GUARD enlarges the effective obstacle radius and safety margin, raises the penalty for relaxing barrier constraints, and lowers the desired speed.
    equation: "r<sub>effective</sub> = r<sub>obstacle</sub> + κ<sub>r</sub>ρ"
    math_note: "Here ρ is the bounded perception risk score and κr sets how much the effective radius grows with risk."
    figure:
      caption: "The same obstacle, different clearance"
      rows:
        - label: "Lower perception risk"
          value: "Less added clearance"
        - label: "Higher perception risk"
          value: "More clearance and lower speed"
      note: "The rows show the direction of the adjustment, not measured distances."
  - id: testing
    title: "Tests on point clouds and a robot arm"
    text: >-
      The paper compares point-cloud alignment on synthetic shapes and studies a seven-joint robot arm following a 3D path near a moving obstacle. The alignment experiments show a trade-off between residual error and computation time. The arm experiment shows how the controller adapts to uncertainty. Safety still depends on the perception estimates, the controller’s approximations, and its assumptions.
    figure:
      caption: "Two parts of the evaluation"
      rows:
        - label: "Synthetic point clouds"
          value: "Alignment residuals and runtime"
        - label: "Arm near a moving obstacle"
          value: "Robot-to-obstacle distance"
---

{% include_relative _walkthrough.liquid %}
