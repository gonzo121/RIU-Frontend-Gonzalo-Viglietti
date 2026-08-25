import { Franchise } from '../models/hero.model';

export const FRANCHISES = {
  DC_COMICS: {
    id: 1,
    name: 'DC Comics',
    icon: 'assets/franchise/dc.webp',
  },
  MARVEL_COMICS: {
    id: 2,
    name: 'Marvel Comics',
    icon: 'assets/franchise/marvel.webp',
  }
} as const satisfies Record<string, Franchise>;
