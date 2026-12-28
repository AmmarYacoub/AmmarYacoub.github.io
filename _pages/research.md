---
title: "Research"
permalink: /research/
author_profile: true
excerpt: "I study how the SMU Haptic Glove can convey tissue stiffness through touch, how to control pneumatic forces, and how miniature robots walk."
---

<div class="glove-heading">
  <h2 id="haptic-interfaces-for-virtual-palpation">Haptic interfaces for virtual palpation</h2>
  <a class="academic-button academic-button--outline" href="{{ '/files/SMU-Haptic-Glove-Poster-2026.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">View poster (PDF)<span aria-hidden="true">↗</span><span class="visually-hidden"> (opens in a new tab)</span></a>
</div>

At SMU’s Systems Lab, I develop models and control methods for the **SMU Haptic Glove**. Our goal is to let clinicians feel differences in tissue stiffness as they explore a 3D elastography scan.

<figure class="research-figure research-goal">
  <a href="{{ '/images/web/virtual-palpation.webp' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge the virtual palpation concept in a new tab">
    <img src="{{ '/images/web/virtual-palpation.webp' | relative_url }}" alt="Magnetic resonance elastography maps stiffness in the liver. A glove would reproduce the resistance at the point a user touches in the virtual liver." width="2752" height="1176" fetchpriority="high">
  </a>
  <figcaption>In this example, the glove would press back more firmly as the user touches a stiffer region of the virtual liver.</figcaption>
</figure>

<div class="glove-studies">
  <figure class="research-figure">
    <a href="{{ '/images/web/glove-framework.webp' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge the system diagram in a new tab">
      <img src="{{ '/images/web/glove-framework.webp' | relative_url }}" alt="MRI and elastography data feed a virtual organ model. Motion capture tracks hand pose, the headset displays the model, and the glove exchanges fingertip positions and forces with it." width="1336" height="1125" loading="lazy">
    </a>
    <figcaption><strong>System design</strong>The model combines organ anatomy from MRI with a stiffness map from elastography to determine the force at each fingertip.</figcaption>
  </figure>
  <figure class="research-figure">
    <a href="{{ '/images/web/fingertip-workspace.webp' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge the 2D fingertip workspace in a new tab">
      <img src="{{ '/images/web/fingertip-workspace.webp' | relative_url }}" alt="Side view of the glove’s finger mechanism with red and blue curves tracing reachable fingertip positions." width="1148" height="912" loading="lazy">
    </a>
    <figcaption><strong>2D fingertip workspace</strong>I model how the glove’s linkages move to map the positions a fingertip can reach as the finger bends.</figcaption>
  </figure>
  <figure class="research-figure">
    <a href="{{ '/images/web/haptic-glove.webp' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge the glove experiment in a new tab">
      <img src="{{ '/images/web/haptic-glove.webp' | relative_url }}" alt="The SMU Haptic Glove holding a billiard ball of known diameter during a size estimation experiment." width="778" height="726" loading="lazy">
    </a>
    <figcaption><strong>Experimental validation</strong>I checked fingertip positions against motion capture and used them to estimate object size. <cite>Mechanism and Machine Theory</cite>, Fig. 21.</figcaption>
  </figure>
</div>

**Related publications**

<ul class="related-papers">
  <li><a href="{{ '/publication/Design' | relative_url }}" target="_blank" rel="noopener noreferrer">SMU Haptic Glove design and kinematics<span class="visually-hidden"> (opens in a new tab)</span></a></li>
  <li><a href="{{ '/publication/MECC25' | relative_url }}" target="_blank" rel="noopener noreferrer">Fingertip localization with embedded sensors and OptiTrack cameras<span class="visually-hidden"> (opens in a new tab)</span></a></li>
</ul>

## Force control of pneumatic actuators

<div class="force-study">
  <div>
    <p>Small pneumatic cylinders apply force to the fingers. Friction can delay the piston’s motion, making subtle changes in resistance difficult to reproduce.</p>
    <p>I model this friction and experimentally test <strong>sliding mode, adaptive super-twisting, and adaptive robust controllers</strong> to improve how closely the cylinder follows a commanded force.</p>
  </div>
  <figure class="research-figure">
    <a href="{{ '/images/web/force-experiment.webp' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="Enlarge the pneumatic test rig in a new tab">
      <img src="{{ '/images/web/force-experiment.webp' | relative_url }}" alt="Pneumatic cylinder connected to a displacement sensor and load cell on the force control test rig." width="897" height="585" loading="lazy">
    </a>
    <figcaption>Force tracking experiment, ACC 2026, Fig. 8.</figcaption>
  </figure>
</div>

**Related publications**

<ul class="related-papers">
  <li><a href="{{ '/publication/Adaptive' | relative_url }}" target="_blank" rel="noopener noreferrer">Adaptive sliding mode control with friction compensation<span class="visually-hidden"> (opens in a new tab)</span></a></li>
  <li><a href="{{ '/publication/ACC' | relative_url }}" target="_blank" rel="noopener noreferrer">Static friction compensation and sliding mode force control<span class="visually-hidden"> (opens in a new tab)</span></a></li>
  <li><a href="{{ '/publication/adaptive-super-twisting/' | relative_url }}" target="_blank" rel="noopener noreferrer">Adaptive super-twisting sliding mode force control<span class="visually-hidden"> (opens in a new tab)</span></a></li>
  <li><a href="{{ '/publication/miniature-cylinder-friction/' | relative_url }}" target="_blank" rel="noopener noreferrer">Static friction modeling in miniature pneumatic cylinders<span class="visually-hidden"> (opens in a new tab)</span></a></li>
</ul>

## Small-scale robotics

With collaborators at SMU, I studied how the timing of magnetic forces affects the stability and direction of a millimeter-scale walking robot.

<a href="{{ '/publication/magnetic-biped/' | relative_url }}" target="_blank" rel="noopener noreferrer">Magnetically actuated millimeter-scale biped <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens in a new tab)</span></a>

For research inquiries and collaborations, [contact me](mailto:ayacoub@smu.edu).
