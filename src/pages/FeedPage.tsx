import { useState } from 'react';
import { Button } from 'react-bootstrap';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { ArrowIcon, HeartIcon } from '../components/icons';
import { getPublishedMarks } from '../data/mock';
import type { BeamMark } from '../types';
import { getImage, getVideo } from '../utils/media';

const marks = getPublishedMarks();

interface SlideProps {
  mark: BeamMark;
  nextId: number;
}

function FeedSlide({ mark, nextId }: SlideProps) {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="screen feed-screen">
      <div className="feed-media">
        <video
          key={mark.beam_mark_id}
          autoPlay
          muted
          loop
          playsInline
          poster={getImage(mark)}
          src={getVideo(mark)}
        />

        <div className="feed-shade" />

        <div className="feed-like">
          <div className="feed-like-top">
            <HeartIcon />
            <b>{mark.likes_count}</b>
          </div>
          <div className="feed-like-fields">
            <span>{mark.beam_mark_price} ₽/м³</span>
            <span>{mark.beam_mark_strength} МПа</span>
          </div>
        </div>

        <div className="feed-info">
          <div className="feed-name">{mark.beam_mark_name}</div>
          <div className="feed-description-block">
            <p className={`feed-description ${expanded ? '' : 'clamped'}`}>
              {mark.beam_mark_description}
            </p>
            <Button
              variant="link"
              className="read-more-label"
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'СКРЫТЬ' : 'ЕЩЁ'}
            </Button>
          </div>
        </div>

        <Button
          className="next-button"
          aria-label="Следующая марка"
          onClick={() => navigate(`/feed/${nextId}`)}
        >
          <ArrowIcon />
        </Button>
      </div>

      <BottomNav />
    </section>
  );
}

export default function FeedPage() {
  const { id } = useParams();

  if (marks.length === 0) {
    return (
      <section className="screen">
        <div className="empty-state">Пока нет опубликованных марок.</div>
        <BottomNav />
      </section>
    );
  }

  const index = id ? marks.findIndex((m) => m.beam_mark_id === Number(id)) : 0;
  if (index === -1) return <Navigate to="/feed" replace />;

  const mark = marks[index];
  const next = marks[(index + 1) % marks.length];

  return (
    <FeedSlide key={mark.beam_mark_id} mark={mark} nextId={next.beam_mark_id} />
  );
}
