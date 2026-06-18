import React from 'react';
import './MaterialDetail.css';

function MaterialDetail({ material, onBack }) {
  return (
    <div className="material-detail">
      <div className="detail-container">
        <button className="back-btn" onClick={onBack}>← Назад к списку</button>
        
        <div className="detail-panel">
          <span className="detail-category">Категория: {material.category}</span>
          <span className="detail-views">👁️ {material.views} просмотров</span>
        </div>
        
        <h1 className="detail-title">{material.title}</h1>
        
        <div className="detail-tags">
          <strong>Теги:</strong>
          {material.tags.map((tag, idx) => (
            <span key={idx} className="detail-tag">#{tag}</span>
          ))}
        </div>
        
        <div className="detail-content">
          {material.content.split('\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        
        <div className="detail-footer">
          <span className="detail-date">Добавлено: {material.createdAt}</span>
        </div>
      </div>
    </div>
  );
}

export default MaterialDetail;