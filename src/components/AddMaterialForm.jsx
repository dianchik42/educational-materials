import React, { useState } from 'react';
import './AddMaterialForm.css';

function AddMaterialForm({ onAddMaterial }) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'Программирование',
    tags: ''
  });

  const [errors, setErrors] = useState({});

  const categories = ['Программирование', 'Веб-разработка', 'Литература', 'История', 'Психология'];

  const validateField = (name, value) => {
    switch (name) {
      case 'title':
        if (!value.trim()) return 'Заголовок обязателен';
        if (value.length < 5) return 'Заголовок должен содержать минимум 5 символов';
        if (value.length > 100) return 'Заголовок не должен превышать 100 символов';
        const titleRegex = /^[А-Яа-яA-Za-z0-9\s\-]+$/;
        if (!titleRegex.test(value)) return 'Допустимы только буквы, цифры, дефис и пробел';
        return '';
      case 'content':
        return '';
      case 'category':
        if (!value) return 'Выберите категорию';
        return '';
      case 'tags':
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    const error = validateField(name, value);
    setErrors({ ...errors, [name]: error });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      const tagsArray = formData.tags ? formData.tags.split(',').map(t => t.trim()) : [];
      onAddMaterial({
        title: formData.title,
        content: formData.content || 'Содержание материала...',
        category: formData.category,
        tags: tagsArray,
        image: null
      });
      setFormData({
        title: '',
        content: '',
        category: 'Программирование',
        tags: ''
      });
    }
  };

  const getFieldClass = (fieldName) => {
    return errors[fieldName] ? 'form-input error' : 'form-input';
  };

  return (
    <div className="add-form-container">
      <h3>Добавить новый материал</h3>
      <form onSubmit={handleSubmit} className="add-form">
        <div className="form-group">
          <label className="form-label">Заголовок *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={getFieldClass('title')}
            placeholder="Введите заголовок"
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Содержание</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            className={getFieldClass('content')}
            rows="5"
            placeholder="Введите содержание материала"
          />
          {errors.content && <span className="error-message">{errors.content}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Категория *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={getFieldClass('category')}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && <span className="error-message">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Теги (через запятую)</label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            className={getFieldClass('tags')}
            placeholder="Например: Python, Django, Для начинающих"
          />
          {errors.tags && <span className="error-message">{errors.tags}</span>}
        </div>

        <button type="submit" className="submit-btn">Добавить материал</button>
      </form>
    </div>
  );
}

export default AddMaterialForm;