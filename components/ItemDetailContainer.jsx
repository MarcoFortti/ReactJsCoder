import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles.css';
import '../index.css';


import iphoneImg from '../assets/IPhone.jpg';
import smarttvImg from '../assets/smarttv.jpg';
import camisetaImg from '../assets/camiseta.jpg';

const ItemDetailContainer = () => {
    const { id } = useParams();
    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true);

    const mockProductos = [
        { id: '1', nombre: 'MacBook Pro 15"', categoria: 'electronica', precio: 1899, descripcion: 'Potente MacBook Pro de 15 pulgadas con chip M2, ideal para profesionales creativos y tareas exigentes.', imagen: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: '2', nombre: 'iPhone 15 Pro', categoria: 'electronica', precio: 1099, descripcion: "El nuevo iPhone 15 Pro con pantalla Super Retina XDR OLED, chip A17 Bionic y sistema de cámara profesional avanzado.", imagen: iphoneImg },
        { id: '3', nombre: 'Smart TV 4K OLED', categoria: 'electronica', precio: 1499, descripcion: 'Disfruta de una experiencia visual inigualable con este televisor 4K OLED de 55 pulgadas, colores vibrantes y negros puros.', imagen: smarttvImg },
        { id: '4', nombre: 'Camiseta Algodón Premium', categoria: 'ropa', precio: 35, descripcion: 'Una camiseta de algodón suave y transpirable, perfecta para cualquier ocasión. Disponible en varios colores y tallas.', imagen: camisetaImg },
        { id: '5', nombre: 'Pantalón Jeans Slim Fit', categoria: 'ropa', precio: 65, descripcion: 'Pantalón de mezclilla de corte recto con un ajuste moderno y cómodo, ideal para tu estilo diario.', imagen: 'https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' },
    ];

    useEffect(() => {
        setLoading(true);
        const getProduct = new Promise((resolve, reject) => {
            setTimeout(() => {
                const foundProduct = mockProductos.find(p => p.id === id);
                foundProduct ? resolve(foundProduct) : reject('Producto no encontrado');
            }, 1000);
        });

        getProduct
            .then(res => setProducto(res))
            .catch(err => {
                console.error(err);
                setProducto(null);
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="p-8 text-center text-xl text-gray-600 animate-pulse">Cargando producto...</div>;
    if (!producto) return <div className="p-8 text-center text-xl text-red-600">¡Ups! Producto no encontrado.</div>;

    return (
        <div className="p-8 bg-white rounded-2xl shadow-3xl max-w-4xl mx-auto mt-16 transform scale-98 hover:scale-100 transition-transform duration-500 ease-in-out flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-12">
            <div className="md:w-1/2 flex justify-center">
                <img src={producto.imagen} alt={producto.nombre} className="detail-image" />
            </div>
            <div className="md:w-1/2 text-center md:text-left">
                <h2 className="text-5xl font-extrabold text-gray-900 mb-4 leading-tight">{producto.nombre}</h2>
                <p className="text-gray-700 mb-3 text-xl">Categoría: <span className="font-semibold text-indigo-600">{producto.categoria.charAt(0).toUpperCase() + producto.categoria.slice(1)}</span></p>
                <p className="text-4xl font-bold text-blue-700 mb-6">${producto.precio.toFixed(2)}</p>
                <p className="text-gray-800 leading-relaxed text-lg mb-8">{producto.descripcion}</p>
                <Link to="/" className="back-button inline-block">Volver a la tienda</Link>
            </div>
        </div>
    );
};

export default ItemDetailContainer;