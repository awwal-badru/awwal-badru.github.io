---
title: "Software"
layout: gridlay
sitemap: false
permalink: /software/
---

<div class="about-section jumbotron" markdown="0">
  <h3>Software Projects</h3>
  <div class="software-quick-actions">
    <a href="https://myalp.cs.ua.edu" target="_blank" rel="noopener noreferrer" class="poster-btn-primary">Learning Hub</a>
    <a href="https://mtcfs.netlify.app/" target="_blank" rel="noopener noreferrer" class="poster-btn-secondary">Cooperative Financial System</a>
    <a href="https://github.com/awwal-badru/geolocation-alert" target="_blank" rel="noopener noreferrer" class="poster-btn-secondary">Eagle Geolocation Alert</a>
    <a href="https://github.com/awwal-badru" target="_blank" rel="noopener noreferrer" class="poster-btn-secondary">GitHub Repos</a>
    <a href="https://adaptiveexperiments.github.io" target="_blank" rel="noopener noreferrer" class="poster-btn-secondary">EASI Project</a>
  </div>
</div>

<div class="about-section jumbotron" markdown="0">
  <div class="software-card-header">
    <h3>Adaptive Supplementary Materials &mdash; Classroom Platform</h3>
    <span class="software-role-badge">Primary Project</span>
  </div>
  <p>
    A deployed system that uses contextual Thompson Sampling to deliver vetted, preference-aligned supplementary resources to students in real time. The system relies on live student ratings (no generative-AI content generation for core materials) and emphasizes transparency, instructor control, and lightweight, interpretable algorithms.
  </p>
  <ul class="software-meta-list">
    <li><strong>Short summary:</strong> Real-time personalization of curated learning resources to improve engagement and perceived usefulness in software engineering courses.</li>
    <li><strong>Role:</strong> Researcher, Developer, Maintainer, Instructor, and Learning Science Analyst.</li>
    <li><strong>Website:</strong> <a href="https://myalp.cs.ua.edu" target="_blank" rel="noopener noreferrer" class="poster-btn-secondary" style="margin-right: 0.45rem;">Participate in my Adaptive Learning Platform experiment</a> <code class="software-url-code">https://myalp.cs.ua.edu</code></li>
    <li><strong>Tech stack:</strong> JavaScript frontend (React.js), Node.js backend, PostgreSQL, small Python/JS bandit module for contextual Thompson Sampling, CSV/JSON export for mixed-methods analysis.</li>
  </ul>
  <div class="software-features-label">Key features</div>
  <ul class="software-features-list">
    <li>Contextual Thompson Sampling for per-topic personalization</li>
    <li>Instructor dashboard for curation and monitoring</li>
    <li>Live student rating collection and analytics</li>
    <li>Exportable data for qualitative and quantitative research</li>
  </ul>
</div>

<div class="about-section jumbotron" markdown="0">
  <h3>Financial System for Cooperative Society</h3>
  <p>
    A web-based financial management system for cooperative societies to manage member accounts, transactions, savings, and loans.
  </p>
  <ul class="software-meta-list">
    <li><strong>Short summary:</strong> Lightweight cooperative finance management with member accounting and reporting.</li>
    <li><strong>Role:</strong> Developer / Maintainer.</li>
    <li><strong>Website:</strong> <a href="https://mtcfs.netlify.app/" target="_blank" rel="noopener noreferrer" class="poster-btn-secondary" style="margin-right: 0.45rem;">View Financial System</a> <code class="software-url-code">https://mtcfs.netlify.app/</code></li>
    <li><strong>Tech stack:</strong> MERN &mdash; MongoDB, Express, React, Node.js; Netlify-hosted frontend (client) and Node/Express backend with MongoDB (Atlas).</li>
  </ul>
  <div class="software-features-label">Key features</div>
  <ul class="software-features-list">
    <li>Member account management</li>
    <li>Transaction logging and summaries</li>
  </ul>
</div>

<div class="about-section jumbotron" markdown="0">
  <h3>Eagle &mdash; Geolocation Alert &amp; Emergency Response System</h3>
  <p>
    A cross-platform mobile and web application designed to connect citizens in distress with nearby emergency response units (Police, Medical, Fire/FRSC, Amotekun) in real time. The platform features an event-driven serverless architecture, live GPS navigation, and localized spatial querying to ensure fast, reliable emergency routing.
  </p>
  <ul class="software-meta-list">
    <li><strong>Short summary:</strong> Geolocation-based emergency alert and tracking system enabling citizens to broadcast one-touch SOS signals and responders to navigate to incidents in real time.</li>
    <li><strong>Role:</strong> Developer / Maintainer.</li>
    <li><strong>Website:</strong> <a href="https://github.com/awwal-badru/geolocation-alert" target="_blank" rel="noopener noreferrer" class="poster-btn-secondary" style="margin-right: 0.45rem;">View GitHub Repository</a> <code class="software-url-code">https://github.com/awwal-badru/geolocation-alert</code></li>
    <li><strong>Tech stack:</strong> Flutter &amp; Dart (iOS, Android, Web), Riverpod (state management), Firebase (Auth, Cloud Firestore, Cloud Storage, Node.js Cloud Functions), Google Maps Platform (Maps SDK, Geocoding, Places, Directions), <code>geoflutterfire_plus</code> (geohash indexing), and an offline mock engine for developer testing.</li>
  </ul>
  <div class="software-features-label">Key features</div>
  <ul class="software-features-list">
    <li>One-touch SOS alerting with agency categories (Police, Medical, Fire, Crime, Accident).</li>
    <li>Real-time location streaming and routing navigation for citizens and active emergency units.</li>
    <li>Interactive web-based dispatcher command center console with active ticket tracking and responder map.</li>
    <li>Spatial responder querying (e.g. searching within 5km radius) using Firestore-compatible geohashing.</li>
    <li>Clean serverless backend validation using Firestore Security Rules and Firebase App Check.</li>
    <li>Fully simulated offline mock mode enabling end-to-end flow execution without active API tokens.</li>
  </ul>
  <div class="software-gallery">
    <div class="software-shot is-mobile">
      <div class="software-shot-caption">Citizen SOS (Mobile)</div>
      <img src="{{ site.url }}{{ site.baseurl }}/images/eagle_citizen_sos_mobile.png" alt="Citizen SOS Mobile View">
    </div>
    <div class="software-shot is-mobile">
      <div class="software-shot-caption">Responder Portal (Mobile)</div>
      <img src="{{ site.url }}{{ site.baseurl }}/images/eagle_responder_portal_mobile.png" alt="Responder Portal Mobile View">
    </div>
    <div class="software-shot is-desktop">
      <div class="software-shot-caption">Dispatcher Command Center (Desktop)</div>
      <img src="{{ site.url }}{{ site.baseurl }}/images/eagle_command_center_desktop.png" alt="Command Center Desktop View">
    </div>
  </div>
</div>

