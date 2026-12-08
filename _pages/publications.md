---
layout: page
permalink: /publications/
title: publications
description: Research publications and preprints by Johannes Gaus.
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<link rel="stylesheet" href="{{ '/assets/css/academic.css' | relative_url }}">

<div class="academic-page">
  <section class="academic-hero">
    <div class="signal-orbit" aria-hidden="true"><span></span><span></span><span></span></div>
    <div class="academic-kicker">Publications</div>
    <h1>Research papers</h1>
    <p class="academic-lead">Papers on uncertainty, human intention prediction, and robot autonomy. Each entry links to the original research and a walkthrough of its main ideas.</p>
    <div class="academic-actions">
      <a class="academic-button" href="{{ '/papers/grouping-loss/study-guide/' | relative_url }}">Grouping Loss study guide</a>
    </div>
  </section>
</div>

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

{% capture publication_list %}{% bibliography %}{% endcapture %}
{% assign published_paper_prefix = site.url | append: '/papers/' %}
{% assign local_paper_prefix = '/papers/' | relative_url %}
{{ publication_list | replace: published_paper_prefix, local_paper_prefix | replace: '>HTML</a>', '>Walkthrough</a>' }}

</div>
