import './App.css'; 
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';

function App() {
  return (
    <div>
      <NavBar />
      <ItemListContainer greeting="¡Hola, bienvenido a mi tienda!" />
    </div>
  );
}

export default App;