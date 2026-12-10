import Logo from './logo.svg';
import './App.css';
import Header from './componentes/layout/Header';
import Cliente from './componentes/Clientes/Clientes.js';
import Navegacion from './componentes/layout/Navegacion.js';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Clientes from './componentes/Clientes/Clientes.js';
import NuevoCliente from './componentes/Clientes/NuevoCliente.js';
import EditarClientes from './componentes/Clientes/Editar_Clientes.js';
import Pedidos from './componentes/Pedidos/Pedidos.js';
import Productos from './componentes/Productos/Productos.js';
import NuevoProducto from './componentes/Productos/NuevoProducto.js';
function App() {
  return (
    <Router>
      <div>
        <Header />
        <div className ='grid contenedor contenido-principal'>
          <Navegacion></Navegacion>
          <main className ='caja-contenido col-9'>
            <Routes>
              <Route exact path='/' element ={<Clientes></Clientes>} ></Route>
              <Route exact path='/clientes/nuevo' element ={<NuevoCliente></NuevoCliente>} ></Route>
              <Route exact path='/clientes/editar/:id' element ={<EditarClientes/>}></Route>
              <Route exact path='/pedidos' element ={<Pedidos></Pedidos>} ></Route>
              <Route exact path='/productos' element ={<Productos></Productos>} ></Route>
              <Route exact path='/productos/nuevo' element ={<NuevoProducto></NuevoProducto>} ></Route>
            </Routes>
          </main>
        </div>
      </div>
    </Router >
  );
}
export default App;