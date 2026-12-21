---
title: "About"
layout: gridlay
sitemap: false
permalink: /about/
---


{% for member in site.data.pi %}
{::nomarkdown}
<div class="about-hero-card">
  <div class="about-hero-grid">
    <div class="about-portrait-col">
      <div class="about-portrait-frame">
        <img class="about-portrait" src="{{ site.url }}{{ site.baseurl }}/images/{{ member.photo }}" alt="{{ member.name }} portrait"/>
      </div>
    </div>
    <div class="about-info-col">
      <h2 class="about-name" data-preview-slot="pi-name">{{ member.name }}</h2>
      <p class="about-role" data-preview-slot="pi-role">{{ member.info }}</p>
      <div class="about-links" aria-label="Academic and professional links">
        {% if member.email %}<a class="about-link-btn" href="mailto:{{ member.email }}" target="_blank" rel="noopener noreferrer"><i class="fa fa-envelope" aria-hidden="true"></i><span>Email</span></a>{% endif %}
        {% if member.cv %}<a class="about-link-btn" href="{{ member.cv | relative_url }}" target="_blank" rel="noopener noreferrer"><i class="ai ai-cv" aria-hidden="true"></i><span>CV</span></a>{% endif %}
        {% if member.scholar %}<a class="about-link-btn" href="{{ member.scholar }}" target="_blank" rel="noopener noreferrer"><i class="ai ai-google-scholar" aria-hidden="true"></i><span>Google Scholar</span></a>{% endif %}
        {% if member.github %}<a class="about-link-btn" href="{{ member.github }}" target="_blank" rel="noopener noreferrer"><i class="fa fa-github" aria-hidden="true"></i><span>GitHub</span></a>{% endif %}
        {% if member.linkedin %}<a class="about-link-btn" href="{{ member.linkedin }}" target="_blank" rel="noopener noreferrer"><i class="fa fa-linkedin" aria-hidden="true"></i><span>LinkedIn</span></a>{% endif %}
        {% if member.researchgate %}<a class="about-link-btn" href="{{ member.researchgate }}" target="_blank" rel="noopener noreferrer"><i class="ai ai-researchgate" aria-hidden="true"></i><span>ResearchGate</span></a>{% endif %}
      </div>
      <div class="about-edu-block">
        <div class="about-edu-label">Education</div>
        <ul class="about-edu-list">
          {% for education in member.education %}<li{% if forloop.first %} data-preview-slot="pi-edu-first"{% endif %}>{{ education | replace: "-","&#8211;" }}</li>{% endfor %}
        </ul>
      </div>
      <div class="about-hero-bio-block" data-preview-slot="about-hero-bio" style="display: none;"></div>
    </div>
  </div>
</div>
{:/nomarkdown}
{% endfor %}

<div class="about-section jumbotron" data-preview-slot="about-committee" style="display: none;"></div>

{% if site.data.experience %}
<div class="about-section employment jumbotron">
  <h3>Employment History</h3>
  <ul class="employment-list">
    <li class="employment-entry" data-preview-slot="emp-prepend" style="display: none;"></li>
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
<div class="about-section teaching jumbotron" data-preview-slot="hide-when-faculty">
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

<div class="about-section jumbotron" data-preview-slot="show-when-faculty" style="display: none;">
  <h3>Students and Mentoring (ASPECT-AI Lab)</h3>
  <ul>
    {% for student in site.data.people %}
      <li>
        <strong>{{ student.name }}</strong>{% if student.role %} — {{ student.role }}{% endif %}{% if student.location %}, {{ student.location }}{% endif %}{% if student.degree or student.year %} ({% if student.degree %}{{ student.degree }}{% endif %}{% if student.degree and student.year %}, {% endif %}{% if student.year %}{{ student.year }}{% endif %}){% endif %}
      </li>
    {% endfor %}
  </ul>
  <p class="about-section-footer-links">
    <a href="{{ '/team/members/' | relative_url }}">View Current Students &amp; Alumni &rarr;</a>
    <span class="about-dot-sep" aria-hidden="true">&bull;</span>
    <a href="{{ '/team/' | relative_url }}">Explore ASPECT-AI Lab Opportunities &rarr;</a>
  </p>
</div>
{% endif %}

{::nomarkdown}
<div class="about-section jumbotron">
  <h3>Professional Memberships</h3>
  <div class="about-memberships-grid">
    {% for funder in site.data.funders %}<a class="about-membership-item" href="{{ funder.url }}" target="_blank" rel="noopener noreferrer"><img src="{{ site.url }}{{ site.baseurl }}/images/{{ funder.image }}" alt="{{ funder.name | default: 'Professional membership logo' }}"/></a>{% endfor %}
  </div>
</div>
{:/nomarkdown}


