---
title: "Research"
permalink: /research/
author_profile: true
excerpt: "Nonlinear control, pneumatic actuation, and haptic interfaces: from modeling to experimental validation."
---

I develop and experimentally validate **nonlinear control methods and haptic interfaces for medical robotics**. My research at Southern Methodist University connects friction modeling, adaptive robust control, and mechanical design to improve force tracking and fingertip localization.

## Force control of pneumatic actuators

Pneumatic actuators are lightweight and well suited to haptic devices, but friction and uncertain dynamics make precise force control challenging. I develop **sliding mode, adaptive robust, and adaptive super-twisting controllers** that address these challenges through friction compensation and adaptation.

My work connects physical modeling with real-time implementation and hardware experiments, with the goal of delivering reliable force feedback for human–robot interaction.

<figure class="research-figure">
  <img src="{{ '/images/web/force-experiment.webp' | relative_url }}" alt="Pneumatic force-control test rig with a cylinder, displacement sensor, and load cell" width="897" height="585" loading="lazy">
  <figcaption>Pneumatic force-control test rig. ACC 2026, Fig. 8.</figcaption>
</figure>

**Related publications**

- [Adaptive sliding mode control with friction compensation]({{ '/publication/Adaptive' | relative_url }})
- [Static friction compensation and sliding mode force control]({{ '/publication/ACC' | relative_url }})
- [Adaptive super-twisting sliding mode force control]({{ '/publication/adaptive-super-twisting/' | relative_url }})
- [Static friction modeling in miniature pneumatic cylinders]({{ '/publication/miniature-cylinder-friction/' | relative_url }})

## Haptic interfaces for virtual palpation

The **SMU Haptic Glove** is designed to bring the sense of touch to virtual palpation of 3D elastographic images. The glove tracks fingertip motion and uses small pneumatic cylinders to apply forces to the fingers. My goal is to help clinicians feel differences in tissue stiffness as they explore a medical image.

I develop kinematic models of the glove and test them by comparing its built-in sensors with motion capture and by estimating the size of objects held in the hand.

<figure class="research-figure research-figure--glove">
  <img src="{{ '/images/web/haptic-glove.webp' | relative_url }}" alt="SMU Haptic Glove touching a billiard ball during object-size estimation" width="778" height="726" loading="lazy">
  <figcaption>SMU Haptic Glove during object-size estimation. Mechanism and Machine Theory, Fig. 21.</figcaption>
</figure>

**Related publications**

- [SMU Haptic Glove: design and kinematic analyses]({{ '/publication/Design' | relative_url }})
- [Fingertip localization: embedded sensors versus OptiTrack]({{ '/publication/MECC25' | relative_url }})

## Small-scale robotics

My collaborative research also includes **magnetically actuated millimeter-scale locomotion**, extending my work in actuation and robotic dynamics.

[Magnetically Actuated Millimeter-Scale Biped →]({{ '/publication/magnetic-biped/' | relative_url }})

For research inquiries and collaborations, [contact me](mailto:ayacoub@smu.edu).
