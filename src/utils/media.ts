import defaultImage from '../assets/placeholder.png';
import defaultVideo from '../assets/mplaceholder.mp4';
import type { BeamMark } from '../types';

function mediaPath(value: string | null, fallback: string) {
  if (!value) return fallback;
  if (/^https?:\/\//i.test(value)) {
    const url = new URL(value);
    const minio = new URL(import.meta.env.VITE_MINIO_TARGET || 'http://127.0.0.1:9000');
    if (url.host === minio.host || (['localhost', '127.0.0.1'].includes(url.hostname) && url.port === minio.port)) {
      return '/s3' + url.pathname + url.search;
    }
    return value;
  }
  if (value.startsWith('/')) return value;
  if (value.includes('/')) return '/s3/' + value;
  return import.meta.env.BASE_URL + value;
}
export const getImage = (mark: BeamMark) => mediaPath(mark.beam_mark_image_url, defaultImage);
export const getVideo = (mark: BeamMark) => mediaPath(mark.beam_mark_video_url, defaultVideo);
