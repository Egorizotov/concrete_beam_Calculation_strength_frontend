import { useEffect, type FormEvent } from 'react';
import { Alert, Button, Form, Spinner } from 'react-bootstrap';
import BeamMarkCard from '../components/BeamMarkCard';
import BottomNav from '../components/BottomNav';
import Logo from '../components/Logo';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setFilters, resetFilters } from '../store/slices/filtersSlice';
import { fetchBeamMarks } from '../store/slices/beamMarksSlice';

const MIN = 0; const MAX = 50;
export default function TilesPage() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.filters);
  const { items: marks, loading, error, source } = useAppSelector((s) => s.beamMarks);
  useEffect(() => { if (!source) void dispatch(fetchBeamMarks()); }, [dispatch, source]);
  const update = (patch: Partial<typeof filters>) => dispatch(setFilters(patch));
  const submit = (e: FormEvent) => { e.preventDefault(); void dispatch(fetchBeamMarks()); };
  const reset = () => { dispatch(resetFilters()); void dispatch(fetchBeamMarks()); };
  return <section className="screen tiles-screen">
    <header className="topbar"><Logo /></header>
    <Form className="filter-form" onSubmit={submit}>
      <Form.Control type="search" className="filter-input" placeholder="Название марки" value={filters.name} onChange={(e) => update({ name: e.target.value })} />
      <div className="filter-row">
        <Form.Control type="number" min={0} className="filter-input" placeholder="Цена от, ₽/м³" value={filters.priceFrom} onChange={(e) => update({ priceFrom: e.target.value })} />
        <Form.Control type="number" min={0} className="filter-input" placeholder="Цена до, ₽/м³" value={filters.priceTo} onChange={(e) => update({ priceTo: e.target.value })} />
      </div>
      <div className="double-slider-block"><div className="slider-caption">Прочность, МПа</div><div className="slider-values"><span>{filters.strengthFrom}</span><span>{filters.strengthTo}</span></div><div className="double-slider">
        <Form.Range min={MIN} max={MAX} step={0.5} value={filters.strengthFrom} onChange={(e) => update({ strengthFrom: Math.min(Number(e.target.value), filters.strengthTo) })} />
        <Form.Range min={MIN} max={MAX} step={0.5} value={filters.strengthTo} onChange={(e) => update({ strengthTo: Math.max(Number(e.target.value), filters.strengthFrom) })} />
      </div></div>
      <div className="filter-row"><Button type="submit" className="filter-button" disabled={loading}>ФИЛЬТР</Button><Button type="button" className="filter-button reset-button" disabled={loading} onClick={reset}>СБРОС</Button></div>
    </Form>
    <div className="divider" />
    {source === 'mock' && <div className="px-4 pb-2"><Alert variant="dark" className="py-2 mb-0">Демонстрационный каталог ·  данные mock</Alert></div>}
    {error && <div className="px-4"><Alert variant="danger">{error}</Alert></div>}
    {loading ? <div className="text-center p-4"><Spinner animation="border" /></div> : <div className="tile-grid">{marks.length ? marks.map((m) => <BeamMarkCard key={m.beam_mark_id} mark={m} />) : <div className="empty-state">По заданным условиям марок бетона не найдено.</div>}</div>}
    <BottomNav />
  </section>;
}
