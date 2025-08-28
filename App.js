import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import NavBar from './components/NavBar.jsx';
import ItemListContainer from './components/ItemListContainer.jsx';
import ItemDetailContainer from './components/ItemDetailContainer.jsx';
import './index.css'; // Asegúrate de que este archivo exista y tenga los estilos necesarios
import './styles.css'; // Asegúrate de que este archivo exista y tenga los estilos necesarios
const App = () => {
  return (
    <BrowserRouter>
      <div className="bg-gray-100 min-h-screen font-sans antialiased app-container">
        <NavBar />
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<ItemListContainer greeting="Bienvenido a nuestra tienda online" />} />
            <Route path="/categoria/:categoriaId" element={<ItemListContainer greeting="Productos por Categoría" />} />
            <Route path="/item/:id" element={<ItemDetailContainer />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;