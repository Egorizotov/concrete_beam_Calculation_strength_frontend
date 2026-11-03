import type { BeamMark } from '../types';

export const BEAM_MARKS: BeamMark[] = [
  {
    beam_mark_id: 1,
    beam_mark_name: 'М-100',
    beam_mark_description:
      'Лёгкий бетон для подготовительных работ, стяжек и неответственных конструкций. Хорошо подходит для подбетонки под фундаменты и дорожек.',
    beam_mark_status: 'опубликован',
    beam_mark_image_url: 'm100.jpg',
    beam_mark_video_url: 'm100.mp4',
    beam_mark_price: 4200,
    beam_mark_strength: 15,
    likes_count: 3,
  },
  {
    beam_mark_id: 2,
    beam_mark_name: 'М-150',
    beam_mark_description:
      'Универсальная марка для малоэтажного строительства: фундаментные ленты, площадки, лёгкие перекрытия.',
    beam_mark_status: 'опубликован',
    beam_mark_image_url: 'm150.jpg',
    beam_mark_video_url: 'm150.mp4',
    beam_mark_price: 4700,
    beam_mark_strength: 20,
    likes_count: 12,
  },
  {
    beam_mark_id: 3,
    beam_mark_name: 'М-200',
    beam_mark_description:
      'Самая популярная марка для монолитных фундаментов, колонн и плит перекрытия жилых зданий.',
    beam_mark_status: 'опубликован',
    beam_mark_image_url: null,
    beam_mark_video_url: null,
    beam_mark_price: 5200,
    beam_mark_strength: 25,
    likes_count: 27,
  },
  {
    beam_mark_id: 4,
    beam_mark_name: 'М-300',
    beam_mark_description:
      'Повышенная прочность и морозостойкость. Применяется для балок, ригелей, мостовых конструкций и дорожных плит.',
    beam_mark_status: 'опубликован',
    beam_mark_image_url: 'm300.jpg',
    beam_mark_video_url: 'm300.mp4',
    beam_mark_price: 5900,
    beam_mark_strength: 30,
    likes_count: 8,
  },
  {
    beam_mark_id: 5,
    beam_mark_name: 'М-350',
    beam_mark_description:
      'Высокопрочный бетон для ответственных несущих элементов, предварительно напряжённых конструкций и каркасов.',
    beam_mark_status: 'опубликован',
    beam_mark_image_url: null,
    beam_mark_video_url: null,
    beam_mark_price: 6500,
    beam_mark_strength: 35,
    likes_count: 15,
  },
  {
    beam_mark_id: 6,
    beam_mark_name: 'М-400',
    beam_mark_description:
      'Бетон для высотных зданий, промышленных сооружений и гидротехники. Отличается низкой водопроницаемостью.',
    beam_mark_status: 'опубликован',
    beam_mark_image_url: 'm400.jpg',
    beam_mark_video_url: 'm400.mp4',
    beam_mark_price: 7400,
    beam_mark_strength: 40,
    likes_count: 5,
  },
  {
    beam_mark_id: 7,
    beam_mark_name: 'М-500',
    beam_mark_description:
      'Специальный бетон для уникальных объектов: опоры мостов, тоннельная обделка, массивные колонны.',
    beam_mark_status: 'опубликован',
    beam_mark_image_url: 'm500.jpg',
    beam_mark_video_url: 'm500.mp4',
    beam_mark_price: 8600,
    beam_mark_strength: 45,
    likes_count: 2,
  },
  {
    // Черновик: гостю показываться не должен
    beam_mark_id: 8,
    beam_mark_name: 'М-450',
    beam_mark_description: '',
    beam_mark_status: 'черновик',
    beam_mark_image_url: null,
    beam_mark_video_url: null,
    beam_mark_price: null,
    beam_mark_strength: null,
    likes_count: 0,
  },
];

// Гостю доступны только опубликованные марки, отсортированные по прочности
export const getPublishedMarks = (): BeamMark[] =>
  BEAM_MARKS.filter((m) => m.beam_mark_status === 'опубликован').sort(
    (a, b) => (a.beam_mark_strength ?? 0) - (b.beam_mark_strength ?? 0),
  );
