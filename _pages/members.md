---
title: "Current Students & Alumni | ASPECT-AI Lab"
layout: gridlay
wide: true
sitemap: false
permalink: /team/members/
---

<div class="lab-subnav" markdown="0">
  <a href="{{ '/team/' | relative_url }}" class="lab-subnav-link">
    <i class="fa fa-flask"></i> Lab Overview &amp; Opportunities
  </a>
  <a href="{{ '/team/members/' | relative_url }}" class="lab-subnav-link is-active">
    <i class="fa fa-users"></i> Current Students &amp; Alumni
  </a>
</div>

<div class="lab-hero-card" markdown="0">
  <span class="lab-acronym-pill"><i class="fa fa-users"></i> ASPECT-AI Lab People</span>
  <h1 class="lab-hero-title">Current Students &amp; Lab Alumni</h1>
  <div class="lab-hero-subtitle">Adaptive Software &amp; Pedagogical Computing Technologies in AI</div>
  <p class="lab-hero-desc">
    Meet the undergraduate researchers, mentored student contributors, and graduating alumni of <strong>ASPECT-AI Lab</strong> who design, build, and evaluate adaptive educational software and computing education research tools.
  </p>
  <div class="lab-hero-actions">
    <a href="{{ '/team/#apply-form' | relative_url }}" class="lab-apply-link"><i class="fa fa-pencil-square-o"></i> Apply to Join ASPECT-AI Lab</a>
    <a href="{{ '/team/' | relative_url }}" class="lab-outline-btn"><i class="fa fa-arrow-left"></i> Back to Research Opportunities</a>
  </div>
</div>

### Current Lab Students

{% assign active_students = site.data.team_members | where_exp: "m", "m.status != 'open'" %}
{% if active_students and active_students.size > 0 %}
<div class="lab-team-grid" markdown="0">
{% for member in active_students %}
  <div class="lab-member-card">
    <div>
      <div class="lab-member-header">
        {% if member.photo %}
          <img src="{{ site.url }}{{ site.baseurl }}/images/{{ member.photo }}" alt="{{ member.name }}" class="lab-member-avatar" />
        {% else %}
          <div class="lab-avatar-placeholder"><i class="fa {{ member.icon | default: 'fa-graduation-cap' }}"></i></div>
        {% endif %}
        <div class="lab-member-meta">
          <h4 class="lab-member-name">{{ member.name }}</h4>
          <div class="lab-member-role">{{ member.role | default: "Undergraduate Researcher" }}</div>
        </div>
      </div>

      <div class="lab-member-badges">
        {% if member.status %}<span class="lab-status-badge">{{ member.status }}</span>{% endif %}
        {% if member.degree %}<span class="lab-meta-badge">{{ member.degree }}</span>{% endif %}
        {% if member.year %}<span class="lab-meta-badge">{{ member.year }}</span>{% endif %}
      </div>

      {% if member.project %}
        <div class="lab-member-project"><i class="fa fa-folder-open-o mr-1"></i> Project: {{ member.project }}</div>
      {% endif %}
      {% if member.info %}
        <p class="lab-member-desc">{{ member.info }}</p>
      {% endif %}
    </div>

    {% if member.website or member.github or member.linkedin or member.scholar or member.email %}
    <div class="lab-member-footer">
      <div class="lab-social-row" style="margin-bottom: 0;">
        {% if member.website %}<a href="{{ member.website }}" target="_blank" title="Website"><i class="fa fa-home"></i></a>{% endif %}
        {% if member.github %}<a href="{{ member.github }}" target="_blank" title="GitHub"><i class="fa fa-github-square"></i></a>{% endif %}
        {% if member.linkedin %}<a href="{{ member.linkedin }}" target="_blank" title="LinkedIn"><i class="fa fa-linkedin-square"></i></a>{% endif %}
        {% if member.scholar %}<a href="{{ member.scholar }}" target="_blank" title="Google Scholar"><i class="ai ai-google-scholar-square"></i></a>{% endif %}
        {% if member.email %}<a href="mailto:{{ member.email }}" target="_blank" title="Email"><i class="fa fa-envelope-square"></i></a>{% endif %}
      </div>
    </div>
    {% endif %}
  </div>
{% endfor %}
</div>
{% else %}
<div class="lab-empty-card" markdown="0">
  <p class="lab-member-desc" style="margin-bottom: 0.9rem;">
    <strong>ASPECT-AI Lab</strong> is currently recruiting undergraduate student researchers across Educational Research, Software Engineering, Learning Analytics, and Recommendation Engine tracks. Confirmed student researchers will be showcased here.
  </p>
  <a href="{{ '/team/#apply-form' | relative_url }}" class="lab-apply-link">
    <i class="fa fa-pencil-square-o"></i> Explore Open Roles &amp; Apply
  </a>
</div>
{% endif %}

{% if site.data.people and site.data.people.size > 0 %}
### Mentored Undergraduate Students &amp; Tracks

<div class="lab-mentoring-card" markdown="0">
  <ul class="lab-mentoring-list">
    {% for student in site.data.people %}
      <li class="lab-mentoring-item">
        <div class="lab-mentoring-main">
          <div class="lab-mentoring-name">{{ student.name }}</div>
          <div class="lab-mentoring-meta">
            {% if student.role %}{{ student.role }}{% endif %}{% if student.project %} &bull; {{ student.project }}{% endif %}
          </div>
        </div>
        <div class="lab-member-badges" style="margin-bottom: 0;">
          {% if student.degree %}<span class="lab-meta-badge">{{ student.degree }}</span>{% endif %}
          {% if student.year %}<span class="lab-meta-badge">{{ student.year }}</span>{% endif %}
          {% if student.status %}<span class="lab-status-badge">{{ student.status }}</span>{% endif %}
        </div>
      </li>
    {% endfor %}
  </ul>
</div>
{% endif %}

### Lab Alumni

{% if site.data.alumni and site.data.alumni.size > 0 %}
<div class="lab-team-grid" markdown="0">
{% for member in site.data.alumni %}
  <div class="lab-member-card">
    <div>
      <div class="lab-member-header">
        {% if member.photo %}
          <img src="{{ site.url }}{{ site.baseurl }}/images/{{ member.photo }}" alt="{{ member.name }}" class="lab-member-avatar" />
        {% else %}
          <div class="lab-avatar-placeholder"><i class="fa fa-graduation-cap"></i></div>
        {% endif %}
        <div class="lab-member-meta">
          <h4 class="lab-member-name">{{ member.name }}</h4>
          <div class="lab-member-role">{{ member.role | default: "Undergraduate Alumni" }}</div>
        </div>
      </div>
      <div class="lab-member-badges">
        {% if member.degree %}<span class="lab-meta-badge">{{ member.degree }}</span>{% endif %}
        {% if member.duration %}<span class="lab-status-badge">{{ member.duration }}</span>{% endif %}
      </div>
      {% if member.project %}
        <div class="lab-member-project"><i class="fa fa-folder-open-o mr-1"></i> {{ member.project }}</div>
      {% endif %}
      {% if member.info %}
        <p class="lab-member-desc">{{ member.info }}</p>
      {% endif %}
    </div>
    {% if member.email or member.linkedin or member.github %}
    <div class="lab-member-footer">
      <div class="lab-social-row" style="margin-bottom: 0;">
        {% if member.email %}<a href="mailto:{{ member.email }}" target="_blank" title="Email"><i class="fa fa-envelope-square"></i></a>{% endif %}
        {% if member.linkedin %}<a href="{{ member.linkedin }}" target="_blank" title="LinkedIn"><i class="fa fa-linkedin-square"></i></a>{% endif %}
        {% if member.github %}<a href="{{ member.github }}" target="_blank" title="GitHub"><i class="fa fa-github-square"></i></a>{% endif %}
      </div>
    </div>
    {% endif %}
  </div>
{% endfor %}
</div>
{% else %}
<div class="lab-empty-card" markdown="0">
  <p class="lab-member-desc" style="margin-bottom: 0;">
    <strong>ASPECT-AI Lab</strong> is actively building its undergraduate research cohort. Graduating undergraduate researchers and their placements in graduate programs and software engineering roles will be featured here.
  </p>
</div>
{% endif %}
