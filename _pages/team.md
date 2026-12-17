---
title: "ASPECT-AI Lab"
layout: gridlay
wide: true
sitemap: false
permalink: /team/
---

<div class="lab-hero-card" markdown="0">
  <span class="lab-acronym-pill"><i class="fa fa-flask"></i> Research Group</span>
  <h1 class="lab-hero-title">ASPECT-AI Lab</h1>
  <div class="lab-hero-subtitle">Adaptive Software &amp; Pedagogical Computing Technologies in AI</div>
  <p class="lab-hero-desc">
    The ASPECT-AI Lab designs, deploys, and empirically evaluates adaptive educational software, explainable AI recommendations, and scalable cloud computing infrastructure. <strong>Undergraduate researchers</strong> participate directly across software engineering, cloud/DevOps, learning analytics, and computing education research—building industry-ready technical skills while co-authoring peer-reviewed work.
  </p>
  <div class="lab-pillar-tags" style="margin-bottom: 1.1rem;">
    <span class="lab-pillar-tag">Python &amp; Full-Stack</span>
    <span class="lab-pillar-tag">Git &amp; GitHub Actions</span>
    <span class="lab-pillar-tag">Docker &amp; CI/CD</span>
    <span class="lab-pillar-tag">Cloud Computing &amp; DevOps</span>
    <span class="lab-pillar-tag">REST APIs &amp; Security</span>
    <span class="lab-pillar-tag">Databases &amp; Monitoring</span>
    <span class="lab-pillar-tag">Software Testing</span>
  </div>
  <button type="button" class="lab-apply-link" style="border: none; cursor: pointer;" onclick="openApplicationForm()"><i class="fa fa-pencil-square-o"></i> Apply to Participate in ASPECT-AI Lab</button>
</div>

### Principal Investigator

{% for member in site.data.pi %}
<div class="lab-pi-card" markdown="0">
  <img src="{{ site.url }}{{ site.baseurl }}/images/{{ member.photo }}" alt="{{ member.name }}" class="lab-pi-avatar" />
  <div class="lab-pi-body">
    <h4 class="lab-pi-name">{{ member.name }}</h4>
    <div class="lab-pi-role">Lab Director &bull; {{ member.info }}</div>
    <div class="lab-social-row">
      {% if member.website %}<a href="{{ member.website }}" target="_blank" title="Website"><i class="fa fa-home"></i></a>{% endif %}
      {% if member.email %}<a href="mailto:{{ member.email }}" target="_blank" title="Email"><i class="fa fa-envelope-square"></i></a>{% endif %}
      {% if member.scholar %}<a href="{{ member.scholar }}" target="_blank" title="Google Scholar"><i class="ai ai-google-scholar-square"></i></a>{% endif %}
      {% if member.cv %}<a href="{{ member.cv | relative_url }}" target="_blank" title="CV"><i class="ai ai-cv-square"></i></a>{% endif %}
      {% if member.github %}<a href="{{ member.github }}" target="_blank" title="GitHub"><i class="fa fa-github-square"></i></a>{% endif %}
      {% if member.linkedin %}<a href="{{ member.linkedin }}" target="_blank" title="LinkedIn"><i class="fa fa-linkedin-square"></i></a>{% endif %}
      {% if member.researchgate %}<a href="{{ member.researchgate }}" target="_blank" title="ResearchGate"><i class="ai ai-researchgate-square"></i></a>{% endif %}
    </div>
    <ul class="lab-pi-edu">
      {% for edu in member.education limit:2 %}
        <li>{{ edu | replace: "--", "&#8211;" }}</li>
      {% endfor %}
    </ul>
  </div>
</div>
{% endfor %}

### Where Students Can Participate: Research Roles

{% if site.data.team_members and site.data.team_members.size > 0 %}
<div class="lab-team-grid" markdown="0">
{% for member in site.data.team_members %}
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
        {% if member.status == "open" %}
          <span class="lab-status-badge">Open Role</span>
        {% elsif member.status %}
          <span class="lab-status-badge">{{ member.status }}</span>
        {% endif %}
        {% if member.degree %}<span class="lab-meta-badge">{{ member.degree }}</span>{% endif %}
        {% if member.year %}<span class="lab-meta-badge">{{ member.year }}</span>{% endif %}
      </div>

      {% if member.project %}
        <div class="lab-member-project"><i class="fa fa-folder-open-o mr-1"></i> Focus: {{ member.project }}</div>
      {% endif %}
      {% if member.info %}
        <p class="lab-member-desc">{{ member.info }}</p>
      {% endif %}
    </div>

    <div class="lab-member-footer">
      <div class="lab-social-row" style="margin-bottom: 0;">
        {% if member.website %}<a href="{{ member.website }}" target="_blank" title="Website"><i class="fa fa-home"></i></a>{% endif %}
        {% if member.github %}<a href="{{ member.github }}" target="_blank" title="GitHub"><i class="fa fa-github-square"></i></a>{% endif %}
        {% if member.linkedin %}<a href="{{ member.linkedin }}" target="_blank" title="LinkedIn"><i class="fa fa-linkedin-square"></i></a>{% endif %}
        {% if member.scholar %}<a href="{{ member.scholar }}" target="_blank" title="Google Scholar"><i class="ai ai-google-scholar-square"></i></a>{% endif %}
        {% if member.email and member.status != "open" %}<a href="mailto:{{ member.email }}" target="_blank" title="Email"><i class="fa fa-envelope-square"></i></a>{% endif %}
      </div>
      {% if member.status == "open" %}
        <button type="button" class="lab-apply-link" style="border: none; cursor: pointer;" onclick="selectLabRole('{{ member.name | escape }}')">
          <i class="fa fa-pencil-square-o"></i> Select Role &amp; Apply
        </button>
      {% endif %}
    </div>
  </div>
{% endfor %}
</div>
{% endif %}

### Student Project Opportunities Across CS Fields

{% if site.data.lab_projects and site.data.lab_projects.size > 0 %}
<div class="lab-projects-grid" markdown="0">
{% for proj in site.data.lab_projects %}
  <div class="lab-project-card">
    <div>
      <div class="lab-project-top">
        <span class="lab-project-num">{{ proj.number }}</span>
        <span class="lab-project-tags">{{ proj.tags }}</span>
      </div>
      <h4 class="lab-project-title">{{ proj.title }}</h4>
      <p class="lab-project-desc">{{ proj.description }}</p>
      {% if proj.skills %}
        <div class="lab-project-skills"><i class="fa fa-wrench mr-1"></i> Skills: {{ proj.skills }}</div>
      {% endif %}
    </div>
    <div class="lab-member-footer">
      <button type="button" class="lab-apply-link" style="border: none; cursor: pointer;" onclick="selectLabProject('{{ proj.title | escape }}')">
        <i class="fa fa-check-circle-o"></i> Select &amp; Apply
      </button>
    </div>
  </div>
{% endfor %}
</div>
{% endif %}

### Undergraduate Research Pathways

<div class="lab-pathway-grid" markdown="0">
  <div class="lab-pathway-step">
    <div class="lab-pathway-num">STEP 01</div>
    <div class="lab-pathway-title">Coursework</div>
    <div class="lab-pathway-desc">Build core programming, software engineering, and data foundations.</div>
  </div>
  <div class="lab-pathway-step">
    <div class="lab-pathway-num">STEP 02</div>
    <div class="lab-pathway-title">Research Assistant</div>
    <div class="lab-pathway-desc">Join an ASPECT-AI Lab project track and contribute to real tools.</div>
  </div>
  <div class="lab-pathway-step">
    <div class="lab-pathway-num">STEP 03</div>
    <div class="lab-pathway-title">Summer Research</div>
    <div class="lab-pathway-desc">Lead experiments, system engineering, and telemetry evaluation.</div>
  </div>
  <div class="lab-pathway-step">
    <div class="lab-pathway-num">STEP 04</div>
    <div class="lab-pathway-title">Conference Presentation</div>
    <div class="lab-pathway-desc">Co-author papers and present at computing education venues.</div>
  </div>
  <div class="lab-pathway-step">
    <div class="lab-pathway-num">STEP 05</div>
    <div class="lab-pathway-title">Graduate School or Industry</div>
    <div class="lab-pathway-desc">Launch careers in software engineering, AI, DevOps, or Ph.D. study.</div>
  </div>
</div>

<div id="apply-section" class="lab-apply-section" style="display: none;" markdown="0">
  <div class="lab-form-header">
    <h3>Student Participation &amp; Application Form</h3>
    <button type="button" class="lock-toggle-btn" onclick="closeApplicationForm()" title="Hide Application Form">
      <i class="fa fa-times"></i> Hide Form
    </button>
  </div>

  <div id="apply-form" class="lab-form-card">
  <p class="lab-form-intro">
    Interested in joining <strong>ASPECT-AI Lab</strong>? Complete the form below with your valid 6-digit Student ID, verify your <strong>@drury.edu</strong> email address, select up to <strong>2 research roles</strong>, choose a department &amp; project, and share your current and expected skills (150 characters max per text field). One application per Student ID.
  </p>

  <form id="aspect-ai-application-form" novalidate autocomplete="off">
    <!-- Anti-bot honeypot field -->
    <div class="lab-hp-field" aria-hidden="true">
      <label for="lab-hp">Leave this blank</label>
      <input type="text" id="lab-hp" name="hp" tabindex="-1" autocomplete="off" />
    </div>

    <div class="lab-form-grid">
      <div class="lab-form-group">
        <div class="lab-form-label-row">
          <label class="lab-form-label" for="lab-student-id">Student ID <span class="req">*</span></label>
          <span class="lab-char-counter" id="counter-student-id">0 / 6 digits</span>
        </div>
        <input type="text" id="lab-student-id" name="student_id" class="lab-form-control" inputmode="numeric" pattern="[0-9]{6}" minlength="6" maxlength="6" placeholder="6-digit Student ID" required />
        <div class="lab-form-hint">Must be your valid 6-digit numeric Student ID.</div>
      </div>

      <div class="lab-form-group">
        <div class="lab-form-label-row">
          <label class="lab-form-label" for="lab-full-name">Full Name <span class="req">*</span></label>
          <span class="lab-char-counter" id="counter-full-name">0 / 150</span>
        </div>
        <input type="text" id="lab-full-name" name="full_name" class="lab-form-control" maxlength="150" placeholder="Enter your full name" required />
      </div>

      <div class="lab-form-group">
        <label class="lab-form-label" for="lab-student-email">University Email (@drury.edu) <span class="req">*</span></label>
        <div class="lab-otp-row">
          <input type="email" id="lab-student-email" name="student_email" class="lab-form-control" maxlength="150" placeholder="username@drury.edu" required />
          <button type="button" id="lab-send-otp-btn" class="lab-otp-btn">
            <i class="fa fa-envelope-o"></i> Send Code
          </button>
        </div>
        <div id="lab-otp-status" class="lab-otp-status" role="status" aria-live="polite"></div>
      </div>

      <div class="lab-form-group">
        <div class="lab-form-label-row">
          <label class="lab-form-label" for="lab-otp-code">Email Verification Code <span class="req">*</span></label>
          <span class="lab-char-counter" id="counter-otp-code">0 / 6 digits</span>
        </div>
        <input type="text" id="lab-otp-code" name="otp_code" class="lab-form-control" inputmode="numeric" pattern="[0-9]{6}" minlength="6" maxlength="6" placeholder="6-digit code from email" required />
        <div class="lab-form-hint">Enter the 6-digit code sent to your @drury.edu inbox.</div>
      </div>

      <div class="lab-form-group">
        <label class="lab-form-label" for="lab-gender">Gender <span class="req">*</span></label>
        <select id="lab-gender" name="gender" class="lab-form-control" required>
          <option value="" disabled selected>Select gender...</option>
          <option value="Female">Female</option>
          <option value="Male">Male</option>
          <option value="Non-binary">Non-binary</option>
          <option value="Prefer not to say">Prefer not to say</option>
          <option value="Self-describe">Other / Self-describe</option>
        </select>
      </div>

      <div class="lab-form-group">
        <label class="lab-form-label" for="lab-level">Academic Level <span class="req">*</span></label>
        <select id="lab-level" name="level" class="lab-form-control" required>
          <option value="" disabled selected>Select level...</option>
          <option value="Sophomore">Sophomore</option>
          <option value="Junior">Junior</option>
          <option value="Senior">Senior</option>
        </select>
      </div>

      <div class="lab-form-group lab-form-group--full">
        <label class="lab-form-label" for="lab-department">Academic Department <span class="req">*</span></label>
        <select id="lab-department" name="department" class="lab-form-control" required>
          <option value="" disabled selected>Select your department...</option>
          {% for dept in site.data.lab_departments %}
            <option value="{{ dept.name }}">{{ dept.name }}</option>
          {% endfor %}
        </select>
      </div>

      <div class="lab-form-group lab-form-group--full">
        <div class="lab-form-label-row">
          <label class="lab-form-label">Preferred Research Roles (Max 2) <span class="req">*</span></label>
          <span class="lab-role-counter" id="counter-roles">0 / 2 selected</span>
        </div>
        <div class="lab-form-hint">Choose 1 or 2 roles where you would like to participate.</div>
        <div class="lab-skill-pills" id="lab-roles-pills">
          {% for member in site.data.team_members %}
            {% if member.status == "open" %}
              <label class="lab-skill-option"><input type="checkbox" name="lab_role_opt" value="{{ member.name }}" /><span>{{ member.name }}</span></label>
            {% endif %}
          {% endfor %}
        </div>
      </div>

      <div class="lab-form-group lab-form-group--full">
        <label class="lab-form-label" for="lab-project">Project <span class="req">*</span></label>
        <select id="lab-project" name="project" class="lab-form-control" required>
          <option value="" disabled selected>Select a project opportunity...</option>
          {% for proj in site.data.lab_projects %}
            <option value="{{ proj.title }}">{{ proj.number }} — {{ proj.title }} ({{ proj.tags }})</option>
          {% endfor %}
          <option value="Open to Any Available Project">Open to Any Available Project / Discuss with Lab Director</option>
        </select>
      </div>

      <div class="lab-form-group lab-form-group--full">
        <div class="lab-form-label-row">
          <label class="lab-form-label">Current Skills <span class="req">*</span></label>
          <span class="lab-char-counter" id="counter-current-skills">0 / 150</span>
        </div>
        <div class="lab-form-hint">Select skills you currently have and/or enter additional ones (150 chars max total).</div>
        <div class="lab-skill-pills" id="current-skills-pills">
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="Python" /><span>Python</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="Full-Stack" /><span>Full-Stack</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="REST APIs" /><span>REST APIs</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="SQL" /><span>Databases / SQL</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="Git" /><span>Git / GitHub</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="Docker" /><span>Docker / CI-CD</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="Cloud/DevOps" /><span>Cloud / DevOps</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="Testing" /><span>Testing</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="Security" /><span>Security</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="Analytics/AI" /><span>Analytics / AI</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="current_skill_opt" value="UI/UX" /><span>UI/UX &amp; HCI</span></label>
        </div>
        <input type="text" id="lab-current-skills-extra" class="lab-form-control" maxlength="150" placeholder="Other current skills (optional, max 150 chars total)" />
      </div>

      <div class="lab-form-group lab-form-group--full">
        <div class="lab-form-label-row">
          <label class="lab-form-label">Expectation Skills <span class="req">*</span></label>
          <span class="lab-char-counter" id="counter-expectation-skills">0 / 150</span>
        </div>
        <div class="lab-form-hint">Select skills you expect to develop and/or specify others (150 chars max total).</div>
        <div class="lab-skill-pills" id="expectation-skills-pills">
          <label class="lab-skill-option"><input type="checkbox" name="expectation_skill_opt" value="Python/Full-Stack" /><span>Python &amp; Full-Stack</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="expectation_skill_opt" value="APIs/Security" /><span>REST APIs &amp; Security</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="expectation_skill_opt" value="Databases" /><span>Databases &amp; Monitoring</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="expectation_skill_opt" value="Git/Actions" /><span>Git &amp; GitHub Actions</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="expectation_skill_opt" value="Docker/CI-CD" /><span>Docker &amp; CI/CD</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="expectation_skill_opt" value="Cloud/DevOps" /><span>Cloud &amp; DevOps</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="expectation_skill_opt" value="Testing" /><span>Software Testing</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="expectation_skill_opt" value="Analytics" /><span>Learning Analytics</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="expectation_skill_opt" value="AI/Bandits" /><span>Applied AI &amp; Bandits</span></label>
          <label class="lab-skill-option"><input type="checkbox" name="expectation_skill_opt" value="HCI/Publishing" /><span>HCI &amp; Publishing</span></label>
        </div>
        <input type="text" id="lab-expectation-skills-extra" class="lab-form-control" maxlength="150" placeholder="Other skills you expect to gain (optional, max 150 chars total)" />
      </div>
    </div>

    <div class="lab-form-actions">
      <button type="submit" id="lab-submit-btn" class="lab-submit-btn">
        <i class="fa fa-paper-plane-o"></i> Submit Application
      </button>
    </div>

    <div id="lab-form-feedback" class="lab-form-feedback" role="status" aria-live="polite"></div>
  </form>
  </div>
</div>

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

<script>
  const ASPECT_AI_SHEET_ENDPOINT = "{{ site.aspect_ai_form_endpoint | strip }}";
  const ASPECT_AI_CONTACT_EMAIL = "{% if site.aspect_ai_contact_email and site.aspect_ai_contact_email != '' %}{{ site.aspect_ai_contact_email | strip }}{% else %}{{ site.email | strip }}{% endif %}";
  const ALLOWED_EMAIL_DOMAIN = "drury.edu";
  const MAX_CHAR_LIMIT = 150;
  const MAX_ROLES = 2;
  const MAX_BROWSER_SUBMISSIONS = 2;
  const STORAGE_KEY_SUBMISSIONS = 'aspect_ai_submissions_v1';

  const ALLOWED_GENDERS = ['Female', 'Male', 'Non-binary', 'Prefer not to say', 'Self-describe'];
  const ALLOWED_LEVELS = ['Sophomore', 'Junior', 'Senior'];
  const ALLOWED_DEPARTMENTS = [
    {% for dept in site.data.lab_departments %}{{ dept.name | jsonify }}{% unless forloop.last %},{% endunless %}{% endfor %}
  ];
  const ALLOWED_ROLES = [
    {% for member in site.data.team_members %}{% if member.status == "open" %}{{ member.name | jsonify }}{% unless forloop.last %},{% endunless %}{% endif %}{% endfor %}
  ];
  const ALLOWED_PROJECTS = [
    {% for proj in site.data.lab_projects %}{{ proj.title | jsonify }},{% endfor %}
    "Open to Any Available Project"
  ];

  function isTrivialStudentId(id) {
    if (!/^\d{6}$/.test(id)) return true;
    if (/^(\d)\1{5}$/.test(id)) return true;
    if (/^(\d{2})\1{2}$/.test(id)) return true;
    const trivial = [
      '012345', '123456', '234567', '345678', '456789',
      '987654', '876543', '765432', '654321', '543210'
    ];
    return trivial.indexOf(id) !== -1;
  }

  function isValidUniversityEmail(email) {
    if (!email || email.length > MAX_CHAR_LIMIT) return false;
    return /^[a-zA-Z0-9._%+-]+@drury\.edu$/i.test(email);
  }

  function setOtpStatus(type, text) {
    const el = document.getElementById('lab-otp-status');
    if (!el) return;
    el.className = 'lab-otp-status ' + (type === 'ok' ? 'is-ok' : 'is-err');
    el.textContent = text;
  }

  let resolvedClientIp = '';

  async function resolveClientIp() {
    if (resolvedClientIp) return resolvedClientIp;
    const endpoints = [
      'https://api.ipify.org?format=json',
      'https://api64.ipify.org?format=json'
    ];
    for (let i = 0; i < endpoints.length; i++) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(function() { controller.abort(); }, 3500);
        const res = await fetch(endpoints[i], { signal: controller.signal });
        clearTimeout(timer);
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.ip === 'string' && /^[0-9a-fA-F.:]{3,45}$/.test(data.ip.trim())) {
            resolvedClientIp = data.ip.trim();
            return resolvedClientIp;
          }
        }
      } catch (e) {
        // Ignore network errors and try fallback
      }
    }
    return '';
  }

  function sanitizeInput(value) {
    return String(value || '')
      .replace(/[\u0000-\u001F\u007F]/g, ' ')
      .replace(/<[^>]*>/g, '')
      .replace(/javascript\s*:/gi, '')
      .replace(/vbscript\s*:/gi, '')
      .replace(/data\s*:/gi, '')
      .replace(/on\w+\s*=/gi, '')
      .replace(/[<>`]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function collectSkills(checkboxName, extraInputId) {
    const checked = Array.from(document.querySelectorAll('input[name="' + checkboxName + '"]:checked'))
      .map(function(el) { return sanitizeInput(el.value); })
      .filter(Boolean);
    const extraEl = document.getElementById(extraInputId);
    const extraText = extraEl ? sanitizeInput(extraEl.value) : '';
    if (extraText) {
      checked.push(extraText);
    }
    return checked.join(', ');
  }

  function getSelectedRoles() {
    return Array.from(document.querySelectorAll('input[name="lab_role_opt"]:checked'))
      .map(function(el) { return sanitizeInput(el.value); })
      .filter(function(r) { return ALLOWED_ROLES.indexOf(r) !== -1; });
  }

  function updateRoleLimits() {
    const checkboxes = Array.from(document.querySelectorAll('input[name="lab_role_opt"]'));
    const selectedCount = checkboxes.filter(function(cb) { return cb.checked; }).length;
    const counter = document.getElementById('counter-roles');
    if (counter) {
      counter.textContent = selectedCount + ' / ' + MAX_ROLES + ' selected';
      counter.classList.toggle('is-limit', selectedCount >= MAX_ROLES);
    }
    checkboxes.forEach(function(cb) {
      cb.disabled = !cb.checked && selectedCount >= MAX_ROLES;
    });
  }

  function updateSkillCounter(checkboxName, extraInputId, counterId) {
    const combined = collectSkills(checkboxName, extraInputId);
    const counter = document.getElementById(counterId);
    if (counter) {
      counter.textContent = combined.length + ' / ' + MAX_CHAR_LIMIT;
      counter.classList.toggle('is-limit', combined.length > MAX_CHAR_LIMIT);
    }
  }

  function openApplicationForm() {
    const section = document.getElementById('apply-section');
    if (section) {
      section.style.display = 'block';
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function closeApplicationForm() {
    const section = document.getElementById('apply-section');
    if (section) {
      section.style.display = 'none';
    }
  }

  function selectLabRole(roleName) {
    openApplicationForm();
    const targetCheckbox = Array.from(document.querySelectorAll('input[name="lab_role_opt"]'))
      .find(function(cb) { return cb.value === roleName; });
    if (targetCheckbox && !targetCheckbox.checked) {
      const selected = getSelectedRoles();
      if (selected.length < MAX_ROLES) {
        targetCheckbox.checked = true;
        updateRoleLimits();
      } else {
        showFormFeedback('error', 'You can select up to ' + MAX_ROLES + ' roles maximum. Uncheck one role before selecting another.');
      }
    }
  }

  function selectLabProject(projectTitle) {
    openApplicationForm();
    const projectSelect = document.getElementById('lab-project');
    if (projectSelect && ALLOWED_PROJECTS.indexOf(projectTitle) !== -1) {
      projectSelect.value = projectTitle;
    }
  }

  function showFormFeedback(type, messageText, linkObj) {
    const feedback = document.getElementById('lab-form-feedback');
    if (!feedback) return;
    feedback.className = 'lab-form-feedback is-visible ' + (type === 'success' ? 'is-success' : 'is-error');
    feedback.textContent = '';

    const icon = document.createElement('i');
    icon.className = type === 'success' ? 'fa fa-check-circle' : 'fa fa-exclamation-circle';
    icon.style.marginRight = '0.45rem';
    feedback.appendChild(icon);

    const textNode = document.createTextNode(messageText);
    feedback.appendChild(textNode);

    if (linkObj && linkObj.href && linkObj.label) {
      const space = document.createTextNode(' ');
      const anchor = document.createElement('a');
      anchor.href = linkObj.href;
      anchor.textContent = linkObj.label;
      anchor.style.fontWeight = '700';
      anchor.style.textDecoration = 'underline';
      feedback.appendChild(space);
      feedback.appendChild(anchor);
    }
  }

  function getSubmissionRecord() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SUBMISSIONS);
      if (!raw) return { ids: [], count: 0 };
      const parsed = JSON.parse(raw);
      return {
        ids: Array.isArray(parsed.ids) ? parsed.ids : [],
        count: typeof parsed.count === 'number' ? parsed.count : 0
      };
    } catch (e) {
      return { ids: [], count: 0 };
    }
  }

  function recordLocalSubmission(studentId) {
    try {
      const rec = getSubmissionRecord();
      if (rec.ids.indexOf(studentId) === -1) {
        rec.ids.push(studentId);
      }
      rec.count += 1;
      localStorage.setItem(STORAGE_KEY_SUBMISSIONS, JSON.stringify(rec));
    } catch (e) {
      // Ignore storage errors in private browsing
    }
  }

  document.addEventListener('DOMContentLoaded', function() {
    resolveClientIp();
    if (window.location.hash === '#apply-form' || window.location.hash === '#apply-section') {
      openApplicationForm();
    }

    const studentIdInput = document.getElementById('lab-student-id');
    const studentIdCounter = document.getElementById('counter-student-id');
    const studentEmailInput = document.getElementById('lab-student-email');
    const sendOtpBtn = document.getElementById('lab-send-otp-btn');
    const otpCodeInput = document.getElementById('lab-otp-code');
    const otpCodeCounter = document.getElementById('counter-otp-code');
    const fullNameInput = document.getElementById('lab-full-name');
    const fullNameCounter = document.getElementById('counter-full-name');
    const currentExtraInput = document.getElementById('lab-current-skills-extra');
    const expectedExtraInput = document.getElementById('lab-expectation-skills-extra');

    if (studentIdInput) {
      studentIdInput.addEventListener('input', function() {
        this.value = this.value.replace(/\D/g, '').slice(0, 6);
        if (studentIdCounter) {
          studentIdCounter.textContent = this.value.length + ' / 6 digits';
          studentIdCounter.classList.toggle('is-limit', this.value.length === 6);
        }
      });
    }

    if (otpCodeInput) {
      otpCodeInput.addEventListener('input', function() {
        this.value = this.value.replace(/\D/g, '').slice(0, 6);
        if (otpCodeCounter) {
          otpCodeCounter.textContent = this.value.length + ' / 6 digits';
          otpCodeCounter.classList.toggle('is-limit', this.value.length === 6);
        }
      });
    }

    if (sendOtpBtn) {
      sendOtpBtn.addEventListener('click', async function() {
        const studentId = sanitizeInput(studentIdInput.value);
        const studentEmail = sanitizeInput(studentEmailInput.value).toLowerCase();

        if (isTrivialStudentId(studentId)) {
          setOtpStatus('err', 'Enter your valid 6-digit Student ID first (sequential/repeated numbers are blocked).');
          studentIdInput.focus();
          return;
        }
        if (!isValidUniversityEmail(studentEmail)) {
          setOtpStatus('err', 'Enter a valid @drury.edu email address.');
          studentEmailInput.focus();
          return;
        }

        const localRec = getSubmissionRecord();
        if (localRec.ids.indexOf(studentId) !== -1) {
          setOtpStatus('err', 'This Student ID has already registered. Contact ' + ASPECT_AI_CONTACT_EMAIL + ' for assistance.');
          return;
        }

        if (!ASPECT_AI_SHEET_ENDPOINT) {
          setOtpStatus('err', 'Verification service is not configured in this build.');
          return;
        }

        sendOtpBtn.disabled = true;
        sendOtpBtn.textContent = 'Sending...';
        setOtpStatus('ok', 'Sending verification code...');

        try {
          const clientIp = await resolveClientIp();
          const res = await fetch(ASPECT_AI_SHEET_ENDPOINT, {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'send_otp',
              hp: sanitizeInput(document.getElementById('lab-hp').value),
              student_id: studentId,
              student_email: studentEmail,
              client_ip: clientIp
            })
          });
          const data = await res.json();
          if (data && data.ok) {
            setOtpStatus('ok', data.message || 'Verification code sent! Check your @drury.edu inbox.');
            if (otpCodeInput) otpCodeInput.focus();
          } else {
            setOtpStatus('err', (data && data.error) ? data.error : 'Could not send verification code.');
          }
        } catch (err) {
          setOtpStatus('err', 'Unable to send verification code. Please try again or contact ' + ASPECT_AI_CONTACT_EMAIL + '.');
        } finally {
          sendOtpBtn.disabled = false;
          sendOtpBtn.innerHTML = '<i class="fa fa-envelope-o"></i> Send Code';
        }
      });
    }

    if (fullNameInput) {
      fullNameInput.addEventListener('input', function() {
        if (this.value.length > MAX_CHAR_LIMIT) {
          this.value = this.value.slice(0, MAX_CHAR_LIMIT);
        }
        if (fullNameCounter) {
          fullNameCounter.textContent = this.value.length + ' / ' + MAX_CHAR_LIMIT;
          fullNameCounter.classList.toggle('is-limit', this.value.length >= MAX_CHAR_LIMIT);
        }
      });
    }

    document.querySelectorAll('input[name="lab_role_opt"]').forEach(function(cb) {
      cb.addEventListener('change', updateRoleLimits);
    });

    document.querySelectorAll('input[name="current_skill_opt"]').forEach(function(cb) {
      cb.addEventListener('change', function() {
        updateSkillCounter('current_skill_opt', 'lab-current-skills-extra', 'counter-current-skills');
      });
    });

    if (currentExtraInput) {
      currentExtraInput.addEventListener('input', function() {
        if (this.value.length > MAX_CHAR_LIMIT) this.value = this.value.slice(0, MAX_CHAR_LIMIT);
        updateSkillCounter('current_skill_opt', 'lab-current-skills-extra', 'counter-current-skills');
      });
    }

    document.querySelectorAll('input[name="expectation_skill_opt"]').forEach(function(cb) {
      cb.addEventListener('change', function() {
        updateSkillCounter('expectation_skill_opt', 'lab-expectation-skills-extra', 'counter-expectation-skills');
      });
    });

    if (expectedExtraInput) {
      expectedExtraInput.addEventListener('input', function() {
        if (this.value.length > MAX_CHAR_LIMIT) this.value = this.value.slice(0, MAX_CHAR_LIMIT);
        updateSkillCounter('expectation_skill_opt', 'lab-expectation-skills-extra', 'counter-expectation-skills');
      });
    }

    const form = document.getElementById('aspect-ai-application-form');
    if (!form) return;

    form.addEventListener('submit', async function(e) {
      e.preventDefault();

      const hpValue = sanitizeInput(document.getElementById('lab-hp').value);
      if (hpValue) {
        showFormFeedback('error', 'Invalid submission detected.');
        return;
      }

      const studentId = sanitizeInput(studentIdInput.value);
      const studentEmail = sanitizeInput(studentEmailInput.value).toLowerCase();
      const otpCode = sanitizeInput(otpCodeInput.value);
      const fullName = sanitizeInput(fullNameInput.value);
      const gender = sanitizeInput(document.getElementById('lab-gender').value);
      const level = sanitizeInput(document.getElementById('lab-level').value);
      const department = sanitizeInput(document.getElementById('lab-department').value);
      const roles = getSelectedRoles();
      const project = sanitizeInput(document.getElementById('lab-project').value);
      const currentSkills = collectSkills('current_skill_opt', 'lab-current-skills-extra');
      const expectationSkills = collectSkills('expectation_skill_opt', 'lab-expectation-skills-extra');

      if (isTrivialStudentId(studentId)) {
        showFormFeedback('error', 'Please enter your valid 6-digit Student ID (sequential or repeated numbers are not allowed).');
        studentIdInput.focus();
        return;
      }

      if (!isValidUniversityEmail(studentEmail)) {
        showFormFeedback('error', 'Please enter a valid @drury.edu university email address.');
        studentEmailInput.focus();
        return;
      }

      if (!/^\d{6}$/.test(otpCode)) {
        showFormFeedback('error', 'Please click "Send Code" and enter the 6-digit verification code sent to your @drury.edu email.');
        otpCodeInput.focus();
        return;
      }

      if (!fullName || fullName.length < 2 || fullName.length > MAX_CHAR_LIMIT || !/^[A-Za-z\u00C0-\u024F'.,\-\s]+$/.test(fullName)) {
        showFormFeedback('error', 'Full Name must use valid letters and be at most 150 characters.');
        fullNameInput.focus();
        return;
      }

      if (ALLOWED_GENDERS.indexOf(gender) === -1) {
        showFormFeedback('error', 'Please select a valid Gender option.');
        return;
      }

      if (ALLOWED_LEVELS.indexOf(level) === -1) {
        showFormFeedback('error', 'Academic Level must be Sophomore, Junior, or Senior.');
        return;
      }

      if (ALLOWED_DEPARTMENTS.indexOf(department) === -1) {
        showFormFeedback('error', 'Please select a valid Academic Department.');
        return;
      }

      if (roles.length < 1 || roles.length > MAX_ROLES) {
        showFormFeedback('error', 'Please select between 1 and 2 research roles.');
        return;
      }

      if (ALLOWED_PROJECTS.indexOf(project) === -1) {
        showFormFeedback('error', 'Please select a valid Project option.');
        return;
      }

      if (!currentSkills || currentSkills.length > MAX_CHAR_LIMIT) {
        showFormFeedback('error', 'Current Skills is required and must be 150 characters or fewer.');
        return;
      }

      if (!expectationSkills || expectationSkills.length > MAX_CHAR_LIMIT) {
        showFormFeedback('error', 'Expectation Skills is required and must be 150 characters or fewer.');
        return;
      }

      const localRec = getSubmissionRecord();
      if (localRec.ids.indexOf(studentId) !== -1) {
        showFormFeedback(
          'error',
          'Student ID ' + studentId + ' has already registered. Please contact the Lab Director:',
          { href: 'mailto:' + ASPECT_AI_CONTACT_EMAIL, label: ASPECT_AI_CONTACT_EMAIL }
        );
        return;
      }
      if (localRec.count >= MAX_BROWSER_SUBMISSIONS) {
        showFormFeedback(
          'error',
          'Registration limit reached on this device. Please contact the Lab Director:',
          { href: 'mailto:' + ASPECT_AI_CONTACT_EMAIL, label: ASPECT_AI_CONTACT_EMAIL }
        );
        return;
      }

      const submitBtn = document.getElementById('lab-submit-btn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      const clientIp = await resolveClientIp();

      const payload = {
        action: 'submit',
        hp: '',
        student_id: studentId,
        student_email: studentEmail,
        otp_code: otpCode,
        full_name: fullName,
        gender: gender,
        level: level,
        department: department,
        roles: roles,
        project: project,
        current_skills: currentSkills,
        expectation_skills: expectationSkills,
        client_ip: clientIp
      };

      if (!ASPECT_AI_SHEET_ENDPOINT) {
        const mailBody = [
          'Student ID: ' + payload.student_id,
          'University Email: ' + payload.student_email,
          'Full Name: ' + payload.full_name,
          'Gender: ' + payload.gender,
          'Level: ' + payload.level,
          'Department: ' + payload.department,
          'Preferred Roles: ' + payload.roles.join(', '),
          'Project: ' + payload.project,
          'Current Skills: ' + payload.current_skills,
          'Expectation Skills: ' + payload.expectation_skills
        ].join('\n');
        const mailtoHref = 'mailto:' + ASPECT_AI_CONTACT_EMAIL +
          '?subject=' + encodeURIComponent('ASPECT-AI Lab Application - ' + payload.full_name) +
          '&body=' + encodeURIComponent(mailBody);

        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa fa-paper-plane-o"></i> Submit Application';
        showFormFeedback(
          'error',
          'Direct submission endpoint is not configured for this build. You can submit via email instead:',
          { href: mailtoHref, label: 'Send via Email' }
        );
        return;
      }

      try {
        const response = await fetch(ASPECT_AI_SHEET_ENDPOINT, {
          method: 'POST',
          redirect: 'follow',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8'
          },
          body: JSON.stringify(payload)
        });

        let result = null;
        try {
          result = await response.json();
        } catch (parseErr) {
          result = null;
        }

        if (result && result.ok === false) {
          showFormFeedback('error', result.error || 'Submission rejected by server.');
          return;
        }

        recordLocalSubmission(studentId);
        showFormFeedback(
          'success',
          'Thank you, ' + fullName + '! Your verified application for ' + project + ' (' + roles.join(', ') + ') has been recorded.'
        );
        form.reset();
        setOtpStatus('ok', '');
        updateRoleLimits();
        if (studentIdCounter) studentIdCounter.textContent = '0 / 6 digits';
        if (otpCodeCounter) otpCodeCounter.textContent = '0 / 6 digits';
        if (fullNameCounter) fullNameCounter.textContent = '0 / ' + MAX_CHAR_LIMIT;
        updateSkillCounter('current_skill_opt', 'lab-current-skills-extra', 'counter-current-skills');
        updateSkillCounter('expectation_skill_opt', 'lab-expectation-skills-extra', 'counter-expectation-skills');
      } catch (err) {
        showFormFeedback(
          'error',
          'Unable to submit right now. Please check your connection or email the Lab Director directly:',
          { href: 'mailto:' + ASPECT_AI_CONTACT_EMAIL, label: ASPECT_AI_CONTACT_EMAIL }
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa fa-paper-plane-o"></i> Submit Application';
      }
    });
  });
</script>
