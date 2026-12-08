---
layout: default
title: "When to Act"
permalink: /papers/when-to-act/
nav: false
venue: "BioRob 2026 submission"
authors: "Johannes A. Gaus · Winfried Ilg · Daniel Haeufle"
paper_url: "https://arxiv.org/abs/2601.04982"
paper_label: "Read on arXiv"
description: "An assistive device needs to predict what a person will do and decide when that prediction is reliable enough to use."
next_paper:
  url: /papers/gpca/
  title: "GP-CA"
steps:
  - id: before-assisting
    title: "The decision comes before the movement"
    text: >-
      Consider a device assisting someone at a table. It must choose whether to help based on the signals available now, before the next action is known. A prediction can be correct most often among the available options and still be too uncertain to justify moving the device.
    figure:
      caption: "From observation to assistance"
      rows:
        - label: "Observe"
          value: "Recent activity and context"
        - label: "Predict"
          value: "Next action"
        - label: "Decide"
          value: "Assist or hold"
  - id: observed-reliability
    title: "Check confidence against observed accuracy"
    text: >-
      A model can assign 90% confidence to a set of predictions that are correct much less often. The paper fits post-hoc calibration on held-out data and checks how closely the resulting scores match observed correctness. A score of 90% is interpretable when predictions near that score are correct about nine times in ten under the conditions tested.
    figure:
      caption: "What 90% confidence should describe"
      rows:
        - label: "Predictions with similar confidence"
          value: "A group of cases"
        - label: "Fraction correct in that group"
          value: "About 90%"
      note: "Illustration of calibration, independent of the experiment’s measured values."
  - id: the-action-rule
    title: "Turn calibrated confidence into a rule"
    text: >-
      A basic gate starts assistance when calibrated confidence reaches a chosen threshold. The paper’s replay adds a lower threshold for stopping and a brief pause after each switch. This keeps small changes in confidence from switching assistance on and off repeatedly.
    equation: "Start if p<sub>cal</sub> ≥ τ<sub>on</sub>. Stop if p<sub>cal</sub> &lt; τ<sub>off</sub>."
    math_note: "p<sub>cal</sub> is the calibrated confidence. Between the two thresholds, the device keeps its current state."
    figure:
      caption: "Example with an 80% start and 70% stop threshold"
      rows:
        - label: "Calibrated score 88%"
          value: "Start assistance"
        - label: "Calibrated score 75%"
          value: "Keep current state"
        - label: "Calibrated score 68%"
          value: "Stop or keep waiting"
      note: "Illustrative scores and thresholds."
  - id: results
    title: "Calibration improved while accuracy held steady"
    text: >-
      On EGTEA Gaze+, isotonic regression on the top-class confidence reduced expected calibration error from 0.403 to 0.039. Top-1 accuracy stayed close to 40%. The result concerns how well the scores describe correctness, and the gate was evaluated by replaying recorded predictions. Testing a physical device would require checking both how often it assists and how often those assists are appropriate.
    figure:
      caption: "Expected calibration error on EGTEA Gaze+"
      rows:
        - label: "Before calibration"
          value: "≈0.40"
          bar: 80
        - label: "After calibration"
          value: "≈0.04"
          bar: 8
      note: "Approximate results from the paper. Bars share a 0–0.50 scale."
---

{% include_relative _walkthrough.liquid %}
