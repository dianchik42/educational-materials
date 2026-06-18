import React from 'react';
import MaterialCard from './MaterialCard';
import './MaterialList.css';

function MaterialList({ materials, onViewMaterial }) {
  if (materials.length === 0) {
    return (
      <div className="material-list empty">
        <p>Нет материалов в этой категории</p>
      </div>
    );
  }

  return (
    <div className="material-list">
      {materials.map(material => (
        <MaterialCard 
          key={material.id}
          material={material}
          onView={onViewMaterial}
        />
      ))}
    </div>
  );
}

export default MaterialList;