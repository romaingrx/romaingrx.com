import { cva, type VariantProps } from 'class-variance-authority';

/** Callouts read as text with a coloured rule: the colour marks the kind, never the words. */
const info = 'border-blue-600 dark:border-blue-400';

export const alertVariants = cva(
  'relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 border-l-2 py-1 pl-4 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5',
  {
    variants: {
      variant: {
        default: '',
        destructive: 'border-destructive dark:border-red-400',
        note: info,
        tip: 'border-green-700 dark:border-green-400',
        important: 'border-purple-600 dark:border-purple-400',
        warning: 'border-yellow-700 dark:border-yellow-400',
        question: info,
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type AlertVariants = VariantProps<typeof alertVariants>;
export type AlertVariant = NonNullable<AlertVariants['variant']>;
