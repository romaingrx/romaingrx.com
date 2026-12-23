/** Blog categories and the label each one shows. */
export const categories = {
  ml: 'ML',
  personal: 'Personal',
} as const;

export type Category = keyof typeof categories;

export const categoryIds = Object.keys(categories) as [Category, ...Category[]];
