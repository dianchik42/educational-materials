import React from 'react';
import './Sidebar.css';

function Sidebar({ categories, selectedCategory, onSelectCategory }) {
  return (
    <aside className="sidebar">
      <h3>Категории</h3>
      <ul className="category-list">
        {categories.map(category => (
          <li key={category}>
            <button
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;