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
    Meet the approved undergraduate researchers, mentored student contributors, and graduating alumni of <strong>ASPECT-AI Lab</strong> who design, build, and evaluate adaptive educational software and computing education research tools.
  </p>
  <div class="lab-hero-actions">
    <a href="{{ '/team/#apply-form' | relative_url }}" class="lab-apply-link"><i class="fa fa-pencil-square-o"></i> Apply to Join ASPECT-AI Lab</a>
    <a href="{{ '/team/' | relative_url }}" class="lab-outline-btn"><i class="fa fa-arrow-left"></i> Back to Research Opportunities</a>
  </div>
</div>

### Current Lab Students

{% assign active_students = site.data.team_members | where_exp: "m", "m.status != 'open'" %}

<div id="lab-board-loading" class="lab-board-loading" style="display: none;" markdown="0">
  <i class="fa fa-spinner fa-spin"></i> Loading approved student researchers...
</div>

<div id="current-students-board" class="lab-team-grid" {% unless active_students and active_students.size > 0 %}style="display: none;"{% endunless %} markdown="0">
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
        <span class="lab-approved-badge"><i class="fa fa-check-circle"></i> Approved</span>
        {% if member.year %}<span class="lab-meta-badge">{{ member.year }}</span>{% endif %}
        {% if member.degree %}<span class="lab-meta-badge">{{ member.degree }}</span>{% endif %}
      </div>

      <div class="lab-student-details">
        {% if member.department %}
          <div class="lab-detail-line"><span class="lab-detail-label">Department:</span> {{ member.department }}</div>
        {% endif %}
        {% if member.interests %}
          <div class="lab-detail-line"><span class="lab-detail-label">Area of Interest:</span> {{ member.interests }}</div>
        {% endif %}
        {% if member.project %}
          <div class="lab-detail-line"><span class="lab-detail-label">Project:</span> {{ member.project }}</div>
        {% endif %}
      </div>

      {% if member.info %}
        <p class="lab-member-desc">{{ member.info }}</p>
      {% endif %}
    </div>

    {% if member.website or member.github or member.linkedin or member.scholar %}
    <div class="lab-member-footer">
      <div class="lab-social-row" style="margin-bottom: 0;">
        {% if member.website %}<a href="{{ member.website }}" target="_blank" title="Website"><i class="fa fa-home"></i></a>{% endif %}
        {% if member.github %}<a href="{{ member.github }}" target="_blank" title="GitHub"><i class="fa fa-github-square"></i></a>{% endif %}
        {% if member.linkedin %}<a href="{{ member.linkedin }}" target="_blank" title="LinkedIn"><i class="fa fa-linkedin-square"></i></a>{% endif %}
        {% if member.scholar %}<a href="{{ member.scholar }}" target="_blank" title="Google Scholar"><i class="ai ai-google-scholar-square"></i></a>{% endif %}
      </div>
    </div>
    {% endif %}
  </div>
{% endfor %}
</div>

<div id="students-empty-state" class="lab-empty-card" {% if active_students and active_students.size > 0 %}style="display: none;"{% endif %} markdown="0">
  <p class="lab-member-desc" style="margin-bottom: 0.9rem;">
    <strong>ASPECT-AI Lab</strong> is currently reviewing undergraduate applications across Educational Research, Software Engineering, Learning Analytics, and Recommendation Engine tracks. Approved student researchers and their focus areas will appear here as cards.
  </p>
  <a href="{{ '/team/#apply-form' | relative_url }}" class="lab-apply-link">
    <i class="fa fa-pencil-square-o"></i> Explore Open Roles &amp; Apply
  </a>
</div>

{% comment %}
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
{% endcomment %}

### Lab Alumni

<div id="lab-alumni-board" class="lab-team-grid" {% unless site.data.alumni and site.data.alumni.size > 0 %}style="display: none;"{% endunless %} markdown="0">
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
        <span class="lab-alumni-badge"><i class="fa fa-graduation-cap"></i> Alumni</span>
        {% if member.degree %}<span class="lab-meta-badge">{{ member.degree }}</span>{% endif %}
        {% if member.duration %}<span class="lab-status-badge">{{ member.duration }}</span>{% endif %}
      </div>
      {% if member.placement or member.info %}
        <div class="lab-placement-box">
          <span class="lab-placement-title"><i class="fa fa-briefcase mr-1"></i> Next Destination</span>
          {{ member.placement | default: member.info }}
        </div>
      {% endif %}
      <div class="lab-student-details">
        {% if member.department %}
          <div class="lab-detail-line"><span class="lab-detail-label">Department:</span> {{ member.department }}</div>
        {% endif %}
        {% if member.interests %}
          <div class="lab-detail-line"><span class="lab-detail-label">Area of Interest:</span> {{ member.interests }}</div>
        {% endif %}
        {% if member.project %}
          <div class="lab-detail-line"><span class="lab-detail-label">Lab Project:</span> {{ member.project }}</div>
        {% endif %}
      </div>
    </div>
    {% if member.linkedin or member.github %}
    <div class="lab-member-footer">
      <div class="lab-social-row" style="margin-bottom: 0;">
        {% if member.linkedin %}<a href="{{ member.linkedin }}" target="_blank" title="LinkedIn"><i class="fa fa-linkedin-square"></i></a>{% endif %}
        {% if member.github %}<a href="{{ member.github }}" target="_blank" title="GitHub"><i class="fa fa-github-square"></i></a>{% endif %}
      </div>
    </div>
    {% endif %}
  </div>
{% endfor %}
</div>

<div id="alumni-empty-state" class="lab-empty-card" {% if site.data.alumni and site.data.alumni.size > 0 %}style="display: none;"{% endif %} markdown="0">
  <p class="lab-member-desc" style="margin-bottom: 0;">
    <strong>ASPECT-AI Lab</strong> is actively building its undergraduate research cohort. Graduating undergraduate researchers and their placements in graduate programs and software engineering roles will be featured here.
  </p>
</div>

<script>
  const MEMBERS_SHEET_ENDPOINT = "{{ site.aspect_ai_form_endpoint | strip }}";

  function createDetailLine(labelText, valueText) {
    if (!valueText) return null;
    const line = document.createElement('div');
    line.className = 'lab-detail-line';

    const label = document.createElement('span');
    label.className = 'lab-detail-label';
    label.textContent = labelText + ':';

    line.appendChild(label);
    line.appendChild(document.createTextNode(' ' + valueText));
    return line;
  }

  function buildApprovedStudentCard(student) {
    const card = document.createElement('div');
    card.className = 'lab-member-card';

    const top = document.createElement('div');

    // Header (icon avatar + name + role label)
    const header = document.createElement('div');
    header.className = 'lab-member-header';

    const avatar = document.createElement('div');
    avatar.className = 'lab-avatar-placeholder';
    const icon = document.createElement('i');
    icon.className = 'fa fa-graduation-cap';
    avatar.appendChild(icon);

    const meta = document.createElement('div');
    meta.className = 'lab-member-meta';

    const nameEl = document.createElement('h4');
    nameEl.className = 'lab-member-name';
    nameEl.textContent = student.full_name || 'Undergraduate Researcher';

    const roleEl = document.createElement('div');
    roleEl.className = 'lab-member-role';
    roleEl.textContent = 'Undergraduate Researcher';

    meta.appendChild(nameEl);
    meta.appendChild(roleEl);
    header.appendChild(avatar);
    header.appendChild(meta);

    // Badges (Approved + Level)
    const badges = document.createElement('div');
    badges.className = 'lab-member-badges';

    const approvedBadge = document.createElement('span');
    approvedBadge.className = 'lab-approved-badge';
    const checkIcon = document.createElement('i');
    checkIcon.className = 'fa fa-check-circle';
    checkIcon.style.marginRight = '0.25rem';
    approvedBadge.appendChild(checkIcon);
    approvedBadge.appendChild(document.createTextNode('Approved'));
    badges.appendChild(approvedBadge);

    if (student.level) {
      const levelBadge = document.createElement('span');
      levelBadge.className = 'lab-meta-badge';
      levelBadge.textContent = student.level;
      badges.appendChild(levelBadge);
    }

    // Details (Department, Area of Interest, Project, Skills Focus)
    const details = document.createElement('div');
    details.className = 'lab-student-details';

    const deptLine = createDetailLine('Department', student.department);
    const interestLine = createDetailLine('Area of Interest', student.roles);
    const projectLine = createDetailLine('Project', student.project);
    const skillsLine = createDetailLine('Skills', student.current_skills);
    const goalsLine = createDetailLine('Learning Focus', student.expectation_skills);

    if (deptLine) details.appendChild(deptLine);
    if (interestLine) details.appendChild(interestLine);
    if (projectLine) details.appendChild(projectLine);
    if (skillsLine) details.appendChild(skillsLine);
    if (goalsLine) details.appendChild(goalsLine);

    top.appendChild(header);
    top.appendChild(badges);
    top.appendChild(details);
    card.appendChild(top);
    return card;
  }

  function buildAlumniCard(alum) {
    const card = document.createElement('div');
    card.className = 'lab-member-card';

    const top = document.createElement('div');

    const header = document.createElement('div');
    header.className = 'lab-member-header';

    const avatar = document.createElement('div');
    avatar.className = 'lab-avatar-placeholder';
    const icon = document.createElement('i');
    icon.className = 'fa fa-graduation-cap';
    avatar.appendChild(icon);

    const meta = document.createElement('div');
    meta.className = 'lab-member-meta';

    const nameEl = document.createElement('h4');
    nameEl.className = 'lab-member-name';
    nameEl.textContent = alum.full_name || 'Lab Alumni';

    const roleEl = document.createElement('div');
    roleEl.className = 'lab-member-role';
    roleEl.textContent = 'Undergraduate Alumni';

    meta.appendChild(nameEl);
    meta.appendChild(roleEl);
    header.appendChild(avatar);
    header.appendChild(meta);

    const badges = document.createElement('div');
    badges.className = 'lab-member-badges';

    const alumniBadge = document.createElement('span');
    alumniBadge.className = 'lab-alumni-badge';
    const capIcon = document.createElement('i');
    capIcon.className = 'fa fa-graduation-cap';
    capIcon.style.marginRight = '0.25rem';
    alumniBadge.appendChild(capIcon);
    alumniBadge.appendChild(document.createTextNode(alum.status_label || 'Alumni'));
    badges.appendChild(alumniBadge);

    if (alum.level) {
      const levelBadge = document.createElement('span');
      levelBadge.className = 'lab-meta-badge';
      levelBadge.textContent = alum.level;
      badges.appendChild(levelBadge);
    }

    top.appendChild(header);
    top.appendChild(badges);

    if (alum.placement) {
      const placementBox = document.createElement('div');
      placementBox.className = 'lab-placement-box';

      const pTitle = document.createElement('span');
      pTitle.className = 'lab-placement-title';
      const briefIcon = document.createElement('i');
      briefIcon.className = 'fa fa-briefcase';
      briefIcon.style.marginRight = '0.3rem';
      pTitle.appendChild(briefIcon);
      pTitle.appendChild(document.createTextNode('Next Destination'));

      placementBox.appendChild(pTitle);
      placementBox.appendChild(document.createTextNode(alum.placement));
      top.appendChild(placementBox);
    }

    const details = document.createElement('div');
    details.className = 'lab-student-details';

    const deptLine = createDetailLine('Department', alum.department);
    const interestLine = createDetailLine('Area of Interest', alum.roles);
    const projectLine = createDetailLine('Lab Project', alum.project);

    if (deptLine) details.appendChild(deptLine);
    if (interestLine) details.appendChild(interestLine);
    if (projectLine) details.appendChild(projectLine);

    top.appendChild(details);
    card.appendChild(top);
    return card;
  }

  document.addEventListener('DOMContentLoaded', async function() {
    if (!MEMBERS_SHEET_ENDPOINT) return;

    const board = document.getElementById('current-students-board');
    const emptyState = document.getElementById('students-empty-state');
    const alumniBoard = document.getElementById('lab-alumni-board');
    const alumniEmptyState = document.getElementById('alumni-empty-state');
    const loadingEl = document.getElementById('lab-board-loading');
    if (!board && !alumniBoard) return;

    if (loadingEl) loadingEl.style.display = 'flex';

    try {
      const separator = MEMBERS_SHEET_ENDPOINT.indexOf('?') === -1 ? '?' : '&';
      const res = await fetch(MEMBERS_SHEET_ENDPOINT + separator + 'action=approved', {
        method: 'GET',
        redirect: 'follow'
      });
      if (!res.ok) return;

      const data = await res.json();
      if (data && data.ok) {
        if (board && Array.isArray(data.students) && data.students.length > 0) {
          data.students.forEach(function(student) {
            if (student && student.full_name) {
              board.appendChild(buildApprovedStudentCard(student));
            }
          });
          board.style.display = 'grid';
          if (emptyState) emptyState.style.display = 'none';
        }

        if (alumniBoard && Array.isArray(data.alumni) && data.alumni.length > 0) {
          data.alumni.forEach(function(alum) {
            if (alum && alum.full_name) {
              alumniBoard.appendChild(buildAlumniCard(alum));
            }
          });
          alumniBoard.style.display = 'grid';
          if (alumniEmptyState) alumniEmptyState.style.display = 'none';
        }
      }
    } catch (err) {
      // Keep static fallback cleanly on network error
    } finally {
      if (loadingEl) loadingEl.style.display = 'none';
    }
  });
</script>
