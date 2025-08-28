import React from 'react';

const CartWidget = () => {
  return (
    <div className="flex items-center space-x-2">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5H3m2 8l-2 5a2 2 0 002 2h10a2 2 0 002-2l-2-5m-6 0h.01M16 16v.01" />
      </svg>
      <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">3</span>
    </div>
  );
};

export default CartWidget;

