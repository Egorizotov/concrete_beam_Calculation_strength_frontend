import { Badge, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import type { BeamMark } from '../types';
import { getImage } from '../utils/media';
import { HeartIcon } from './icons';

interface Props {
  mark: BeamMark;
}

export default function BeamMarkCard({ mark }: Props) {
  return (
    <Link to={`/feed/${mark.beam_mark_id}`} className="beam-mark-link">
      <Card className="beam-mark-card">
        <Card.Img
          src={getImage(mark)}
          alt={mark.beam_mark_name}
          className="beam-mark-card-img"
        />

        <Badge pill className="like-badge">
          <HeartIcon />
          <span>{mark.likes_count}</span>
        </Badge>

        <Card.ImgOverlay className="beam-mark-card-overlay">
          <Card.Title className="beam-mark-card-title">
            {mark.beam_mark_name}
          </Card.Title>
          <Card.Text className="beam-mark-card-meta">
            {mark.beam_mark_strength} МПа
          </Card.Text>
        </Card.ImgOverlay>
      </Card>
    </Link>
  );
}
