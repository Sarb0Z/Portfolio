import { cx } from 'classix'
import { cache } from 'react'
import { extendTailwindMerge } from 'tailwind-merge'

type ClassValue = string | boolean | null | undefined | Record<string, boolean>

/* The font sizes of tailwind.config.js. Unlisted, they would be taken for text colours. */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: { 'font-size': [{ text: ['display', 'statement', 'heading', 'body', 'small'] }] },
  },
})

/* Joins class names, and lets a later one win over an earlier one that sets the same thing. */
export function cn(...args: ClassValue[]): string {
  return twMerge(cx(...(args as Parameters<typeof cx>)))
}

/**
 * Sorts an array of objects based on the specified property in ascending order.
 * The function compares the property values in a case-insensitive manner.
 *
 * @param arr - The array to be sorted.
 * @param prop - The property name used for sorting the objects.
 * @returns - The sorted array in ascending order based on the specified property.
 */
export const sortByProperty = cache(
  <T>(arr: T[] | null | undefined, prop: keyof T): T[] | null | undefined => {
    return arr?.sort((a, b) => {
      const itemA = String(a[prop]).toUpperCase()
      const itemB = String(b[prop]).toUpperCase()

      if (itemA < itemB) {
        return -1
      } else if (itemA > itemB) {
        return 1
      }

      return 0
    })
  }
)
