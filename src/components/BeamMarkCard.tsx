import { Badge, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import type { BeamMark } from '../types';
import { getImage } from '../utils/media';
import { HeartIcon } from './icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { deleteBeamMark, likeBeamMark } from '../store/slices/beamMarksSlice';

interface Props { mark: BeamMark }
export default function BeamMarkCard({ mark }: Props) {
  const dispatch = useAppDispatch();
  const authenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const loading = useAppSelector((s) => s.beamMarks.loading);
  const remove = async (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); if (window.confirm(`Удалить ${mark.beam_mark_name}?`)) { try { await dispatch(deleteBeamMark(mark.beam_mark_id)).unwrap(); } catch { window.alert('Не удалось удалить марку. Проверьте API.'); } } };
  const like = async (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); try { await dispatch(likeBeamMark(mark)).unwrap(); } catch { window.alert('Не удалось поставить лайк.'); } };
  return <Card className="beam-mark-card">
    <Link to={`/feed/${mark.beam_mark_id}`} className="beam-mark-link" aria-label={`Подробнее о ${mark.beam_mark_name}`}>
      <Card.Img src={getImage(mark)} alt="" className="beam-mark-card-img" />
      <Card.ImgOverlay className="beam-mark-card-overlay">
        <Card.Title className="beam-mark-card-title">{mark.beam_mark_name}</Card.Title>
        <Card.Text className="beam-mark-card-meta">{mark.beam_mark_strength ?? '—'} МПа</Card.Text>
        <span className="card-more">Подробнее →</span>
      </Card.ImgOverlay>
    </Link>
    <Badge as="button" disabled={!authenticated || loading} className="like-badge" aria-label="Лайк" aria-pressed={!!mark.is_liked} onClick={like}>
      <HeartIcon /><span>{mark.likes_count}</span>
    </Badge>
    {authenticated && mark.is_mine && <Button size="sm" variant="danger" disabled={loading} className="card-delete" aria-label="Удалить" onClick={remove}>×</Button>}
  </Card>;
}
