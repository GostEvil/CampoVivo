// Vetores locais em grelha 24 × 24, sem URLs temporários em runtime.
export const icons = {
  back: 'M19 12H5m6-6-6 6 6 6',
  close: 'm6 6 12 12M6 18 18 6',
  chevron: 'm9 6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
  check: 'm5 12 4 4L19 6',
  search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  filter: 'M4 7h16M4 17h16M9 4v6m6 4v6',
  tasks: 'M9 4H6a1 1 0 0 0-1 1v15h14V5a1 1 0 0 0-1-1h-3M9 2h6v5H9zM9 12h6m-6 4h6',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-3a8 8 0 0 1 16 0v3',
  team: 'M14 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0M3 20v-2a7 7 0 0 1 14 0v2M18 4a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 4v2',
  userPlus: 'M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M2 21v-3a7 7 0 0 1 14 0v3m3-12v8m-4-4h8',
  sprout: 'M12 22V11M12 16C4 16 2 12 2 6c7 0 10 3 10 10ZM12 12C12 5 16 2 22 2c0 7-3 10-10 10Z',
  map: 'm3 5 6-3 6 3 6-3v17l-6 3-6-3-6 3V5Zm6-3v17m6-14v17',
  send: 'm22 2-7 20-4-9L2 9 22 2ZM11 13 22 2',
  plus: 'M12 5v14M5 12h14',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  eyeOff: 'm3 3 18 18M10 5l2-.1c6 0 10 7 10 7a21 21 0 0 1-4 4M6 6a21 21 0 0 0-4 6s4 7 10 7c2 0 3-.4 4-1M10 10a3 3 0 0 0 4 4',
  logout: 'M10 3H4v18h6m5-14 5 5-5 5m-7-5h12',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
} as const;
export type IconName = keyof typeof icons;
