---
title: "About"
layout: gridlay
sitemap: false
permalink: /about/
---


{% for member in site.data.pi %}

<div class="jumbotron">
<div class="row">
<div class="col-sm-4">
  <img src="{{ site.url }}{{ site.baseurl }}/images/{{ member.photo }}" width="100%" style="max-width:250px"/>
</div>
<div class="col-sm-8 col-xs-12">
  <h3 data-preview-slot="pi-name">{{ member.name }}</h3>
  <h4><i data-preview-slot="pi-role">{{ member.info }}</i></h4>
  {% if member.email %}<a href="mailto:{{ member.email }}" target="_blank"><i class="fa fa-envelope-square fa-3x"></i></a> {% endif %}
  {% if member.cv %} <a href="{{ member.cv | relative_url }}" target="_blank"><i class="ai ai-cv-square ai-3x"></i></a> {% endif %}
  {% if member.scholar %} <a href="{{ member.scholar }}" target="_blank"><i class="ai ai-google-scholar-square ai-3x"></i></a> {% endif %}
  {% if member.github %} <a href="{{ member.github }}" target="_blank"><i class="fa fa-github-square fa-3x"></i></a> {% endif %}
  {% if member.linkedin %} <a href="{{ member.linkedin }}" target="_blank"><i class="fa fa-linkedin-square fa-3x"></i></a> {% endif %}
  {% if member.researchgate %} <a href="{{ member.researchgate }}" target="_blank"><i class="ai ai-researchgate-square ai-3x"></i></a> {% endif %}

  <ul style="overflow: hidden">
    {% for education in member.education %}
      <li{% if forloop.first %} data-preview-slot="pi-edu-first"{% endif %}>{{ education | replace: "-","&#8211;" }}</li>
    {% endfor %}
  </ul>

</div>
</div>
</div>
{% endfor %}

{% if site.data.experience %}
<div class="about-section employment jumbotron">
  <h3>Employment History</h3>
  <ul class="employment-list">
    {% for e in site.data.experience %}
      <li class="employment-entry">
        <div class="entry-period"{% if forloop.first %} data-preview-slot="emp-first-period"{% endif %}>{{ e.period }}</div>
        <div class="entry-content">
          <div class="entry-title">{% if e.title %}{{ e.title }}{% endif %}{% if e.organization %}, <span class="entry-org">{{ e.organization }}</span>{% endif %}</div>
          {% if e.details and e.details.size > 0 %}
            <ul class="entry-details">
              {% for d in e.details %}
                <li>{{ d }}</li>
              {% endfor %}
            </ul>
          {% endif %}
        </div>
      </li>
    {% endfor %}
  </ul>
</div>
{% endif %}

{% comment %}
Teaching experience placed directly below Employment History
{% endcomment %}

{% if site.data.teaching_exp %}
<div class="about-section teaching jumbotron">
  <h3>Teaching Experience</h3>
  <ul class="teaching-list">
    {% for t in site.data.teaching_exp %}
      <li class="teaching-entry">
        <div class="teaching-period">{{ t.period }}</div>

        <div class="teaching-content">
          <div class="teaching-title">{{ t.title }}</div>
          {% if t.organization %}
            <div class="teaching-org">{{ t.organization }}</div>
          {% endif %}

          {% if t.courses and t.courses.size > 0 %}
            <ul class="teaching-courses" aria-label="Courses taught">
              {% for c in t.courses %}
                <li class="course">{{ c }}</li>
              {% endfor %}
            </ul>
          {% endif %}
        </div>
      </li>
    {% endfor %}
  </ul>
</div>
{% endif %}

{% if site.data.grants %}

<div class="about-section grants jumbotron">
  <h3>Grants</h3>
  <ul class="awards-list grants-list">
    {% for grant in site.data.grants %}
      <li class="award-entry">
        <div class="award-year">{% if grant.year %}{{ grant.year }}{% endif %}</div>
        <div class="award-body">
          <strong>{{ grant.title }}</strong>
          {% if grant.program %}, {{ grant.program }}{% endif %}
          {% if grant.institution %}, {{ grant.institution }}{% endif %}
          {% if grant.country %} — {{ grant.country }}{% endif %}
          {% if grant.value %} — {{ grant.value }}{% endif %}
        </div>
      </li>
    {% endfor %}
  </ul>
</div>
{% endif %}

{% if site.data.awards %}
<div class="about-section awards jumbotron">
  <h3>Awards & Scholarships</h3>
  <ul class="awards-list">
    {% for item in site.data.awards %}
      <li class="award-entry">
        <div class="award-year">{{ item.year }}</div>
        <div class="award-body"><strong>{{ item.title }}</strong>{% if item.institution %}, {{ item.institution }}{% endif %}{% if item.value %} — {{ item.value }}{% endif %}</div>
      </li>
    {% endfor %}
  </ul>
</div>
{% endif %}

{% if site.data.people %}

<div class="jumbotron">
  <h3>Students and Mentoring (ASPECT-AI Lab)</h3>
  <ul>
    {% for student in site.data.people %}
      <li>
        <strong>{{ student.name }}</strong>{% if student.role %} — {{ student.role }}{% endif %}{% if student.location %}, {{ student.location }}{% endif %}{% if student.degree or student.year %} ({% if student.degree %}{{ student.degree }}{% endif %}{% if student.degree and student.year %}, {% endif %}{% if student.year %}{{ student.year }}{% endif %}){% endif %}
      </li>
    {% endfor %}
  </ul>
  <p style="margin-bottom: 0;">
    <a href="{{ '/team/members/' | relative_url }}">View Current Students &amp; Alumni &rarr;</a>
    &nbsp;&bull;&nbsp;
    <a href="{{ '/team/' | relative_url }}">Explore ASPECT-AI Lab Opportunities &rarr;</a>
  </p>
</div>
{% endif %}

<div class="jumbotron">
  <h4>Professional Memberships</h4>
  <div style='display:block; text-align:center; margin-left:auto; margin-right:auto;'>
  {% for funder in site.data.funders %}<a href="{{ funder.url }}" target="_blank"><img src='{{ site.url }}{{ site.baseurl }}/images/{{ funder.image }}' style='max-height: 80px; max-width: 200px; margin: 1%'/></a>{% endfor %}
  </div>
</div>


