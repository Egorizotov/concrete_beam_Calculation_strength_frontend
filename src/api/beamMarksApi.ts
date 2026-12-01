import api from './axios';
import type { BeamMark } from '../types';

export interface MarkForm {
  name: string;
  description: string;
  price: number;
  strength: number;
  image: File | null;
  video: File | null;
  draftId?: number;
}

export const beamMarksApi = {
  async list(min: number, max: number, signedIn: boolean) {
    // Только feed возвращает индивидуальный is_liked. Каталог гостя фильтрует SQL.
    const response = signedIn
      ? await api.get<BeamMark[]>('/beam-marks/feed')
      : await api.get<BeamMark[]>('/beam-marks', { params: { strength_min: min, strength_max: max } });
    return response.data;
  },
  async draft() {
    return (await api.get<BeamMark | null>('/beam-marks/draft')).data;
  },
  async create(form: MarkForm) {
    let id = form.draftId;
    if (id == null) {
      const body = new FormData();
      body.set('beam_mark_name', form.name);
      if (form.image) body.set('image', form.image);
      if (form.video) body.set('video', form.video);
      const result = await api.post<BeamMark>('/beam-marks', body);
      id = result.data.beam_mark_id;
    }
    return (await api.put<BeamMark>(`/beam-marks/${id}/publish`, {
      beam_mark_description: form.description,
      beam_mark_price: form.price,
      beam_mark_strength: form.strength,
    })).data;
  },
  async remove(id: number) {
    await api.delete(`/beam-marks/${id}`);
    return id;
  },
  async like(id: number, liked: boolean) {
    const { data } = await api.post<{ likes_count: number; is_liked: boolean }>(
      `/beam-marks/${id}/like`, { value: liked ? 0 : 1 }
    );
    return { id, likes_count: data.likes_count, is_liked: data.is_liked };
  },
};
