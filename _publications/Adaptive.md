---
title: Adaptive Sliding Mode Control with Friction Compensation for Force Tracking of a Small Pneumatic Cylinder
collection: publications
category: conferences
permalink: /publication/Adaptive
date: '2026-12-16'
venue: 65th IEEE Conference on Decision and Control (CDC)
citation: Yacoub, A., Hurmuzlu, Y., & Richer, E. (2026). Adaptive Sliding Mode Control with Friction Compensation for Force Tracking of a Small Pneumatic Cylinder. 65th IEEE Conference on Decision and Control (CDC), Honolulu, HI. Accepted, awaiting publication.
authors:
- Ammar Yacoub
- Yildirim Hurmuzlu
- Edmond Richer
summary: The controller adapts to changes in friction as a small pneumatic cylinder tracks a commanded force.
status: accepted
programurl: https://css.paperplaza.net/conferences/conferences/CDC26/program/CDC26_ContentListWeb_3.html#wect19_03
bibtexurl: /files/CDC2026.bib
last_modified_at: '2026-12-28'
---

<figure class="research-figure control-diagram">
  <a href="{{ '/images/web/asmc-fc-block-diagram.png' | relative_url }}" target="_blank" rel="noopener noreferrer">
    <img src="{{ '/images/web/asmc-fc-block-diagram.png' | relative_url }}" width="1750" height="950" alt="The controller compares force estimated from cylinder pressures with the desired force. The tracking error drives parameter adaptation, linear feedback and robust feedback. These feedback terms combine with model compensation to generate the valve command.">
    <span class="visually-hidden">Open the full-size block diagram in a new tab.</span>
  </a>
  <figcaption><strong>Adaptive sliding mode control with friction compensation (ASMC-FC)</strong>The controller updates its friction estimates as the cylinder tracks the desired force.</figcaption>
</figure>

Pneumatic actuators exhibit strong nonlinearities and considerable uncertainties that include time-varying friction, making precise force tracking control challenging. This is exacerbated in small-scale cylinders, where internal friction can represent a significant percentage of the maximum output force. To address these issues, this paper presents an adaptive sliding mode control method with friction compensation (ASMC-FC). The controller integrates online parameter adaptation for managing slow-varying friction uncertainties with sliding mode control (SMC) to ensure robustness against unmodeled dynamics and rapidly changing uncertain parameters. 

Experimental validation is conducted on a double-acting, single-rod small pneumatic cylinder. The results demonstrate that the proposed approach offers better force tracking and increased robustness compared to standard SMC.
