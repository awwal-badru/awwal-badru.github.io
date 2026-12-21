---
title: "Publications"
layout: gridlay
sitemap: false
permalink: /publications/
years: [2016, 2017, 2018, 2019, 2020, 2021]
---

<div class="about-section jumbotron">
<h3>Refereed journal articles</h3>
{% bibliography --query @article %}
</div>

<div class="about-section jumbotron">
<h3>Refereed conference proceedings</h3>
{% bibliography --query @inproceedings %}
</div>

<div class="about-section jumbotron">
<h3>Preprints</h3>
{% bibliography --query @unpublished[keywords=preprint] %}
</div>

<div class="about-section jumbotron">
<h3>Work in Progress</h3>
{% bibliography --query @unpublished[keywords=wip] %}
</div>