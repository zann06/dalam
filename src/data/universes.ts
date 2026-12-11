export const categoryIds = ['human', 'technology', 'engineering', 'nature'] as const
export type CategoryId = typeof categoryIds[number]

export const universes = {
  human: {
    name: 'Human',
    description: 'The systems that keep us alive.',
    detail: 'Trace the structures that move, protect, and sustain the body.',
  },
  technology: {
    name: 'Technology',
    description: 'The hardware behind the everyday.',
    detail: 'Open the assemblies that power the devices we carry and use.',
  },
  engineering: {
    name: 'Engineering',
    description: 'The mechanics that make things move.',
    detail: 'Follow the path from stored energy to precise motion.',
  },
  nature: {
    name: 'Nature',
    description: 'Structures built by the living world.',
    detail: 'Discover how living forms take shape and carry out their functions.',
  },
} satisfies Record<CategoryId, { name: string; description: string; detail: string }>

export function isCategory(value: string): value is CategoryId {
  return categoryIds.some((id) => id === value)
}
