import React, { useState, useEffect } from 'react';

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mockProducts = [
      { id: 1, name: 'Auriculares gama baja', price: 100 },
      { id: 2, name: 'Auricualares gama alta', price: 300 },
    ];
    
    const fetchData = new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(mockProducts);
      }, 2000); 
    });

    fetchData.then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="item-list-container">
      <h2>{greeting}</h2>
      {loading ? (
        <p>Cargando productos...</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} - ${product.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ItemListContainer;