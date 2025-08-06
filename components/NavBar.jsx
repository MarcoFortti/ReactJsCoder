import CartWidget from './CartWidget';

const NavBar = () => {
  return (
    <header>
      <h1>Mi Tienda</h1>
      <nav>
        <a href="#">Inicio</a>
        <a href="#">Categoría 1</a>
        <a href="#">Categoría 2</a>
      </nav>
      <CartWidget />
    </header>
  );
};

export default NavBar;