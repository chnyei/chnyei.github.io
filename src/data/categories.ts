/**
 * Project categories, in the order their filter chips appear on the home page.
 * To add a category: add a key here, then use it in a project's `categories` list.
 * Categories with no projects are hidden automatically.
 */
export const categories = {
  'legged-manipulation': { label: 'Legged & Whole-Body Control', short: 'Legged Control' },
  'dexterous-hands': { label: 'Dexterous Manipulation', short: 'Dexterous Hands' },
  'motion-planning': { label: 'Manipulation & Motion Planning', short: 'Motion Planning' },
  'robot-learning': { label: 'Robot Learning & VLA', short: 'Robot Learning' },
  control: { label: 'Control & Optimization', short: 'Control' },
} as const;

export type CategoryKey = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as [CategoryKey, ...CategoryKey[]];

/** Project status shown as a badge; keeps ongoing and submitted research distinct from finished work. */
export const statuses = {
  submitted: 'ICRA 2027 submission',
  ongoing: 'Ongoing research',
  completed: 'Completed',
  prototype: 'Simulation prototype',
  'in-progress': 'In progress',
} as const;

export type StatusKey = keyof typeof statuses;
export const statusKeys = Object.keys(statuses) as [StatusKey, ...StatusKey[]];
