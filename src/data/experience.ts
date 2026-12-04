/** "Experience" timeline, newest first. */
import { arcLogo, corelabLogo, damoLogo, huxiLogo } from './logos';
import type { TimelineEntry } from './types';

export const experience: TimelineEntry[] = [
  {
    when: 'Jul 2026–Present',
    label: 'CURRENT RESEARCH · ICRA 2027 SUBMISSION',
    title: 'Control and Robotics Lab (CoreLab), NUS',
    logo: corelabLogo,
    url: 'https://arxiv.org/abs/2610.01612',
    text: 'Research Student advised by Prof. Lin Zhao: OCS2 whole-body MPC migration, PPO RL training & baseline reproduction, and onboard Jetson Orin ROS 2/Docker deployment for Unitree Go2 + ARX X5 legged manipulation (ReCo).',
    featured: true,
  },
  {
    when: '2026–Present',
    label: 'CURRENT RESEARCH',
    title: 'Advanced Robotics Centre (ARC), NUS',
    logo: arcLogo,
    url: 'https://arc.nus.edu.sg/',
    text: 'Learning-based whole-arm collision-free motion planning for a 7-DoF Franka Research 3 manipulator among moving obstacles, advised by Prof. Marcelo H. Ang Jr.',
  },
  {
    when: 'Nov 2025–Jan 2026',
    label: 'INDUSTRY · DEXTEROUS HAND INTERN',
    title: 'Hangzhou Huxi Yunbaisheng Technology Co., Ltd.',
    logo: huxiLogo,
    text: 'Ported the ICRA 2024 RGMC winning kinematic trajectory optimization method from 16-DoF LEAP Hand to 20-DoF LinkerHand L20; re-derived space Jacobians, reformulated SLSQP rolling/collision constraints, and validated multi-finger trajectories in MuJoCo.',
  },
  {
    when: 'Jul 2025',
    label: 'EMBODIED INTELLIGENCE TRAINING CAMP',
    title: 'Zhejiang University × Alibaba DAMO Academy',
    logo: damoLogo,
    text: 'Collected leader–follower teleoperation demonstrations with SO-100 and LeRobot, and fine-tuned and evaluated NVIDIA Isaac GR00T VLA policies on real-robot tabletop grasping.',
  },
];
