---
permalink: /
title: "About me"
author_profile: true
excerpt: "Ammar H. Yacoub — mechanical engineering Ph.D. candidate at SMU researching haptics, medical robotics, and nonlinear control."
redirect_from:
  - /about/
  - /about.html
selected_publications:
  - /publication/Design
  - /publication/ACC
  - /publication/magnetic-biped/
---

<div class="academic-intro">
  <div class="intro-copy">
    <p class="eyebrow">Mechanical engineering · SMU</p>
    <h2>Connecting control theory with the sense of touch.</h2>
    <p class="intro-lead">I’m Ammar H. Yacoub, a Ph.D. candidate at Southern Methodist University. I develop control methods for a robotic glove designed to help clinicians feel differences in tissue stiffness in 3D medical images.</p>
    <div class="academic-actions">
      <a class="academic-button" href="{{ '/research/' | relative_url }}">Explore research →</a>
      <a class="academic-button academic-button--outline" href="{{ '/files/Ammar_Yacoub_CV.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="Download CV (PDF, opens in a new tab)">Download CV (PDF)</a>
    </div>
  </div>
  <a class="intro-glove" href="{{ '/research/#haptic-interfaces-for-virtual-palpation' | relative_url }}">
    <img src="{{ '/images/web/haptic-glove.webp' | relative_url }}" width="778" height="726" fetchpriority="high" alt="A gloved hand touching a billiard ball during an object-size experiment">
    <span>SMU Haptic Glove <span aria-hidden="true">→</span></span>
  </a>
</div>

As a research assistant in SMU’s Systems Lab, I work on the **SMU Haptic Glove** for virtual palpation of 3D elastography images. I model the glove’s kinematics and dynamics and experimentally test **sliding mode, super-twisting, and adaptive robust controllers** to improve force feedback from its pneumatic actuators.

Before my Ph.D., I spent more than five years in [industrial automation]({{ '/cv/#industry-experience' | relative_url }}), working with the sensors, actuators, and control systems that keep production lines running.

## Selected publications

{% assign published_papers = site.publications | where: "status", "published" %}
<ul class="selected-papers">
  {% for path in page.selected_publications %}
    {% assign paper = published_papers | where: "permalink", path | first %}
    {% if paper %}
      <li>
        <time datetime="{{ paper.date | date: '%Y' }}">{{ paper.date | date: '%Y' }}</time>
        <div>
          <a href="{{ paper.url | relative_url }}" target="_blank" rel="noopener noreferrer">{{ paper.title | escape }}<span class="visually-hidden"> (opens in a new tab)</span></a>
          <cite>{{ paper.venue | escape }}</cite>
        </div>
      </li>
    {% endif %}
  {% endfor %}
</ul>

[View all publications →]({{ '/publications/' | relative_url }})

## Recent news

<ul class="recognition-list academic-news">
  <li><time datetime="2026-12">Dec 2026</time><span>IEEE CDC in Honolulu featured our <a href="{{ '/publication/Adaptive' | relative_url }}">adaptive sliding mode control paper</a> in its technical program.</span></li>
  <li><time datetime="2026-10">Oct 2026</time><span><em>Mechanism and Machine Theory</em> published our <a href="{{ '/publication/Design' | relative_url }}">study of the SMU Haptic Glove</a> online.</span></li>
  <li><time datetime="2026-07">Jul 2026</time><span>SMU Lyle featured my work on <a href="{{ '/posts/smu-lyle-laboratories-news/' | relative_url }}">laboratory development and curriculum design</a>.</span></li>
</ul>

<div class="academic-columns" markdown="1">
<section markdown="1">

## Research interests

- Nonlinear and robust control
- Sliding mode and adaptive control
- Mechatronics and pneumatic actuation
- Medical robotics and haptics

</section>
<section markdown="1">

## Education

<dl class="education-list">
  <dt>Ph.D. in Mechanical Engineering</dt>
  <dd>Southern Methodist University · Expected May 2027</dd>
  <dt>M.Sc. in Mechanical/Mechatronics Engineering</dt>
  <dd>Jordan University of Science and Technology · 2022</dd>
  <dt>B.Sc. in Mechatronics Engineering</dt>
  <dd>University of Jordan · 2017</dd>
</dl>

</section>
</div>

## Recent recognition

{% assign recent_awards = site.awards | sort: 'date' | reverse %}
<ul class="recognition-list">
{% for award in recent_awards limit:3 %}
  <li><span class="recognition-year">{% if award.display_year %}{{ award.display_year }}{% else %}{{ award.date | date: '%Y' }}{% endif %}</span><a href="{{ award.url | relative_url }}">{{ award.title }}</a></li>
{% endfor %}
</ul>

## Teaching and mentorship

I taught undergraduate laboratories in control systems, mechanical measurements, and mechatronics at SMU. I also helped design experiments that let students test their models on physical hardware.

[Explore my teaching experience →]({{ '/teaching/' | relative_url }})

<div class="academic-contact">
  <h2>Get in touch</h2>
  <p>For questions about my research, teaching, or potential collaborations, reach me at <a href="mailto:ayacoub@smu.edu">ayacoub@smu.edu</a>.</p>
</div>
