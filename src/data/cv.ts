/**
 * Printable CV (`/cv.html`).
 *
 * Mirrors Kefan Zhao's academic CV (`Jiangyin_Zhao Kefan_CV.pdf`), enriched with the arXiv
 * identifier for the CoreLab ICRA 2027 submission and the current NUS ARC research project.
 * Phone numbers are deliberately omitted from the public web page.
 */
export interface CvEntry {
  /** Bold heading, left. */
  title: string;
  /** Right of the heading (dates, or place for education/work). */
  right: string;
  /** Second line, left (degree, lab, role). */
  sub?: string;
  /** Second line, right (place, advisor, dates). */
  subRight?: string;
  /** Small note under the entry. */
  note?: string;
  bullets?: string[];
}

export const cv = {
  title: 'Kefan Zhao — CV',
  summary:
    'M.Sc. Robotics student at the National University of Singapore (B.Eng. in Automation, Zhejiang University) focusing on legged mobile manipulation, whole-body MPC and reinforcement learning, collision-free motion planning, and dexterous manipulation.',
  sections: [
    {
      heading: 'Education',
      entries: [
        {
          title: 'National University of Singapore (NUS)',
          right: 'Aug 2026–Aug 2027',
          sub: 'Master of Science in Robotics',
          subRight: 'Singapore',
        },
        {
          title: 'Zhejiang University (ZJU)',
          right: 'Sep 2022–Jun 2026',
          sub: 'Bachelor of Engineering in Automation (Control Science and Engineering), GPA: 86.43/100',
          subRight: 'Hangzhou, China',
          note: 'Honors: First Prize, 15th National College Student Mathematics Competition; Outstanding Student Award & Third-Class Scholarship, ZJU.',
        },
      ],
    },
    {
      heading: 'Publications & Preprints',
      entries: [
        {
          title: 'ReCo: Response-Consistent Locomotion with Policy-Aware MPC for Legged Manipulation',
          right: 'ICRA 2027 Submission',
          sub: 'Kuankuan Sima, Yichao Gao, Chenxi Gu, Kefan Zhao, and Lin Zhao',
          subRight: 'arXiv:2610.01612 · Oct 2026',
          bullets: [
            'Coupled response-consistent RL locomotion with an identified gait-periodic response model inside a 100 Hz OCS2 policy-aware MPC, reducing uneven-terrain position and orientation RMSE by 28.7% and 27.4% over the strongest baselines and demonstrating onboard continuous manipulation on a Unitree Go2 + ARX X5 platform.',
          ],
        },
      ],
    },
    {
      heading: 'Research & Project Experience',
      entries: [
        {
          title: 'Research Student · Control and Robotics Lab (CoreLab), NUS',
          right: 'Jul 2026–Present',
          sub: 'Legged Mobile Manipulation (Unitree Go2 + ARX5)',
          subRight: 'Advisor: Prof. Lin Zhao',
          bullets: [
            'MPC migration: Contributed to porting an OCS2 whole-body MPC baseline to Unitree Go2 and ARX5; integrated SE(3) end-effector tracking and base–arm coordination, and configured cost weights and constraints.',
            'RL training: Participated in whole-body RL training, inference deployment, and MPC/RL integration; reproduced several papers on whole-body RL training (including RoboDuet, UMI on Legs, and Visual Whole-Body Control).',
            'Robot deployment and tuning: Contributed to ROS 2/Docker deployment and real-robot tuning on NVIDIA Jetson Orin; integrated Go2/ARX5 drivers, policy inference, and state feedback, using ZeroMQ/RViz for remote debugging.',
          ],
        },
        {
          title: 'DRL-Based Collision-Free Motion Planning in Dynamic Environments',
          right: '2026–Present',
          sub: 'Advanced Robotics Centre (ARC), NUS',
          subRight: 'Advisor: Prof. Marcelo H. Ang Jr.',
          bullets: [
            'Researching learning-based reaching and whole-arm collision avoidance for a 7-DoF Franka Research 3 manipulator among moving obstacles, using a risk-aware selector to arbitrate between nominal reaching and learned avoidance policies.',
            'Investigating link-centric surface-proximity obstacle observations, exact arm–obstacle distance auditing, and paired closed-loop benchmark evaluation.',
          ],
        },
        {
          title: 'Embodied Intelligence Training Camp · Zhejiang University × Alibaba DAMO Academy',
          right: 'Jul 2025',
          sub: 'Vision–Language–Action Manipulation on SO-100',
          subRight: 'Hangzhou, China',
          bullets: [
            'Collected leader–follower teleoperation demonstrations for tabletop grasping tasks using SO-100 and LeRobot.',
            'Participated in NVIDIA Isaac GR00T post-training, action-chunk adaptation, and real-robot policy evaluation on the SO-100 robotic arm.',
          ],
        },
      ],
    },
    {
      heading: 'Internship Experience',
      entries: [
        {
          title: 'Hangzhou Huxi Yunbaisheng Technology Co., Ltd.',
          right: 'Nov 2025–Jan 2026',
          sub: 'Dexterous Hand Intern',
          subRight: 'Hangzhou, China',
          bullets: [
            'Reproduced the ICRA 2024 RGMC winning kinematic trajectory optimization approach for in-grasp manipulation, porting it from the 16-DoF LEAP Hand to the 5-finger 20-DoF LinkerHand L20.',
            'Re-derived analytical space Jacobians and reformulated SLSQP constraints for joint limits, inter-finger collision avoidance, and no-slip fingertip rolling.',
            'Built a MuJoCo physics simulation environment to validate coordinated multi-finger in-hand trajectories.',
          ],
        },
      ],
    },
    {
      heading: 'Honors & Awards',
      entries: [
        {
          title: 'First Prize, 15th National College Student Mathematics Competition',
          right: 'National',
        },
        {
          title: 'Third Prize, Zhejiang Provincial Higher Mathematics Competition',
          right: '2023',
        },
        {
          title: 'Outstanding Student Award & Third-Class Scholarship, Zhejiang University',
          right: '2022–2026',
        },
      ],
    },
  ] as { heading: string; entries: CvEntry[] }[],
  skills: [
    { label: 'Programming Languages', text: 'C++, Python, PyTorch, MATLAB' },
    {
      label: 'Robotics & Control',
      text: 'ROS 2, OCS2, Whole-Body MPC, Reinforcement Learning (PPO, SAC), Trajectory Optimization (SLSQP), Kinematics & Space Jacobians',
    },
    {
      label: 'Simulation & Deployment',
      text: 'MuJoCo, Isaac Sim, Isaac Gym, Docker, Jetson Orin, ZeroMQ, RViz',
    },
    { label: 'Automation', text: 'Siemens PLC S7-1200, PID Control, TIA Portal' },
  ],
};
