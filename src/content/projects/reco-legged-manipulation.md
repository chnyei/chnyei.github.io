---
title: 'ReCo: Response-Consistent Locomotion with Policy-Aware MPC for Legged Manipulation'
shortTitle: ReCo Legged Manipulation
blurb: Coupling response-consistent RL locomotion with policy-aware MPC for continuous legged manipulation while walking.
kind: research
categories: [legged-manipulation, control, robot-learning]
order: 5
status: submitted
period: Jul 2026–Present
context: CoreLab, NUS · Advisor Prof. Lin Zhao
team: 'Kuankuan Sima, Yichao Gao, Chenxi Gu, Kefan Zhao, Lin Zhao'
contextLogo: { src: /assets/icons/corelab-mark.svg, shape: square, small: true }
contextUrl: https://arxiv.org/abs/2610.01612
summary: >-
  Continuous legged manipulation requires accurate world-frame SE(3) end-effector tracking while a
  quadruped keeps walking. ReCo trains a gait-conditioned locomotion policy to respond repeatably
  across randomized dynamics, identifies a compact closed-loop response model with gait-periodic
  body harmonics, and embeds it into a 100 Hz OCS2 policy-aware MPC to jointly plan locomotion
  commands and 6-DoF arm motion onboard a Unitree Go2 + ARX X5 robot.
results:
  - {
      value: '−28.7% / −27.4%',
      label: 'EE position & orientation RMSE vs. strongest baseline across 100 uneven-terrain runs',
    }
  - {
      value: '−59.6%',
      label: 'normalized closed-loop velocity prediction MSE via response-consistent RL shaping',
    }
  - {
      value: '75 / 100',
      label: 'benchmark trajectories completed under 80 N push impulses (best baseline: 42 / 100)',
    }
stack:
  - { label: C++, icon: cplusplus }
  - { label: Python, icon: python }
  - { label: OCS2, glyph: OCS2 }
  - { label: PyTorch, icon: pytorch }
  - { label: ROS 2, icon: ros }
  - { label: MuJoCo, glyph: MJ }
  - { label: Isaac Gym, glyph: IG }
  - { label: Docker, icon: docker }
  - { label: Jetson Orin, glyph: ORIN }
tags:
  [
    Legged Manipulation,
    Policy-Aware MPC,
    Reinforcement Learning,
    Unitree Go2,
    ARX X5,
    OCS2,
    ICRA 2027 Submission,
  ]
links:
  - { label: 'arXiv:2610.01612 ↗', href: 'https://arxiv.org/abs/2610.01612', external: true }
  - { label: 'Paper PDF ↗', href: 'https://arxiv.org/pdf/2610.01612', external: true }
note: >-
  Submitted to IEEE ICRA 2027 · Preprint available on arXiv (arXiv:2610.01612).
media:
  badge: NUS CoreLab · ICRA 2027 Submission
  items:
    - src: /assets/media/reco/strobe-locomanip.webp
      alt: >-
        Strobe composite of a Unitree Go2 quadruped carrying a 6-DoF ARX X5 arm walking continuously
        across laboratory mats while smoothly lifting and placing an object onto stacked cardboard boxes
      caption: Continuous onboard locomotion and manipulation on the Unitree Go2 + ARX X5 platform
      fit: cover
    - src: /assets/media/reco/real-world-tasks.webp
      alt: >-
        Four real-world mobile manipulation demonstrations executed onboard: placing a bottle onto
        stacked boxes, organizing tools in a floor toolbox, sliding open a wooden cabinet door, and
        placing an item onto a bookshelf while walking
      caption: Real-world tasks — stacked-box placement, tool organization, cabinet-door opening & shelf manipulation
      fit: contain
      background: '#ffffff'
    - src: /assets/media/reco/reco-architecture.webp
      alt: >-
        Overview diagram of ReCo showing (A) Response-Consistent Locomotion Policy trained with
        reference transient, phase repeatability and cross-domain consistency, (B) Identified
        closed-loop response model with command-response dynamics and gait-periodic body motion, and
        (C) Policy-Aware MPC jointly outputting leg commands and arm joint velocities
      caption: ReCo architecture — coupling response-shaped RL locomotion with identified policy-aware MPC
      fit: diagram
    - src: /assets/media/reco/mocap-tracking.webp
      alt: >-
        Motion-capture hardware experiments showing strobe snapshots of Go2-X5 walking on the left and
        3D RViz trajectories comparing yellow reference and cyan measured end-effector SE(3) paths on the right
      caption: Motion-capture hardware verification (0.076 m position RMSE, 9.93° orientation RMSE across 8 trajectories)
      fit: contain
      background: '#111113'
    - src: /assets/media/reco/mujoco-comparison.webp
      alt: >-
        Four-panel uneven-terrain MuJoCo comparison of Pure MPC, UMI on Legs (falling), Ma et al., and
        ReCo (Ours) tracking a 3D world-frame end-effector curve
      caption: Uneven-terrain MuJoCo benchmark comparison against Pure MPC, UMI on Legs, and Ma et al.
      fit: diagram
    - src: /assets/media/reco/tracking-errors.webp
      alt: >-
        Three-panel plot showing XY end-effector trajectory projection, end-effector position error in cm,
        and orientation error in degrees over 10 seconds for Reference, Ours, Ma et al., Pure MPC, and UMI on Legs
      caption: Representative 3.43 m trajectory — ReCo cuts position and orientation RMSE to less than half of Pure MPC and Ma et al.
      fit: diagram
    - src: /assets/media/reco/response-prediction.webp
      alt: >-
        Two-panel time-series plot comparing standard locomotion (with irregular gait velocity dips) against
        response-consistent locomotion, where measured forward velocity closely matches the 0.50 s model forecast
      caption: Response shaping eliminates irregular transient dips and lowers 0.25–1.0 s velocity prediction MSE by 59.6%
      fit: diagram
    - src: /assets/media/reco/gait-periodic-height.webp
      alt: >-
        Plot showing 0.25 s base height prediction with and without gait-periodic phase harmonics, and height RMSE
        across horizons from 0.10 s to 1.00 s
      caption: Gait-periodic harmonic model reduces 0.10–0.34 s vertical base prediction RMSE by 44.8% (6.49 → 3.58 mm)
      fit: diagram
---

## Core Insight & Motivation

Equipping a quadruped with a multi-DoF manipulator enables mobile manipulation across uneven indoor and field environments, yet **every step moves the arm's mounting base**: planar lag, pitch/roll attitude shifts, and trot-frequency height oscillations propagate directly to the world-frame end-effector (EE) pose.

Hybrid **RL + MPC** architectures assign rough-terrain locomotion to a learned policy and base–arm coordination to model predictive control. Their bottleneck lies at the **locomotion–manipulation interface**: MPC can only compensate for base motion that it can accurately predict, whereas a standard RL policy's closed-loop response varies unpredictably with gait phase, contact timing, arm configuration, and payload.

**ReCo** addresses both sides of this interface:

1. **Train for predictability, not just survival.** A locomotion policy should be shaped during RL training so that its transient command response and gait-periodic body motion remain repeatable across randomized dynamics and arm motions.
2. **Plan with the policy's true closed-loop dynamics.** Once the policy's response is repeatable, a compact low-order + harmonic model identified offline lets MPC anticipate base lag and stride oscillations over a 1.0 s horizon, coordinating slow base travel with fast local arm corrections.

## Method Overview

- **Response-Consistent Locomotion Policy (Isaac Gym, PPO).** Built upon a gait-conditioned locomotion interface commanding `c = (c_x, c_y, c_ω, c_h, c_θ)` in ℝ⁵, ReCo introduces four response-shaping mechanisms:
  - _Critically damped reference generator_ defining target transients for velocity, height, and pitch channels (gated off during external push recovery so robustness takes priority);
  - _Gait-phase repeatability regularization_ separating command transients from stride-periodic oscillations via running phase–speed bins;
  - _Steady-state gain consistency_ penalizing command tracking bias;
  - _Cross-domain twin consistency_ pairing randomized mass/payload/friction/actuator instances with synchronized nominal environments.
- **Identified Closed-Loop Response Model.** Frozen policies are excited offline with step, ramp, and chirp commands to fit first-order velocity lags alongside a two-harmonic (`N_h = 2`, stride and half-stride) speed-dependent gait-periodic model on mounting-plane height, pitch, and roll `η = (z, θ, ρ)`.
- **Policy-Aware OCS2 MPC (100 Hz).** Formulated over a 16-dimensional state `x = (x_base, φ, q)` in ℝ¹⁶ and 11-dimensional input `u = (c, u_q)` in ℝ¹¹ (67 shooting nodes over a 1.0 s horizon), solved via multiple-shooting SQP with automatic differentiation, sign-aligned quaternion orientation residuals, joint/command bounds, and self-collision penalties.

## Simulation Benchmark & Ablations

All controllers were evaluated in MuJoCo (2.5 ms physics step) on a deterministic 16 × 16 m uneven heightfield (±0.10 m elevation) across 50 diverse world-frame SE(3) trajectories under both nominal execution and an 80 N (8 N·s) lateral base impulse (100 runs per controller):

<section class="table-scroll" aria-label="Simulation benchmark results" tabindex="0">

| Controller                | Paradigm     | Position RMSE (m) ↓ | Orientation RMSE (°) ↓ | Progress (%) ↑ |    Success ↑ |     Falls ↓ |
| ------------------------- | ------------ | ------------------: | ---------------------: | -------------: | -----------: | ----------: |
| Ma et al.                 | RL + MPC     |       0.199 ± 0.114 |            32.7 ± 14.6 |           82.6 |     31 / 100 |     8 / 100 |
| Pure MPC                  | Model-based  |       0.189 ± 0.038 |            46.8 ± 14.2 |           80.5 |     19 / 100 |    12 / 100 |
| UMI on Legs               | Learning     |       0.883 ± 0.832 |            81.1 ± 34.3 |           12.9 |     12 / 100 |    80 / 100 |
| RoboDuet + Pure Pursuit   | Learning     |       0.679 ± 0.603 |            79.9 ± 29.0 |           65.7 |     42 / 100 |     9 / 100 |
| Visual WBC + Pure Pursuit | Learning     |       1.454 ± 1.101 |            68.2 ± 30.1 |           25.0 |     23 / 100 |    38 / 100 |
| **ReCo (Ours)**           | **RL + MPC** |   **0.135 ± 0.091** |        **23.8 ± 13.7** |       **94.0** | **75 / 100** | **3 / 100** |

</section>

- **2×2 Factorial Ablation:** Response shaping alone lowers position RMSE by **35.4%** (0.257 → 0.166 m), and adding closed-loop model identification reduces it by a further **18.7%** to **0.135 m** while achieving the lowest EE jerk and leg torque RMS.
- **Repeatability Under Arm Motion:** Periodic 6-DoF arm motion increases forward-velocity residual RMS by only **0.0040 m/s** under the shaped policy versus **0.0210 m/s** without shaping — suppressing arm-induced disturbances without requiring an explicit wrench estimator.

## Onboard Hardware Deployment & Real-World Demos

The complete ReCo stack runs **100% onboard** a **Unitree Go2** quadruped equipped with a 6-DoF **ARX X5** manipulator and an **NVIDIA Jetson Orin NX** computer (ROS 2 Foxy inside Docker, averaging 75% CPU and 43% RAM utilization):

- **Motion-Capture Arena Verification:** Across 8 continuous 3D trajectories, ReCo achieves **0.0760 m** mean position RMSE and **9.93°** orientation RMSE — improving hardware position accuracy by **29.1%** over the unshaped locomotion policy.
- **Continuous Everyday Manipulation Tasks:** Using VR-teleoperated world-frame SE(3) reference trajectories with onboard leg-kinematics odometry, the robot walks continuously while performing **stacked-box pick-and-place**, **floor toolbox organization**, **sliding cabinet-door opening**, and **bookshelf placement**.

## My Contributions

As a Research Student at **NUS CoreLab** advised by Prof. Lin Zhao, I contributed across optimal control, learning benchmarks, and real-robot system integration:

- **OCS2 Whole-Body MPC Migration:** Ported the OCS2 MPC baseline onto the Unitree Go2 + ARX5 kinematic/dynamic stack, integrated world-frame end-effector pose tracking and base–arm coordination, and configured stage/terminal cost weights and joint/collision constraints.
- **Whole-Body RL Training & Baseline Reproduction:** Participated in PPO locomotion training, policy inference deployment, and RL–MPC interface integration; reproduced and adapted multiple whole-body RL baselines (**RoboDuet**, **UMI on Legs**, and **Visual Whole-Body Control**) onto the Go2–X5 hardware model for fair benchmark evaluation.
- **Containerized ROS 2 Deployment & Hardware Tuning:** Built the ROS 2 / Docker runtime on **Jetson Orin**, integrated Unitree Go2 and ARX5 low-level drivers, policy inference, and state estimation feedback, and set up **ZeroMQ + RViz** remote telemetry for real-robot debugging and closed-loop tuning.
