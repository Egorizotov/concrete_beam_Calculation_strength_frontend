import { useEffect, useState, type FormEvent } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import Logo from '../components/Logo';
import { beamMarksApi } from '../api/beamMarksApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { createBeamMark } from '../store/slices/beamMarksSlice';
import type { BeamMark } from '../types';

export default function AddPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const saving = useAppSelector((s) => s.beamMarks.loading);
  const [draft, setDraft] = useState<BeamMark | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    beamMarksApi.draft().then((value) => {
      if (active) { setDraft(value); setReady(true); }
    }).catch(() => { if (active) setError('Не удалось загрузить черновик. Проверьте соединение и войдите снова.'); });
    return () => { active = false; };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const file = (field: string) => {
      const entry = values.get(field);
      return entry instanceof File && entry.size ? entry : null;
    };
    setError('');
    try {
      await dispatch(createBeamMark({
        name: draft?.beam_mark_name || String(values.get('name')).trim(),
        description: String(values.get('description')).trim(),
        price: Number(values.get('price')), strength: Number(values.get('strength')),
        image: file('image'), video: file('video'), draftId: draft?.beam_mark_id,
      })).unwrap();
      navigate('/tiles');
    } catch {
      setReady(false);
      try { setDraft(await beamMarksApi.draft()); setReady(true); } catch { /* Повторный вход восстановит сессию. */ }
      setError('Сохранение не подтверждено. Проверьте соединение и поля формы. Сервер сохраняет созданный черновик.');
    }
  }
  return <section className="screen draft-page"><header className="topbar"><Logo /></header><div className="divider" />
    <Form className="draft-form publish-form" onSubmit={submit}>
      <h1>Добавление марки</h1>
      {draft && <p>Открыт ваш черновик «{draft.beam_mark_name}».</p>}
      {error && <Alert variant="danger">{error}</Alert>}
      <Form.Group controlId="mark-name" className="field-group"><Form.Label>Марка</Form.Label>
        <Form.Control key={draft?.beam_mark_id || 'new'} name="name" required maxLength={100} defaultValue={draft?.beam_mark_name} readOnly={!!draft} /></Form.Group>
      <Form.Group controlId="mark-description" className="field-group full-row"><Form.Label>Описание</Form.Label><Form.Control as="textarea" name="description" rows={3} required maxLength={1000} /></Form.Group>
      <Form.Group controlId="mark-price" className="field-group"><Form.Label>Цена, ₽/м³</Form.Label><Form.Control type="number" name="price" min={0} step="any" required /></Form.Group>
      <Form.Group controlId="mark-strength" className="field-group"><Form.Label>Прочность, МПа</Form.Label><Form.Control type="number" name="strength" min={0} step="any" required /></Form.Group>
      {!draft && <><Form.Group controlId="mark-image" className="field-group"><Form.Label>Фото</Form.Label><Form.Control name="image" type="file" accept="image/*" /></Form.Group>
        <Form.Group controlId="mark-video" className="field-group"><Form.Label>Видео</Form.Label><Form.Control name="video" type="file" accept="video/*" /></Form.Group></>}
      <Button type="submit" className="save-button" disabled={saving || !ready}>{saving ? 'Сохранение…' : 'Опубликовать'}</Button>
    </Form><BottomNav /></section>;
}
