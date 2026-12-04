---
title: Kinematic Trajectory Optimization for In-Grasp Manipulation on LinkerHand L20
shortTitle: LinkerHand L20 In-Grasp Manipulation
blurb: Ported ICRA 2024 RGMC kinematic trajectory optimization to a 5-finger 20-DoF LinkerHand L20 with MuJoCo validation.
headlineLabel: ported from 4-finger LEAP Hand to 5-finger LinkerHand L20
kind: project
categories: [dexterous-hands, motion-planning, control]
order: 10
status: completed
period: Nov 2025–Jan 2026
context: Hangzhou Huxi Yunbaisheng Technology · Dexterous Hand R&D
team: Dexterous Hand Intern
summary: >-
  Reproduced the ICRA 2024 Robotic Grasping and Manipulation Competition (RGMC) winning kinematic
  trajectory optimization framework for in-grasp object reorientation and migrated it from the
  4-finger 16-DoF LEAP Hand to the 5-finger 20-DoF LinkerHand L20. Re-derived analytical space
  Jacobians, reformulated SLSQP constraints for joint bounds, inter-finger collision avoidance and
  fingertip rolling, and validated coordinated multi-finger trajectories in MuJoCo.
results:
  - {
      value: '16 → 20 DoF',
      label: 'ported kinematic in-grasp planner from 4-finger LEAP Hand to 5-finger LinkerHand L20',
    }
  - {
      value: 'SLSQP + PoE',
      label: 'analytical space Jacobians with rolling-contact & capsule collision constraints',
    }
  - {
      value: 'MuJoCo',
      label: 'closed-loop multi-finger simulation environment validating coordinated trajectories',
    }
stack:
  - { label: Python, icon: python }
  - { label: C++, icon: cplusplus }
  - { label: NumPy, icon: numpy }
  - { label: MuJoCo, glyph: MJ }
tags:
  [
    Dexterous Manipulation,
    In-Grasp Reorientation,
    Trajectory Optimization,
    Space Jacobians,
    SLSQP,
    LinkerHand L20,
  ]
media:
  badge: Dexterous Manipulation
  items:
    - src: /assets/diagrams/l20-in-grasp.svg
      alt: >-
        Three-stage pipeline diagram for LinkerHand L20 in-grasp manipulation: (1) Kinematic modeling
        migrating 16-DoF LEAP Hand to 20-DoF LinkerHand L20 with Product-of-Exponentials space Jacobians,
        (2) Constrained SLSQP trajectory optimizer enforcing fingertip rolling, inter-finger capsule
        clearance and joint bounds, and (3) Closed-loop MuJoCo physics validation
      caption: System pipeline — 20-DoF kinematic retargeting, constrained SLSQP optimization & MuJoCo validation
      fit: diagram
    - src: /assets/diagrams/l20-hand-kinematics.svg
      alt: >-
        Geometric formulation diagram showing (A) the five-finger 20-DoF LinkerHand L20 kinematic chains
        with capsule collision margins in palm frame S, and (B) hemispherical fingertip pure-rolling
        contact velocity coupling with the manipulated object body
      caption: Geometric formulation — space screw frames, capsule clearance & no-slip fingertip rolling kinematics
      fit: diagram
---

## Problem & Context

In-grasp dexterous manipulation — rotating or repositioning a held object smoothly within the hand without dropping it — demands tight kinematic coordination across multiple fingers simultaneously. Model-free RL policies often require morphology-specific reward engineering, whereas **kinematic trajectory optimization** (as demonstrated by the ICRA 2024 RGMC winning approach on the 4-finger 16-DoF LEAP Hand) computes smooth, physically interpretable joint trajectories directly from hand–object geometry.

During my internship as a **Dexterous Hand Intern** at Hangzhou Huxi Yunbaisheng Technology, I reproduced this trajectory optimization pipeline from first principles and ported it to the anthropomorphic **5-finger, 20-DoF LinkerHand L20**, whose denser finger spacing and thumb opposition geometry require exact kinematic re-derivation and stricter self-collision handling.

## Technical Approach

- **16-DoF → 20-DoF Kinematic Migration & Space Jacobians.**
  - Reconstructed the full forward-kinematics chains for all five 4-DoF fingers of the LinkerHand L20 relative to the palm base frame `{S}` using the Product-of-Exponentials (PoE) screw formulation: `T_sb(q) = exp([S_1] q_1) exp([S_2] q_2) … exp([S_n] q_n) M`.
  - Re-derived analytical **space Jacobians** `J_s(q)` for every fingertip contact frame and intermediate phalanx link so the nonlinear solver receives exact first-order gradients rather than finite-difference approximations.
- **Constrained SLSQP Trajectory Optimization.**
  - Formulated sequential waypoint optimization over the 20-DoF hand configuration `q_k` in ℝ²⁰ and object pose `X_obj,k` in SE(3) using Sequential Least Squares Programming (**SLSQP**), minimizing object pose tracking error and joint-step smoothness subject to three coupled constraint families:
    1. **Fingertip Rolling Kinematics:** Enforces zero tangential slip at active hemispherical contact points while accounting for contact-point arc migration under relative angular velocity between the fingertip and object surface.
    2. **Inter-Finger Collision Avoidance:** Approximates adjacent phalanges with swept capsules and enforces pairwise minimum clearance `d_capsule(link_a, link_b) ≥ d_margin` across all five fingers.
    3. **Actuator & Step Feasibility:** Constrains joint angles within hardware mechanical stops `q_min ≤ q_k ≤ q_max` and bounds per-step joint increments `|Δq_k| ≤ Δq_max`.
- **MuJoCo Multi-Finger Simulation Testbed.**
  - Built a dedicated **MuJoCo** physics validation environment for the LinkerHand L20 with contact friction cones, actuator impedance gains, and object pose logging to verify that kinematically optimized trajectories remain stable under full multi-body contact dynamics.

## Outcomes

- Successfully transferred multi-finger in-grasp reorientation trajectories from the 4-finger LEAP Hand baseline to the 5-finger 20-DoF LinkerHand L20 morphology.
- Eliminated inter-finger self-collisions during tight five-finger object rotations through analytical capsule-distance constraints inside SLSQP.
- Delivered a modular MuJoCo verification environment enabling rapid kinematic and contact-parameter iteration prior to hardware deployment.
