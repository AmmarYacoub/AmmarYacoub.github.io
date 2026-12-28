---
layout: single
title: "Curriculum vitae"
permalink: /cv/
author_profile: true
excerpt: "Ammar H. Yacoub’s academic CV, including research, publications, engineering experience, teaching, and awards at SMU."
redirect_from:
  - /resume
---

<div class="cv-download">
  <a class="academic-button" href="{{ '/files/Ammar_Yacoub_CV.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="Download full CV (PDF, opens in a new tab)">Download full CV (PDF)</a>
  <span>December 2026 · 3 pages</span>
</div>

## Education

- **Ph.D. in Mechanical Engineering**, Southern Methodist University — expected May 2027
- **M.Sc. in Mechanical/Mechatronics Engineering**, Jordan University of Science and Technology — 2022
- **B.Sc. in Mechatronics Engineering**, University of Jordan — 2017

## Research experience

**Graduate Research Assistant · SMU Systems Laboratory**<br>
September 2023–present

I design and test control methods for pneumatic actuators and study how the [SMU Haptic Glove]({{ '/research/#haptic-interfaces-for-virtual-palpation' | relative_url }}) tracks hand motion and applies forces to the fingertips. My doctoral advisor is Prof. Yildirim Hurmuzlu.

**Undergraduate Research Assistant · University of Jordan**<br>
2016–2017

I used Monte Carlo simulation to investigate how elevator control strategies affect passenger traffic.

## Publications

<ul class="cv-publications">
{% for category in site.publication_category %}
  {% assign papers = site.publications | where: 'category', category[0] %}
  {% if papers.size > 0 %}<li><a href="{{ '/publications/' | relative_url }}#{{ category[0] | slugify }}">{{ category[1].title }} ({{ papers.size }})</a></li>{% endif %}
{% endfor %}
</ul>

## Teaching experience

**Graduate Teaching Assistant · Southern Methodist University**<br>
September 2023–spring 2026

I developed [laboratory exercises and curriculum]({{ '/teaching/#laboratory-development' | relative_url }}) and taught undergraduate students in three courses.

{% assign teaching = site.teaching | sort: 'teaching_order' %}
<ul>
{% for course in teaching %}
  <li><a href="{{ course.url | relative_url }}">{{ course.title | escape }}</a></li>
{% endfor %}
</ul>

## Industry experience

**Teeba Investment for Developed Food Processing · Al-Hallabat, Jordan**

- **Automation Engineer, 2019–2023.** I diagnosed PLC and SCADA faults, restored communication between production equipment and the control room, and specified sensors, drives, and actuators.
- **Electrical Engineer, 2018–2019.** I installed electrical equipment, performed diagnostic tests, and carried out preventive maintenance across the plant.

## Awards and fellowships

{% assign awards = site.awards | sort: 'date' | reverse %}
<ul class="recognition-list">
{% for award in awards %}
  <li><span class="recognition-year">{% if award.display_year %}{{ award.display_year }}{% else %}{{ award.date | date: '%Y' }}{% endif %}</span><a href="{{ award.url | relative_url }}">{{ award.title | escape }}</a></li>
{% endfor %}
</ul>
