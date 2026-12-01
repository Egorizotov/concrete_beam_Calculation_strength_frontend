import type { ReactNode } from 'react';
import { Nav, Navbar } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { AddIcon, FeedIcon, LoginIcon, TilesIcon } from './icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logoutUser } from '../store/slices/authSlice';
import { mockMode } from '../api/mode';
import { resetFilters } from '../store/slices/filtersSlice';

interface NavItem { label: string; to: string; icon: ReactNode; disabled?: boolean }
export default function BottomNav() {
  const dispatch = useAppDispatch(); const navigate = useNavigate();
  const authenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const items: NavItem[] = [
    { label: 'Лента', to: '/feed', icon: <FeedIcon /> },
    { label: 'Добавление', to: '/add', icon: <AddIcon />, disabled: mockMode || !authenticated },
    { label: 'Плитка', to: '/tiles', icon: <TilesIcon /> },
    { label: authenticated ? 'Выход' : 'Вход', to: authenticated ? '/logout' : '/login', disabled: mockMode, icon: <LoginIcon /> },
  ];
  const exit = async () => { try { await dispatch(logoutUser()); } catch { window.alert('Не удалось выйти. Проверьте соединение с сервером.'); return; } dispatch(resetFilters()); navigate('/tiles'); };
  return <Navbar fixed="bottom" className="bottom-nav"><Nav className="bottom-nav-grid">
    {items.map((item) => item.disabled
      ? <Nav.Link key={item.to} as="button" type="button" disabled className="nav-item-btn" aria-label={item.label} title={item.label}>{item.icon}</Nav.Link>
      : item.to === '/logout'
      ? <Nav.Link as="button" type="button" key={item.to} onClick={exit} className="nav-item-btn" aria-label="Выход" title="Выход">{item.icon}</Nav.Link>
      : <Nav.Link key={item.to} as={NavLink} to={item.to} className="nav-item-btn" aria-label={item.label} title={item.label}>{item.icon}</Nav.Link>)}
  </Nav></Navbar>;
}
