import React from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles.css';
import '../index.css';

import iphoneImg from '../assets/IPhone.jpg';
import smarttvImg from '../assets/smarttv.jpg';
import camisetaImg from '../assets/camiseta.jpg';

const ItemListContainer = ({ greeting }) => {
    const { categoriaId } = useParams();

    const productos = [
        { id: '1', nombre: 'MacBook Pro 15"', categoria: 'electronica', precio: 1899, imagen: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: '2', nombre: 'iPhone 15 Pro', categoria: 'electronica', precio: 1099, imagen: iphoneImg },
        { id: '3', nombre: 'Smart TV 4K OLED', categoria: 'electronica', precio: 1499, imagen: smarttvImg },
        { id: '4', nombre: 'Camiseta Algodón Premium', categoria: 'ropa', precio: 35, imagen: camisetaImg },
        { id: '5', nombre: 'Pantalón Jeans Slim Fit', categoria: 'ropa', precio: 65, imagen: 'https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' },
    ];

    const productosFiltrados = categoriaId ? productos.filter(p => p.categoria === categoriaId) : productos;

    return (
        <div className="p-8 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
            <div className="text-center mb-12">
                <h1 className="text-6xl font-extrabold text-gray-900 leading-tight tracking-tight animate-fade-in">{greeting}</h1>
                {categoriaId && (
                    <p className="text-xl text-gray-700 mt-4 animate-slide-up">Explora nuestra colección exclusiva de <span className="font-bold text-blue-700">{categoriaId.charAt(0).toUpperCase() + categoriaId.slice(1)}</span></p>
                )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
                {productosFiltrados.map(producto => (
                    <div key={producto.id} className="item-card transform hover:scale-105 transition-transform duration-500 ease-in-out">
                        <img src={producto.imagen} alt={producto.nombre} className="product-image" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{producto.nombre}</h3>
                        <p className="text-xl font-bold text-blue-700 mb-4">${producto.precio.toFixed(2)}</p>
                        <Link to={`/item/${producto.id}`} className="details-button mt-auto inline-block">Ver Detalles</Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ItemListContainer;