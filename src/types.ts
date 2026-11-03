export type BeamMarkStatus = 'черновик' | 'опубликован' | 'удален';

export interface BeamMark {
  beam_mark_id: number;
  beam_mark_name: string;
  beam_mark_description: string;
  beam_mark_status: BeamMarkStatus;
  beam_mark_image_url: string | null;
  beam_mark_video_url: string | null;
  beam_mark_price: number | null; // ₽/м³
  beam_mark_strength: number | null; // МПа
  likes_count: number;
}
