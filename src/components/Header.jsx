import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">Образовательные материалы</h1>
        <nav className="nav-menu">
          <a href="#" className="nav-link">Главная</a>
          <a href="#" className="nav-link">О сайте</a>
          <a href="#" className="nav-link">Контакты</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;