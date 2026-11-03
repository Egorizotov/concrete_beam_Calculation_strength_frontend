import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import BottomNav from '../components/BottomNav';
import Logo from '../components/Logo';

export default function AddPage() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    strength: '',
    image: '',
    video: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="screen draft-page">
      <header className="topbar">
        <Logo />
      </header>
      <div className="divider"></div>

      <Form className="draft-form" onSubmit={(e) => e.preventDefault()}>
        <Form.Group className="field-group">
          <Form.Label>МАРКА</Form.Label>
          <Form.Control 
            name="name" 
            type="text" 
            placeholder="Марка бетона" 
            value={formData.name} 
            onChange={handleChange} 
          />
        </Form.Group>

        <Form.Group className="field-group">
          <Form.Label>ОПИСАНИЕ</Form.Label>
          <Form.Control 
            name="description" 
            as="textarea" 
            rows={4} 
            placeholder="Описание" 
            value={formData.description} 
            onChange={handleChange} 
          />
        </Form.Group>

        <Form.Group className="field-group">
          <Form.Label>ЦЕНА</Form.Label>
          <Form.Control 
            name="price" 
            type="number" 
            placeholder="Цена за м³" 
            value={formData.price} 
            onChange={handleChange} 
          />
        </Form.Group>

        <Form.Group className="field-group">
          <Form.Label>ПРОЧНОСТЬ</Form.Label>
          <Form.Control 
            name="strength" 
            type="number" 
            step="0.1" 
            placeholder="МПа" 
            value={formData.strength} 
            onChange={handleChange} 
          />
        </Form.Group>

        <Form.Group className="field-group">
          <Form.Label>ФОТО</Form.Label>
          <Form.Control 
            name="image" 
            type="text" 
            placeholder="M100.JPG" 
            value={formData.image} 
            onChange={handleChange} 
          />
        </Form.Group>

        <Form.Group className="field-group">
          <Form.Label>ВИДЕО</Form.Label>
          <Form.Control 
            name="video" 
            type="text" 
            placeholder="M100.MP4" 
            value={formData.video} 
            onChange={handleChange} 
          />
        </Form.Group>

        <Button className="save-button" type="button">
          СОХРАНИТЬ
        </Button>
      </Form>

      <BottomNav />
    </section>
  );
}