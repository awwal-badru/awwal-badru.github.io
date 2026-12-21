---
title: "Research"
layout: gridlay
sitemap: false
permalink: /research/
---

<div class="about-section jumbotron" data-preview-slot="research-vision" markdown="1">

### Overview & Research Vision

My research explores how computer science and software engineering (SE) students learn and how adaptive, evidence-based tools can support their learning across diverse classroom and project contexts. Modern software engineering curricula move rapidly, and static lectures or generic resources frequently leave students underserved when navigating complex technical concepts. I investigate how students interact with supplementary instructional materials, interpret conceptual explanations, and make decisions about self-directed study.

My overarching goal is to design, deploy, and evaluate human-centered learning systems that provide clearer guidance, accessible explanations, and personalized support—fostering deeper comprehension, student confidence, and self-efficacy in computing.

</div>

<div class="about-section jumbotron" markdown="1">

### Interdisciplinary Methodology

My work bridges **empirical software engineering**, **applied artificial intelligence**, and **human-centered computing**. Grounded in computing education research (CER), I employ rigorous mixed methods:

- **Controlled Classroom Experiments:** Measuring comprehension, engagement, and retention across alternative instructional interventions.
- **Behavioral & Interaction Analytics:** Analyzing how students navigate digital materials, where misconceptions arise, and how pacing affects outcomes.
- **Surveys & Qualitative Inquiries:** Capturing student perceptions, self-reported learning preferences, cognitive load, and preference dynamics.

</div>

<div class="about-section jumbotron" markdown="1">

### Core Systems & Pedagogical Platforms

A central component of my research is translating empirical insights into practical, instructor-friendly software tools:

- **ALP (Adaptive Learning Platform):** A lightweight adaptive platform that uses **contextual Thompson sampling** to personalize explanation selection in real time. Rather than relying on black-box generative models that risk hallucinations and algorithmic bias, ALP curates from vetted, high-quality material pools using live student feedback to match individual preferences, prior knowledge, and topic difficulty.
- **GenAI Pedagogical Analyzer:** An automated evaluation tool that evaluates learning materials across essential educational dimensions, including clarity, cognitive load, prerequisite alignment, and conceptual coherence. This system provides actionable diagnostics to help instructors refine materials and guide students more effectively.

</div>

<div class="about-section jumbotron" markdown="1">

### Student Research Integration & Mentorship

I view research as a natural extension of computing education. My projects provide accessible entry points for students at all levels to engage in meaningful, publishable research:

- **User Interface & Interaction Design:** Designing accessible, intuitive web interfaces and dashboards for educational platforms.
- **Algorithmic Evaluation:** Benchmarking recommendation and bandit algorithms with simulated and real classroom telemetry.
- **User Studies & Empirical Evaluation:** Involving students in protocol design, IRB preparation, data collection, usability testing, and qualitative analysis.
- **Applied System Development:** Mentoring student researchers in full-stack engineering, cloud architecture, software engineering best practices, and open-source software development.

</div>

{::nomarkdown}
<div class="about-section jumbotron random-paper-card" id="random-paper-card">
  <div class="random-paper-header">
    <h3>Read a Paper</h3>
    <button type="button" id="load-random-paper-btn" class="random-paper-btn">
      <i class="fa fa-refresh" aria-hidden="true"></i> Load Random Paper
    </button>
  </div>
  <div id="random-paper-viewer" class="random-paper-viewer" role="region" aria-live="polite" aria-label="Selected paper spotlight" title="Click to open paper">
    <p class="random-paper-loading">Loading paper...</p>
  </div>
  <div class="random-paper-footer">
    <a id="random-paper-open-link" class="random-paper-open-link" href="{{ '/publications/' | relative_url }}" target="_blank" rel="noopener noreferrer">
      Open Paper <i class="fa fa-external-link" aria-hidden="true"></i>
    </a>
    <a class="random-paper-all-link" href="{{ '/publications/' | relative_url }}">
      View All Publications &rarr;
    </a>
  </div>
</div>

<script>
(function() {
  const PAPERS = [
    {% for paper in site.data.random_papers %}
    {
      title: {{ paper.title | jsonify }},
      authors: {{ paper.authors | jsonify }},
      venue: {{ paper.venue | jsonify }},
      year: {{ paper.year | jsonify }},
      type: {{ paper.type | jsonify }},
      doi: {{ paper.doi | default: "" | jsonify }},
      url: {{ paper.url | relative_url | jsonify }},
      tags: {{ paper.tags | jsonify }}
    }{% unless forloop.last %},{% endunless %}
    {% endfor %}
  ];

  const ROTATE_MS = 12000;
  let currentIdx = -1;
  let rotateTimer = null;
  let isPaused = false;

  function isSafeHref(href) {
    return typeof href === 'string' && (/^https?:\/\//i.test(href) || href.startsWith('/'));
  }

  function renderPaper(idx) {
    const viewer = document.getElementById('random-paper-viewer');
    const openLink = document.getElementById('random-paper-open-link');
    if (!viewer || !PAPERS.length) return;

    const p = PAPERS[idx] || PAPERS[0];
    currentIdx = idx;

    viewer.textContent = '';

    const metaRow = document.createElement('div');
    metaRow.className = 'random-paper-meta';

    const typeSpan = document.createElement('span');
    typeSpan.className = 'random-paper-type';
    typeSpan.textContent = (p.type || 'Paper') + (p.year ? ' · ' + p.year : '');
    metaRow.appendChild(typeSpan);

    if (p.doi) {
      const doiSpan = document.createElement('span');
      doiSpan.className = 'random-paper-doi';
      doiSpan.textContent = 'DOI: ' + p.doi;
      metaRow.appendChild(doiSpan);
    }
    viewer.appendChild(metaRow);

    const titleEl = document.createElement('h4');
    titleEl.className = 'random-paper-title';
    titleEl.textContent = p.title || '';
    viewer.appendChild(titleEl);

    if (p.authors) {
      const authEl = document.createElement('div');
      authEl.className = 'random-paper-authors';
      authEl.textContent = p.authors;
      viewer.appendChild(authEl);
    }

    if (p.venue) {
      const venueEl = document.createElement('div');
      venueEl.className = 'random-paper-venue';
      venueEl.textContent = p.venue;
      viewer.appendChild(venueEl);
    }

    if (Array.isArray(p.tags) && p.tags.length) {
      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'random-paper-tags';
      p.tags.forEach(function(tag) {
        const span = document.createElement('span');
        span.className = 'random-paper-tag';
        span.textContent = tag;
        tagsWrap.appendChild(span);
      });
      viewer.appendChild(tagsWrap);
    }

    if (openLink) {
      if (isSafeHref(p.url)) {
        openLink.href = p.url;
        const isExternal = /^https?:\/\//i.test(p.url);
        openLink.target = isExternal ? '_blank' : '_self';
        openLink.rel = isExternal ? 'noopener noreferrer' : '';
        openLink.style.display = 'inline-flex';
      } else {
        openLink.style.display = 'none';
      }
    }
  }

  function loadRandomPaper() {
    if (!PAPERS.length) return;
    if (PAPERS.length === 1) {
      renderPaper(0);
      return;
    }
    let nextIdx = Math.floor(Math.random() * PAPERS.length);
    while (nextIdx === currentIdx) {
      nextIdx = Math.floor(Math.random() * PAPERS.length);
    }
    renderPaper(nextIdx);
  }

  function startAutoRotate() {
    if (rotateTimer) clearInterval(rotateTimer);
    if (PAPERS.length <= 1) return;
    rotateTimer = setInterval(function() {
      if (!isPaused && !document.hidden) {
        loadRandomPaper();
      }
    }, ROTATE_MS);
  }

  document.addEventListener('DOMContentLoaded', function() {
    const card = document.getElementById('random-paper-card');
    const btn = document.getElementById('load-random-paper-btn');
    const viewer = document.getElementById('random-paper-viewer');

    if (btn) {
      btn.addEventListener('click', function() {
        loadRandomPaper();
        startAutoRotate();
      });
    }
    if (viewer) {
      viewer.addEventListener('click', function() {
        const p = PAPERS[currentIdx];
        if (p && isSafeHref(p.url)) {
          if (/^https?:\/\//i.test(p.url)) {
            window.open(p.url, '_blank', 'noopener,noreferrer');
          } else {
            window.location.href = p.url;
          }
        }
      });
    }
    if (card) {
      card.addEventListener('mouseenter', function() { isPaused = true; });
      card.addEventListener('mouseleave', function() { isPaused = false; });
      card.addEventListener('focusin', function() { isPaused = true; });
      card.addEventListener('focusout', function() { isPaused = false; });
    }

    loadRandomPaper();
    startAutoRotate();
  });
})();
</script>
{:/nomarkdown}

{% comment %}
### 10-Year Strategic Research & Student Mentorship Roadmap

My long-term research vision follows a structured 10-year trajectory designed to scale from platform deployment to nationwide dissemination, with **student researchers actively involved at every stage**:

<div class="roadmap-pipeline-wrapper" markdown="0">
<div class="roadmap-pipeline">
<div class="pipeline-node">
<div>
<span class="node-years">Years 1–2</span>
<div class="node-title">Cloud ALP &amp; Experiments</div>
<div class="node-focus">Multi-course deployment, adaptive experiments &amp; dynamic arms (&gt;3 candidate resources)</div>
</div>
<div class="node-undergrad-badge"><i class="fa fa-users"></i> Platform &amp; Experiments</div>
</div>
<div class="pipeline-connector"><i class="fa fa-angle-right"></i></div>
<div class="pipeline-node">
<div>
<span class="node-years">Years 2–3</span>
<div class="node-title">Federated Learning</div>
<div class="node-focus">Decentralized, privacy-preserving learner models</div>
</div>
<div class="node-undergrad-badge"><i class="fa fa-users"></i> Algorithm Prototyping</div>
</div>
<div class="pipeline-connector"><i class="fa fa-angle-right"></i></div>
<div class="pipeline-node">
<div>
<span class="node-years">Years 4–5</span>
<div class="node-title">Multi-Campus Scaling</div>
<div class="node-focus">Cross-institutional deployment & validation</div>
</div>
<div class="node-undergrad-badge"><i class="fa fa-users"></i> Multi-Site User Studies</div>
</div>
<div class="pipeline-connector"><i class="fa fa-angle-right"></i></div>
<div class="pipeline-node">
<div>
<span class="node-years">Years 5–6</span>
<div class="node-title">Longitudinal Impact</div>
<div class="node-focus">Multi-semester retention & capstone tracking</div>
</div>
<div class="node-undergrad-badge"><i class="fa fa-users"></i> Cohort Data Modeling</div>
</div>
<div class="pipeline-connector"><i class="fa fa-angle-right"></i></div>
<div class="pipeline-node">
<div>
<span class="node-years">Years 7–10</span>
<div class="node-title">XAI & Dissemination</div>
<div class="node-focus">Explainable AI models & National open toolkit</div>
</div>
<div class="node-undergrad-badge"><i class="fa fa-users"></i> Lead Co-Authorship</div>
</div>
</div>
</div>

<div class="roadmap-cards-grid" markdown="0">

<div class="roadmap-phase-card">
<div class="phase-header">
<span class="phase-tag">Phase 1 • Years 1–2</span>
<span class="phase-funding-pill"><i class="fa fa-bank"></i> Target: Startup &amp; NSF CRII</span>
</div>
<div class="phase-title">Cloud-Based ALP Platform, Multi-Course Deployment &amp; Adaptive Experiments</div>
<div class="phase-desc">
Architect and deploy a production-ready, cloud-hosted web version of the Adaptive Learning Platform (ALP). Deploy across foundational and advanced computing courses (including CS1/CS2, Data Structures, Software Engineering, and Database Systems) to conduct controlled adaptive experiments in live classroom environments. Simultaneously engineer dynamic arms expansion to scale candidate supplementary materials beyond small fixed sets, accommodating arbitrarily rich resource pools (more than 3 candidate explanations) per technical concept.
</div>
<div class="undergrad-highlight-box">
<strong><i class="fa fa-users"></i> Student Researcher Role:</strong> Students directly engineer full-stack web interfaces, configure cloud deployment pipelines, develop REST APIs, assist in coordinating classroom adaptive experiments across diverse courses, and curate/benchmark candidate technical explanations and instructional artifacts.
</div>
</div>

<div class="roadmap-phase-card">
<div class="phase-header">
<span class="phase-tag">Phase 2 • Years 2–3</span>
<span class="phase-funding-pill"><i class="fa fa-bank"></i> Target: NSF CRII & Campus URCA</span>
</div>
<div class="phase-title">Federated Learning Integration for Privacy-Preserving Personalization</div>
<div class="phase-desc">
Integrate decentralized federated learning into the contextual Thompson sampling architecture. This allows distinct course sections and academic departments to collaboratively learn student preference patterns and material efficacy without centralizing or exposing sensitive learner telemetry or institutional data.
</div>
<div class="undergrad-highlight-box">
<strong><i class="fa fa-users"></i> Student Researcher Role:</strong> Students participate in distributed algorithm prototyping, local client simulation testing, differential privacy audits, and convergence rate benchmarking across synthetic classroom datasets.
</div>
</div>

<div class="roadmap-phase-card">
<div class="phase-header">
<span class="phase-tag">Phase 3 • Years 4–5</span>
<span class="phase-funding-pill"><i class="fa fa-bank"></i> Target: NSF IUSE: Computing & Industry</span>
</div>
<div class="phase-title">Cross-Institutional Scaling & Multi-Campus Empirical Studies</div>
<div class="phase-desc">
Scale ALP deployments to partner colleges and universities across diverse institutional classifications (community colleges, liberal arts colleges, and research universities) to rigorously assess the generalizability of adaptive material recommendations across heterogeneous student preparation levels and demographic cohorts.
</div>
<div class="undergrad-highlight-box">
<strong><i class="fa fa-users"></i> Student Researcher Role:</strong> Students co-lead cross-institutional protocol execution, administer survey instruments, conduct participant usability sessions, and analyze multi-site telemetry logs.
</div>
</div>

<div class="roadmap-phase-card">
<div class="phase-header">
<span class="phase-tag">Phase 4 • Years 5–6</span>
<span class="phase-funding-pill"><i class="fa fa-bank"></i> Target: NSF IUSE / CAREER & Curricular Grants</span>
</div>
<div class="phase-title">Longitudinal Learning Trajectory & Retention Tracking</div>
<div class="phase-desc">
Conduct multi-semester longitudinal tracking to measure how exposure to personalized supplementary materials influences long-term knowledge retention, capstone project execution, self-efficacy, and career outcomes as students advance into upper-division software engineering courses.
</div>
<div class="undergrad-highlight-box">
<strong><i class="fa fa-users"></i> Student Researcher Role:</strong> Students assist with longitudinal cohort tracking, qualitative interview coding, statistical modeling of multi-term retention, and co-authoring peer-reviewed conference manuscripts.
</div>
</div>

<div class="roadmap-phase-card">
<div class="phase-header">
<span class="phase-tag">Phase 5 • Years 7–10</span>
<span class="phase-funding-pill"><i class="fa fa-bank"></i> Target: NSF CAREER & Open-Source Foundations</span>
</div>
<div class="phase-title">Explainable AI (XAI) Integration & National Dissemination</div>
<div class="phase-desc">
Once rich, multi-institutional datasets have reached sufficient statistical power and scale, train and integrate <strong>Explainable AI (XAI)</strong> models into ALP. XAI provides transparent, human-centered rationales for why specific materials are recommended, supporting metacognitive self-regulation for students and actionable diagnostic reasoning for instructors. Release a mature, modular open-source toolkit for nationwide institutional adoption.
</div>
<div class="undergrad-highlight-box">
<strong><i class="fa fa-users"></i> Student Researcher Role:</strong> Students lead algorithmic transparency evaluations, co-author peer-reviewed publications, present findings at premier venues (ACM SIGCSE, IEEE/ACM ICSE-SEET, Learning@Scale), and author developer documentation for national distribution.
</div>
</div>

</div>

### Funding Architecture: Federal, Industry, and Institutional Matrix

A strategic, multi-tiered funding roadmap ensures the long-term sustainability of this research program while continuously supporting student research stipends, lab hardware, and conference travel:

<div class="funding-matrix-grid" markdown="0">

<div class="funding-tier-card">
<div class="funding-tier-header">
<div class="funding-tier-icon"><i class="fa fa-institution"></i></div>
<h4 class="funding-tier-title">Federal Grants</h4>
<div class="funding-tier-subtitle">National Science Foundation (NSF)</div>
</div>
<ul class="funding-items-list">
<li class="funding-item">
<span class="funding-tag">NSF CRII (Years 1–3)</span>
<span class="funding-item-desc">Initial cloud infrastructure, multi-armed bandit validation, and student summer stipends.</span>
</li>
<li class="funding-item">
<span class="funding-tag">NSF IUSE: Computing (Years 3–6)</span>
<span class="funding-item-desc">Cross-institutional scaling, multi-site telemetry data, and curriculum integration.</span>
</li>
<li class="funding-item">
<span class="funding-tag">NSF CAREER (Long-Term)</span>
<span class="funding-item-desc">Core early-career priority combining federated contextual bandits, XAI, and broadening participation.</span>
</li>
<li class="funding-item">
<span class="funding-tag">NSF REU Supplements</span>
<span class="funding-item-desc">Integrated into all federal proposals to secure dedicated student stipends, housing, and conference travel.</span>
</li>
<li class="funding-item">
<span class="funding-tag">NSF SaTC-EDU</span>
<span class="funding-item-desc">Modules for AI-era software security, vulnerability auditing, and defensive coding pedagogy.</span>
</li>
</ul>
<div class="funding-undergrad-footer">
<strong><i class="fa fa-check-circle"></i> Student Impact:</strong> Full semester & summer research stipends, on-campus housing, and travel awards.
</div>
</div>

<div class="funding-tier-card">
<div class="funding-tier-header">
<div class="funding-tier-icon"><i class="fa fa-globe"></i></div>
<h4 class="funding-tier-title">Industry & Societies</h4>
<div class="funding-tier-subtitle">Professional Computing Foundations</div>
</div>
<ul class="funding-items-list">
<li class="funding-item">
<span class="funding-tag">ACM SIGCSE Special Projects</span>
<span class="funding-item-desc">Seed grants to pilot classroom interventions and develop open-access curricular repositories.</span>
</li>
<li class="funding-item">
<span class="funding-tag">ACM & IEEE Travel Awards</span>
<span class="funding-item-desc">Competitive student travel grants to present peer-reviewed papers at SIGCSE, ICER, and ICSE-SEET.</span>
</li>
<li class="funding-item">
<span class="funding-tag">Google & Microsoft Research</span>
<span class="funding-item-desc">Digital learning platform grants, responsible AI education awards, and inclusive computing funding.</span>
</li>
<li class="funding-item">
<span class="funding-tag">AWS Educate & Cloud Credits</span>
<span class="funding-item-desc">Cloud computing allocations powering distributed multi-course ALP hosting and database clusters.</span>
</li>
</ul>
<div class="funding-undergrad-footer">
<strong><i class="fa fa-check-circle"></i> Student Impact:</strong> National conference networking, industry mentors, and hands-on enterprise cloud experience.
</div>
</div>

<div class="funding-tier-card">
<div class="funding-tier-header">
<div class="funding-tier-icon"><i class="fa fa-graduation-cap"></i></div>
<h4 class="funding-tier-title">Institutional Funds</h4>
<div class="funding-tier-subtitle">Internal Campus & Student Grants</div>
</div>
<ul class="funding-items-list">
<li class="funding-item">
<span class="funding-tag">Faculty Startup & Seed Grants</span>
<span class="funding-item-desc">Lab workstations, local testing hardware, server provisioning, and preliminary pilot studies.</span>
</li>
<li class="funding-item">
<span class="funding-tag">Campus URCA / UGR Fellowships</span>
<span class="funding-item-desc">University-wide competitive student fellowships for summer research and academic-year credit.</span>
</li>
<li class="funding-item">
<span class="funding-tag">Curricular Innovation Grants</span>
<span class="funding-item-desc">Internal grants to redesign foundational CS and upper-division software engineering courses.</span>
</li>
<li class="funding-item">
<span class="funding-tag">Departmental Travel Matching</span>
<span class="funding-item-desc">Institutional matching funds supporting student travel for national paper presentations.</span>
</li>
</ul>
<div class="funding-undergrad-footer">
<strong><i class="fa fa-check-circle"></i> Student Impact:</strong> Academic-year research credit, campus fellowships, and departmental publication awards.
</div>
</div>

</div>
{% endcomment %}
