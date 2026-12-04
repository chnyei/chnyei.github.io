---
title: Vision–Language–Action Fine-Tuning with GR00T & LeRobot on SO-100
shortTitle: GR00T & LeRobot on SO-100
blurb: Collected leader–follower LeRobot demonstrations and post-trained NVIDIA Isaac GR00T VLA policies on an SO-100 arm.
headlineLabel: post-trained foundation VLA policy on a 6-DoF SO-100 robotic arm
kind: project
categories: [robot-learning, motion-planning]
order: 20
status: completed
period: Jul 2025
context: Zhejiang University × Alibaba DAMO Academy · Embodied Intelligence Camp
team: Camp Participant · teleoperation data, GR00T fine-tuning & evaluation
summary: >-
  Built an end-to-end imitation-learning and Vision–Language–Action (VLA) adaptation workflow on a
  6-DoF SO-100 robotic arm during the Zhejiang University × Alibaba DAMO Academy Embodied
  Intelligence Training Camp. Collected synchronized multi-view teleoperation demonstrations via
  LeRobot, post-trained NVIDIA Isaac GR00T for the SO-100 embodiment, and evaluated real-robot
  closed-loop tabletop grasping.
results:
  - { value: 'GR00T VLA', label: 'adapted vision–language–action policy to the 6-DoF SO-100 embodiment' }
  - {
      value: 'LeRobot',
      label: 'leader–follower teleoperation dataset of synchronized RGB & proprioceptive episodes',
    }
  - { value: 'On-Robot', label: 'closed-loop grasping rollout evaluation across object pose variations' }
stack:
  - { label: Python, icon: python }
  - { label: PyTorch, icon: pytorch }
  - { label: Linux, icon: linux }
tags: [Embodied AI, Vision-Language-Action, NVIDIA Isaac GR00T, LeRobot, Teleoperation, SO-100]
media:
  badge: Embodied AI · VLA
  items:
    - src: /assets/diagrams/so100-groot-pipeline.svg
      alt: >-
        End-to-end workflow diagram showing (1) Leader-Follower SO-100 teleoperation data collection
        with LeRobot, (2) NVIDIA Isaac GR00T VLA post-training with vision-language conditioning and
        flow-matching action-chunk prediction, and (3) On-robot closed-loop grasping evaluation
      caption: End-to-end pipeline — LeRobot teleoperation demonstrations → GR00T post-training → SO-100 deployment
      fit: diagram
    - src: /assets/diagrams/so100-workspace.svg
      alt: >-
        Two-panel schematic showing (A) top-down tabletop grasping workspace with RGB camera field of
        view, randomized object zone and place bin for the 6-DoF SO-100 arm, and (B) receding-horizon
        action-chunk rollout smoothing approach, pre-grasp, gripper closure and lift phases
      caption: Tabletop workspace geometry and receding-horizon action-chunk execution on SO-100
      fit: diagram
---

## Overview

Foundation **Vision–Language–Action (VLA)** models promise generalist manipulation skills, yet transferring a pretrained humanoid/manipulator foundation model onto a compact, low-cost 6-DoF serial-bus arm requires clean embodiment-aligned demonstrations, calibrated state/action normalization, and smooth closed-loop inference.

At the **Zhejiang University × Alibaba DAMO Academy Embodied Intelligence Training Camp** (July 2025), we implemented the complete data-to-deployment loop on the open-source **SO-100** robotic arm using Hugging Face **LeRobot** and **NVIDIA Isaac GR00T**.

## System Workflow

- **Leader–Follower Teleoperation & LeRobot Dataset Curation.**
  - Configured calibrated leader–follower joint mapping on dual 6-DoF SO-100 arms equipped with Feetech serial-bus servos and workspace RGB cameras.
  - Collected tabletop grasping and placement demonstrations across varied initial object positions, filtering episodes for consistent pre-grasp alignment and pause-free gripper closure before packaging into standardized **LeRobot** Parquet + MP4 datasets.
- **NVIDIA Isaac GR00T Post-Training.**
  - Adapted GR00T's embodiment-specific state encoder and flow-matching action head to the SO-100's 6-DoF arm + 1-DoF gripper action space, aligning per-joint normalization statistics with servo operating bounds.
  - Trained multi-step **action chunks** conditioned on visual workspace observations, current joint proprioception, and task prompts.
- **Closed-Loop Real-Robot Policy Evaluation.**
  - Deployed the fine-tuned policy on the physical SO-100 follower arm with receding-horizon action-chunk execution and evaluated grasp completion, spatial generalization under object pose shifts, and failure modes such as premature gripper closure near object edges.

## Key Takeaways

- Demonstration consistency — particularly smooth approach velocity and clean, decisive gripper closure — had an outsized impact on downstream VLA grasp success compared with raw episode count alone.
- Action-chunk prediction significantly reduced high-frequency servo jitter on low-cost serial-bus actuators during fine pre-grasp alignment.
