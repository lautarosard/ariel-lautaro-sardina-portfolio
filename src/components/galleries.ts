/** Which screenshots each case shows. `full` is what the dialog opens, when it is not the thumbnail. */
import type { ImageMetadata } from 'astro';
import historyDialog from '../assets/screenshots/records-history-dialog.png';
import history from '../assets/screenshots/records-history.png';
import list from '../assets/screenshots/records-list.png';
import phone from '../assets/screenshots/tickets-mobile.png';
import panel from '../assets/screenshots/tickets-panel.png';
import type { CaseId, ShotId } from '../data/types';

interface GalleryShot {
  id: ShotId;
  thumb: ImageMetadata;
  full: ImageMetadata;
}

const shot = (id: ShotId, full: ImageMetadata, thumb = full): GalleryShot => ({ id, thumb, full });

export const galleries: Record<CaseId, GalleryShot[]> = {
  abonos: [shot('panel', panel), shot('phone', phone)],
  expedientes: [shot('list', list), shot('history', history, historyDialog)],
};
