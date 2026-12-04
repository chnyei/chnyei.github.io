/** "Education & Skills" section: degrees, skill groups and awards. */
import { arcLogo, damoLogoSmall, logoFiles } from './logos';
import type { Award, EducationEntry, SkillGroup } from './types';

export const education: EducationEntry[] = [
  {
    period: 'Aug 2026–Aug 2027',
    school: 'National University of Singapore',
    degree: 'M.Sc. in Robotics',
    brand: { src: logoFiles.nusFullColor, alt: 'National University of Singapore logo', shape: 'wide' },
    details: ['Department of Mechanical Engineering · Singapore'],
    research: { label: 'CoreLab & Advanced Robotics Centre (ARC)', logo: arcLogo },
    advisor: 'Prof. Lin Zhao · Prof. Marcelo H. Ang Jr.',
  },
  {
    period: 'Sep 2022–Jun 2026',
    school: 'Zhejiang University',
    degree: 'B.Eng. in Automation (Control Science and Engineering)',
    brand: { src: logoFiles.zjuEmblem, alt: 'Zhejiang University emblem', shape: 'square' },
    details: ['GPA 86.43 / 100 · Hangzhou, China', 'Outstanding Student Award & Third-Class Scholarship'],
    research: { label: 'ZJU × Alibaba DAMO Embodied Intelligence Camp', logo: damoLogoSmall },
  },
];

/** Mirrors the CV's skill groups, structured by technical domain. */
export const skills: SkillGroup[] = [
  {
    title: 'Robotics & Control',
    icon: 'robotics',
    items: [
      { label: 'ROS 2', icon: 'ros' },
      { label: 'OCS2', glyph: 'OCS2' },
      { label: 'Whole-Body MPC' },
      { label: 'Trajectory Optimization (SLSQP)' },
      { label: 'Space Jacobians & Kinematics' },
      { label: 'PID Control' },
    ],
  },
  {
    title: 'Robot Learning & VLA',
    icon: 'pytorch',
    items: [
      { label: 'PyTorch', icon: 'pytorch' },
      { label: 'Reinforcement Learning (PPO, SAC)' },
      { label: 'RL–MPC Integration' },
      { label: 'NVIDIA Isaac GR00T' },
      { label: 'LeRobot' },
      { label: 'Teleoperation & Imitation' },
    ],
  },
  {
    title: 'Simulation',
    icon: 'cube',
    items: [
      { label: 'MuJoCo', glyph: 'MJ' },
      { label: 'Isaac Sim', glyph: 'IS' },
      { label: 'Isaac Gym', glyph: 'IG' },
      { label: 'RViz', glyph: 'RVZ' },
    ],
  },
  {
    title: 'Programming & Deployment',
    icon: 'code',
    items: [
      { label: 'C++', icon: 'cplusplus' },
      { label: 'Python', icon: 'python' },
      { label: 'MATLAB', glyph: 'MAT' },
      { label: 'Docker', icon: 'docker' },
      { label: 'Linux', icon: 'linux' },
      { label: 'Jetson Orin', glyph: 'ORIN' },
      { label: 'ZeroMQ', glyph: 'ZMQ' },
      { label: 'Git', icon: 'git' },
    ],
  },
  {
    title: 'Hardware & Automation',
    icon: 'arduino',
    items: [
      { label: 'Unitree Go2 + ARX5' },
      { label: 'Franka Research 3' },
      { label: 'LinkerHand L20' },
      { label: 'SO-100 Arm' },
      { label: 'Siemens PLC S7-1200' },
      { label: 'TIA Portal' },
    ],
  },
];

export const awards: Award[] = [
  {
    title: 'First Prize · 15th National College Student Mathematics Competition',
    text: 'Chinese Mathematical Society (CMC) · National First Prize',
    icon: { src: logoFiles.awardMath, alt: 'Mathematics competition emblem', padding: '4px' },
  },
  {
    title: 'Third Prize · Zhejiang Provincial Higher Mathematics Competition',
    text: 'Zhejiang Provincial Mathematical Society · 2023',
    icon: { src: logoFiles.awardMath, alt: 'Mathematics competition emblem', padding: '4px' },
  },
  {
    title: 'Outstanding Student Award & Third-Class Scholarship',
    text: 'Zhejiang University · Academic excellence & leadership recognition',
    icon: { src: logoFiles.zjuEmblem, alt: 'Zhejiang University emblem', padding: '5px' },
  },
];
