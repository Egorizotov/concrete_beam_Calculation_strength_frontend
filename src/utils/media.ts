import defaultImage from '../assets/placeholder.png';
import defaultVideo from '../assets/mplaceholder.mp4';
import type { BeamMark } from '../types';

export const getImage = (mark: BeamMark): string =>
  mark.beam_mark_image_url || defaultImage;

export const getVideo = (mark: BeamMark): string =>
  mark.beam_mark_video_url || defaultVideo;
