import type { ReactNode } from 'react';
import { Nav, Navbar } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { AddIcon, FeedIcon, LoginIcon, TilesIcon } from './icons';

interface NavItem {
  label: string;
  to: string;
  icon: ReactNode;
  enabled: boolean;
}

const ITEMS: NavItem[] = [
  { label: 'Лента', to: '/feed', icon: <FeedIcon />, enabled: true },
  { label: 'Добавление', to: '/add', icon: <AddIcon />, enabled: false },
  { label: 'Плитка', to: '/tiles', icon: <TilesIcon />, enabled: true },
  { label: 'Вход', to: '/login', icon: <LoginIcon />, enabled: false },
];

export default function BottomNav() {
  return (
    <Navbar fixed="bottom" className="bottom-nav">
      <Nav className="bottom-nav-grid">
        {ITEMS.map((item) =>
          item.enabled ? (
            <Nav.Link
              key={item.to}
              as={NavLink}
              to={item.to}
              className="nav-item-btn"
              aria-label={item.label}
              title={item.label}
            >
              {item.icon}
            </Nav.Link>
          ) : (
            <Nav.Link
              key={item.to}
              disabled
              className="nav-item-btn"
              aria-label={item.label}
              title={`${item.label} (недоступно)`}
            >
              {item.icon}
            </Nav.Link>
          ),
        )}
      </Nav>
    </Navbar>
  );
}
