import React from 'react';
import './MaterialCard.css';

function MaterialCard({ material, onView }) {
  return (
    <div className="material-card">
      <div className="card-panel">
        <span className="card-category">Категория: {material.category}</span>
        <span className="card-views">👁️ {material.views} просмотров</span>
      </div>
      <h2 className="card-title" onClick={() => onView(material)}>
        {material.title}
      </h2>
      <p className="card-description">
        {material.content.length > 200 
          ? material.content.substring(0, 200) + '...' 
          : material.content}
      </p>
      <div className="card-tags">
        <strong>Теги:</strong>
        {material.tags.map((tag, idx) => (
          <span key={idx} className="tag">#{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default MaterialCard;