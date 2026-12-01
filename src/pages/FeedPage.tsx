import { useEffect, useState } from 'react';
import { Alert, Button, Spinner } from 'react-bootstrap';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { ArrowIcon, HeartIcon } from '../components/icons';
import type { BeamMark } from '../types';
import { getImage, getVideo } from '../utils/media';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchBeamMarks, likeBeamMark } from '../store/slices/beamMarksSlice';

function FeedSlide({ mark, nextId }: { mark: BeamMark; nextId: number }) {
  const navigate = useNavigate(); const dispatch = useAppDispatch(); const [expanded, setExpanded] = useState(false);
  const authenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const loading = useAppSelector((s) => s.beamMarks.loading);
  return <section className="screen feed-screen"><div className="feed-media">
    <video key={mark.beam_mark_id} autoPlay muted loop playsInline poster={getImage(mark)} src={getVideo(mark)} />
    <div className="feed-shade" />
    <Link className="feed-back" to="/tiles">← К каталогу</Link>
    <div className="feed-like"><button className="feed-like-top feed-like-action" aria-label="Лайк" aria-pressed={!!mark.is_liked} disabled={!authenticated || loading} onClick={() => void dispatch(likeBeamMark(mark)).unwrap().catch(() => window.alert('Не удалось изменить лайк.'))}><HeartIcon /><b>{mark.likes_count}</b></button><div className="feed-like-fields"><span>{mark.beam_mark_price ?? '—'} ₽/м³</span><span>{mark.beam_mark_strength ?? '—'} МПа</span></div></div>
    <div className="feed-info"><div className="feed-name">{mark.beam_mark_name}</div><div className="feed-description-block"><p className={`feed-description ${expanded ? '' : 'clamped'}`}>{mark.beam_mark_description}</p><Button variant="link" className="read-more-label" onClick={() => setExpanded((v) => !v)}>{expanded ? 'СКРЫТЬ' : 'ЕЩЁ'}</Button></div></div>
    <Button className="next-button" aria-label="Следующая марка" onClick={() => navigate(`/feed/${nextId}`)}><ArrowIcon /></Button>
  </div><BottomNav /></section>;
}
export default function FeedPage() {
  const { id } = useParams(); const dispatch = useAppDispatch();
  const { items: marks, loading, error, source } = useAppSelector((s) => s.beamMarks);
  useEffect(() => { if (!source) void dispatch(fetchBeamMarks()); }, [dispatch, source]);
  if (loading && !marks.length) return <section className="screen"><div className="text-center p-5"><Spinner animation="border" /></div><BottomNav /></section>;
  if (error && !marks.length) return <section className="screen"><Alert variant="danger" className="m-3">{error}</Alert><BottomNav /></section>;
  if (!marks.length) return <section className="screen"><div className="empty-state">Пока нет опубликованных марок.</div><BottomNav /></section>;
  const index = id ? marks.findIndex((m) => m.beam_mark_id === Number(id)) : 0;
  if (index === -1) return <Navigate to="/feed" replace />;
  const mark = marks[index]; const next = marks[(index + 1) % marks.length];
  return <FeedSlide key={mark.beam_mark_id} mark={mark} nextId={next.beam_mark_id} />;
}
