import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MaterialList from './components/MaterialList';
import AddMaterialForm from './components/AddMaterialForm';
import MaterialDetail from './components/MaterialDetail';

function App() {
  const [materials, setMaterials] = useState([
    {
      id: 1,
      title: 'Введение в Django',
      content: 'Django — это высокоуровневый веб-фреймворк на Python, который позволяет быстро создавать безопасные и поддерживаемые веб-сайты. Созданный опытными разработчиками, Django берёт на себя большую часть хлопот веб-разработки, поэтому вы можете сосредоточиться на написании своего веб-приложения без необходимости изобретать велосипед. Он бесплатный и с открытым исходным кодом, имеет растущее и активное сообщество, отличную документацию и множество вариантов как бесплатной, так и платной поддержки.',
      category: 'Программирование',
      tags: ['Python', 'Django', 'Для начинающих'],
      image: null,
      views: 120,
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      title: 'Основы HTML и CSS',
      content: 'HTML (HyperText Markup Language) и CSS (Cascading Style Sheets) являются основными технологиями для создания веб-страниц и веб-приложений. HTML — это язык разметки, который определяет структуру веб-страницы. Он используется для организации контента, такого как текст, изображения, ссылки, формы и другие элементы. CSS — это язык таблиц стилей, который описывает внешний вид и форматирование документа, написанного на HTML.',
      category: 'Веб-разработка',
      tags: ['HTML', 'CSS', 'Для начинающих'],
      image: null,
      views: 85,
      createdAt: '2024-01-20'
    },
    {
      id: 3,
      title: 'Анализ романа "Преступление и наказание"',
      content: 'Роман Фёдора Михайловича Достоевского «Преступление и наказание» был опубликован в 1866 году и стал одним из самых значительных произведений русской литературы. В центре повествования — студент Родион Раскольников, который разрабатывает теорию о разделении людей на «тварей дрожащих» и «право имеющих». Раскольников решает проверить свою теорию на практике, убивая старуху-процентщицу Алёну Ивановну.',
      category: 'Литература',
      tags: ['Достоевский', 'Классика', '10-11 класс'],
      image: null,
      views: 45,
      createdAt: '2024-01-25'
    },
    {
      id: 4,
      title: 'История России: от Рюрика до наших дней',
      content: 'История России — это многовековой путь развития государства, культуры и общества, полный великих побед и трагических поражений, реформ и революций. Началом русской государственности принято считать 862 год, когда варяжский князь Рюрик был призван на княжение в Новгород.',
      category: 'История',
      tags: ['История', 'Россия', '10-11 класс'],
      image: null,
      views: 32,
      createdAt: '2024-01-30'
    },
    {
      id: 5,
      title: 'Психология 20-летних: кризис четверти жизни',
      content: 'Период 20-30 лет — один из самых сложных и противоречивых этапов в жизни человека. Этот возраст, часто называемый «кризисом четверти жизни», сопровождается поиском себя, своего места в мире, профессиональной самореализацией и построением близких отношений.',
      category: 'Психология',
      tags: ['Психология', 'Саморазвитие', 'Для начинающих'],
      image: null,
      views: 67,
      createdAt: '2024-02-05'
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [sortBy, setSortBy] = useState('date-desc');

  const categories = ['Все', 'Программирование', 'Веб-разработка', 'Литература', 'История', 'Психология'];

  const addMaterial = (newMaterial) => {
    const newId = materials.length > 0 ? Math.max(...materials.map(m => m.id)) + 1 : 1;
    setMaterials([...materials, { ...newMaterial, id: newId, views: 0, createdAt: new Date().toISOString().split('T')[0] }]);
  };

  const filteredMaterials = selectedCategory === 'Все' 
    ? materials 
    : materials.filter(m => m.category === selectedCategory);

  const sortedMaterials = [...filteredMaterials].sort((a, b) => {
    switch (sortBy) {
      case 'title-asc':
        return a.title.localeCompare(b.title);
      case 'title-desc':
        return b.title.localeCompare(a.title);
      case 'date-asc':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'date-desc':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'views-desc':
        return b.views - a.views;
      case 'views-asc':
        return a.views - b.views;
      default:
        return 0;
    }
  });

  const handleViewMaterial = (material) => {
    const updatedMaterials = materials.map(m => 
      m.id === material.id ? { ...m, views: m.views + 1 } : m
    );
    setMaterials(updatedMaterials);
    setSelectedMaterial({ ...material, views: material.views + 1 });
  };

  const handleBackToList = () => {
    setSelectedMaterial(null);
  };

  if (selectedMaterial) {
    return (
      <div className="App">
        <Header />
        <MaterialDetail material={selectedMaterial} onBack={handleBackToList} />
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      <div className="main-container">
        <Sidebar 
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <div className="content-area">
          <div className="sorting-controls">
            <label>Сортировать по: </label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date-desc">Новые сначала</option>
              <option value="date-asc">Старые сначала</option>
              <option value="title-asc">Название (А-Я)</option>
              <option value="title-desc">Название (Я-А)</option>
              <option value="views-desc">Популярные сначала</option>
              <option value="views-asc">Менее популярные</option>
            </select>
          </div>
          <MaterialList 
            materials={sortedMaterials} 
            onViewMaterial={handleViewMaterial}
          />
          <AddMaterialForm onAddMaterial={addMaterial} />
        </div>
      </div>
    </div>
  );
}

export default App;