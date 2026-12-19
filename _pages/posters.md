---
title: "Posters"
layout: gridlay
sitemap: false
permalink: /posters/
---

<div class="jumbotron" markdown="0">
  <h3><i class="fa fa-picture-o mr-2"></i>Research Posters</h3>
  <p style="color: var(--text-secondary); margin-bottom: 1rem;">
    Click any poster title below to view its PDF here or open it directly.
  </p>

  {% assign has_posters = false %}
  <ul style="list-style: none; padding-left: 0; margin: 0;">
    {% if site.data.posters and site.data.posters.size > 0 %}
      {% assign has_posters = true %}
      {% for poster in site.data.posters %}
        <li style="padding: 0.7rem 0; border-bottom: 1px dashed var(--border-dashed); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.65rem;">
          <div style="min-width: 0; flex: 1 1 240px;">
            {% if poster.date %}
              <span style="display: inline-block; background: var(--entry-period-bg); color: var(--badge-text); padding: 0.15rem 0.5rem; border-radius: 0.35rem; font-weight: 700; font-size: 0.82rem; margin-right: 0.5rem;">{{ poster.date | date_to_string }}</span>
            {% endif %}
            {% if poster.pdf %}
              <a href="{{ poster.pdf | relative_url }}" class="poster-trigger-link" data-poster-title="{{ poster.title | escape }}" data-poster-pdf="{{ poster.pdf | relative_url }}" style="font-weight: 700;">{{ poster.title }}</a>
            {% elsif poster.post_url %}
              <a href="{{ poster.post_url | relative_url }}" style="font-weight: 700;">{{ poster.title }}</a>
            {% endif %}
            {% if poster.venue or poster.authors %}
              <div style="font-size: 0.86rem; color: var(--muted-text); margin-top: 0.25rem;">
                {% if poster.authors %}{{ poster.authors }}{% endif %}{% if poster.authors and poster.venue %} &bull; {% endif %}{% if poster.venue %}{{ poster.venue }}{% endif %}
              </div>
            {% endif %}
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 0.45rem; align-items: center;">
            {% if poster.pdf %}
              <button type="button" class="btn btn-sm poster-trigger-btn" data-poster-title="{{ poster.title | escape }}" data-poster-pdf="{{ poster.pdf | relative_url }}" style="background: var(--ua-crimson); color: #fff; border: none; border-radius: 20px; padding: 4px 12px; font-weight: 600; cursor: pointer;">
                <i class="fa fa-eye mr-1"></i> View Poster
              </button>
              <a href="{{ poster.pdf | relative_url }}" target="_blank" rel="noopener" class="btn btn-sm" style="border: 1px solid rgba(var(--brand-rgb), 0.28); color: var(--ua-crimson); border-radius: 20px; padding: 4px 12px; font-weight: 600; text-decoration: none;">
                <i class="fa fa-download mr-1"></i> PDF
              </a>
            {% endif %}
            {% if poster.post_url %}
              <a href="{{ poster.post_url | relative_url }}" class="btn btn-sm" style="border: 1px solid var(--card-border); color: var(--text-secondary); border-radius: 20px; padding: 4px 12px; font-weight: 600; text-decoration: none;">
                <i class="fa fa-external-link mr-1"></i> Page
              </a>
            {% endif %}
          </div>
        </li>
      {% endfor %}
    {% endif %}

    {% for post in site.posts %}
      {% assign already_listed = false %}
      {% for poster in site.data.posters %}
        {% if poster.post_url == post.url or poster.title == post.title %}
          {% assign already_listed = true %}
        {% endif %}
      {% endfor %}
      {% unless already_listed %}
        {% assign has_posters = true %}
        <li style="padding: 0.7rem 0; border-bottom: 1px dashed var(--border-dashed); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.65rem;">
          <div style="min-width: 0; flex: 1 1 240px;">
            <span style="display: inline-block; background: var(--entry-period-bg); color: var(--badge-text); padding: 0.15rem 0.5rem; border-radius: 0.35rem; font-weight: 700; font-size: 0.82rem; margin-right: 0.5rem;">{{ post.date | date_to_string }}</span>
            <a href="{{ post.url | relative_url }}" style="font-weight: 700;">{{ post.title }}</a>
          </div>
          <a href="{{ post.url | relative_url }}" class="btn btn-sm" style="background: var(--ua-crimson); color: #fff; border-radius: 20px; padding: 4px 12px; font-weight: 600; text-decoration: none;">
            <i class="fa fa-external-link mr-1"></i> Open Poster Page
          </a>
        </li>
      {% endunless %}
    {% endfor %}
  </ul>

  {% unless has_posters %}
    <p style="margin-bottom: 0; color: var(--text-secondary);">No posters posted yet.</p>
  {% endunless %}
</div>

<div id="poster-viewer-panel" class="jumbotron" style="display: none;" markdown="0">
  <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 0.85rem;">
    <h3 id="poster-viewer-title" style="margin: 0;">Poster Preview</h3>
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center;">
      <a id="poster-viewer-download" href="#" target="_blank" rel="noopener" class="btn btn-sm" style="background: var(--ua-crimson); color: #fff; border-radius: 20px; padding: 5px 14px; font-weight: 600; text-decoration: none;">
        <i class="fa fa-external-link mr-1"></i> Open in New Tab
      </a>
      <button type="button" id="poster-viewer-close" class="lock-toggle-btn">
        <i class="fa fa-times"></i> Close
      </button>
    </div>
  </div>
  <div class="pdf-container" id="posters-pdf-container"></div>
</div>

<script>
(function() {
  var panel = document.getElementById('poster-viewer-panel');
  var titleEl = document.getElementById('poster-viewer-title');
  var downloadEl = document.getElementById('poster-viewer-download');
  var closeBtn = document.getElementById('poster-viewer-close');
  var container = document.getElementById('posters-pdf-container');

  function closePosterViewer() {
    if (container) container.textContent = '';
    if (panel) panel.style.display = 'none';
  }

  function openPosterViewer(pdfUrl, title) {
    if (!pdfUrl || !panel || !container) return;
    var isSmallMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && window.innerWidth < 700;
    if (isSmallMobile) {
      window.open(pdfUrl, '_blank', 'noopener');
      return;
    }

    if (titleEl) titleEl.textContent = title || 'Poster Preview';
    if (downloadEl) downloadEl.href = pdfUrl;
    container.textContent = '';

    var obj = document.createElement('object');
    obj.className = 'embedded-pdf';
    obj.data = pdfUrl;
    obj.type = 'application/pdf';

    var fallbackP = document.createElement('p');
    fallbackP.textContent = 'Your browser does not support embedded PDFs. ';
    var fallbackLink = document.createElement('a');
    fallbackLink.href = pdfUrl;
    fallbackLink.target = '_blank';
    fallbackLink.rel = 'noopener';
    fallbackLink.textContent = 'Download the PDF';
    fallbackP.appendChild(fallbackLink);
    obj.appendChild(fallbackP);

    container.appendChild(obj);
    panel.style.display = 'block';
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.poster-trigger-link').forEach(function(link) {
      link.addEventListener('click', function(e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        openPosterViewer(link.getAttribute('data-poster-pdf'), link.getAttribute('data-poster-title'));
      });
    });

    document.querySelectorAll('.poster-trigger-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        openPosterViewer(btn.getAttribute('data-poster-pdf'), btn.getAttribute('data-poster-title'));
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closePosterViewer);
    }
  });
})();
</script>
