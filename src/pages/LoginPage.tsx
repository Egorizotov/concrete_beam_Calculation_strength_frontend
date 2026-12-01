import { useState, type FormEvent } from 'react';
import { Alert, Button, Form, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import Logo from '../components/Logo';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loginUser } from '../store/slices/authSlice';

export default function LoginPage() {
  const [username, setUsername] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');
  const dispatch = useAppDispatch(); const navigate = useNavigate(); const loading = useAppSelector((s) => s.auth.loading);
  const submit = async (e: FormEvent) => { e.preventDefault(); setError(''); try { await dispatch(loginUser(username, password)); navigate('/tiles'); } catch { setError('Вход не выполнен. Проверьте логин, пароль и доступность сервера.'); } };
  return <section className="screen draft-page"><header className="topbar"><Logo /></header><div className="divider" /><div className="draft-form"><h3 className="mb-4">АВТОРИЗАЦИЯ</h3>{error && <Alert variant="danger">{error}</Alert>}
    <Form onSubmit={submit}><Form.Group className="field-group"><Form.Label>ЛОГИН</Form.Label><Form.Control type="text" autoComplete="username" required value={username} onChange={(e) => setUsername(e.target.value)} /></Form.Group>
    <Form.Group className="field-group"><Form.Label>ПАРОЛЬ</Form.Label><Form.Control type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></Form.Group>
    <Button className="save-button" type="submit" disabled={loading}>{loading ? <Spinner size="sm" /> : 'ВОЙТИ'}</Button></Form>
    <p className="small mt-3">Состояние Redux сбрасывается после перезагрузки страницы. Cookie устанавливает сервер.</p>
  </div><BottomNav /></section>;
}
