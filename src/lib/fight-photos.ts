/** Photos de combat (compte Instagram Wildcat) : ordre d'affichage + alt localisé. */
import type { ImageMetadata } from 'astro';
import { m } from '../paraglide/messages.js';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/fights/*.webp', { eager: true });

// alt en fonction : la locale Paraglide n'est posée qu'au rendu de la page.
const PHOTOS = [
  { file: 'edgar-rajadamnern', alt: () => m.fights_alt_edgar_rajadamnern() },
  { file: 'jade-win', alt: () => m.fights_alt_jade_win() },
  { file: 'ethan-garland', alt: () => m.fights_alt_ethan_garland() },
  { file: 'thaphae-ritual', alt: () => m.fights_alt_thaphae_ritual() },
  { file: 'edgar-belt', alt: () => m.fights_alt_edgar_belt() },
  { file: 'ethan-corner', alt: () => m.fights_alt_ethan_corner() },
  { file: 'jade-team', alt: () => m.fights_alt_jade_team() },
  { file: 'abel-punch', alt: () => m.fights_alt_abel_punch() },
  { file: 'team-thaphae', alt: () => m.fights_alt_team_thaphae() },
  { file: 'edgar-jakarta', alt: () => m.fights_alt_edgar_jakarta() },
  { file: 'soraya-hands', alt: () => m.fights_alt_soraya_hands() },
  { file: 'arun-kalare', alt: () => m.fights_alt_arun_kalare() },
  { file: 'jade-corner', alt: () => m.fights_alt_jade_corner() },
];

export const getFightPhotos = (count = PHOTOS.length) =>
  PHOTOS.slice(0, count).map((photo) => ({
    src: files[`../assets/fights/${photo.file}.webp`].default,
    alt: photo.alt(),
  }));
