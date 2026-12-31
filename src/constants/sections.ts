export interface Section {
  id: string
  label: string
  inMenu?: boolean
}

/** Sections of the home page, in scroll order. `inMenu` ones also appear in the navbar and footer. */
export const sections: Section[] = [
  { id: 'hero', label: 'Top' },
  { id: 'platform', label: 'Platform', inMenu: true },
  { id: 'engineering', label: 'Engineering', inMenu: true },
  { id: 'migration', label: 'Migration', inMenu: true },
  { id: 'work', label: 'More work' },
  { id: 'addie', label: 'Addie', inMenu: true },
  { id: 'contact', label: 'Contact', inMenu: true },
]

export const menuSections = sections.filter(section => section.inMenu)
