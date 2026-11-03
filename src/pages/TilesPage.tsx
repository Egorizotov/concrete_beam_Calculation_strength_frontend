import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import BeamMarkCard from '../components/BeamMarkCard';
import BottomNav from '../components/BottomNav';
import Logo from '../components/Logo';
import { getPublishedMarks } from '../data/mock';

const STRENGTH_MIN = 0;
const STRENGTH_MAX = 50;

const allMarks = getPublishedMarks();

interface Filters {
  name: string;
  priceFrom: string;
  priceTo: string;
  strengthFrom: number;
  strengthTo: number;
}

const DEFAULT_FILTERS: Filters = {
  name: '',
  priceFrom: '',
  priceTo: '',
  strengthFrom: STRENGTH_MIN,
  strengthTo: STRENGTH_MAX,
};

export default function TilesPage() {
  const [form, setForm] = useState<Filters>(DEFAULT_FILTERS);
  const [applied, setApplied] = useState<Filters>(DEFAULT_FILTERS);

  const update = (patch: Partial<Filters>) =>
    setForm((prev) => ({ ...prev, ...patch }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setApplied(form);
  };

  const handleReset = () => {
    setForm(DEFAULT_FILTERS);
    setApplied(DEFAULT_FILTERS);
  };

  const marks = allMarks.filter((m) => {
    const name = m.beam_mark_name.toLowerCase();
    const price = m.beam_mark_price ?? 0;
    const strength = m.beam_mark_strength ?? 0;

    if (applied.name.trim() && !name.includes(applied.name.trim().toLowerCase())) {
      return false;
    }
    if (applied.priceFrom !== '' && price < Number(applied.priceFrom)) {
      return false;
    }
    if (applied.priceTo !== '' && price > Number(applied.priceTo)) {
      return false;
    }
    return strength >= applied.strengthFrom && strength <= applied.strengthTo;
  });

  return (
    <section className="screen tiles-screen">
      <header className="topbar">
        <Logo />
      </header>

      <Form className="filter-form" onSubmit={handleSubmit}>
        <Form.Control
          type="search"
          className="filter-input"
          placeholder="Название марки"
          value={form.name}
          onChange={(e) => update({ name: e.target.value })}
        />

        <div className="filter-row">
          <Form.Control
            type="number"
            min={0}
            className="filter-input"
            placeholder="Цена от, ₽/м³"
            value={form.priceFrom}
            onChange={(e) => update({ priceFrom: e.target.value })}
          />
          <Form.Control
            type="number"
            min={0}
            className="filter-input"
            placeholder="Цена до, ₽/м³"
            value={form.priceTo}
            onChange={(e) => update({ priceTo: e.target.value })}
          />
        </div>

        <div className="double-slider-block">
          <div className="slider-caption">Прочность, МПа</div>
          <div className="slider-values">
            <span>{form.strengthFrom}</span>
            <span>{form.strengthTo}</span>
          </div>
          <div className="double-slider">
            <Form.Range
              min={STRENGTH_MIN}
              max={STRENGTH_MAX}
              step={0.5}
              value={form.strengthFrom}
              onChange={(e) =>
                update({
                  strengthFrom: Math.min(Number(e.target.value), form.strengthTo),
                })
              }
            />
            <Form.Range
              min={STRENGTH_MIN}
              max={STRENGTH_MAX}
              step={0.5}
              value={form.strengthTo}
              onChange={(e) =>
                update({
                  strengthTo: Math.max(Number(e.target.value), form.strengthFrom),
                })
              }
            />
          </div>
        </div>

        <div className="filter-row">
          <Button type="submit" className="filter-button">
            ФИЛЬТР
          </Button>
          <Button
            type="button"
            className="filter-button reset-button"
            onClick={handleReset}
          >
            СБРОС
          </Button>
        </div>
      </Form>

      <div className="divider" />

      <Row xs={2} className="tile-grid g-4">
        {marks.length > 0 ? (
          marks.map((m) => (
            <Col key={m.beam_mark_id}>
              <BeamMarkCard mark={m} />
            </Col>
          ))
        ) : (
          <Col xs={12} className="empty-state">
            По заданным условиям марок балок не найдено.
          </Col>
        )}
      </Row>

      <BottomNav />
    </section>
  );
}