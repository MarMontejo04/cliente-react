import React, { Fragment } from "react";

import Header from "./component/layout/Header";
import Navegacion from "./component/layout/Navegacion";

import { BrowserRouter, Route, Routes } from "react-router-dom";

import Clientes from "./component/client/Clientes";
import NuevoCliente from "./component/client/NuevoCliente";
import EditarCliente from "./component/client/EditarCliente"
import Pedidos from "./component/pedidos/Pedidos";
import Productos from "./component/productos/Productos";

function App() {
  return (
    <BrowserRouter>
      <Fragment>
        <Header />
        <div className="grid contenedor contenido-principal">
          <Navegacion />
          <main className="caja-contenido col-9">
            <Routes>
              <Route path="/" element={<Clientes />} />
              <Route path="/clientes/nuevo" element={<NuevoCliente />} />
              <Route path="/clientes/editar/:id" element={<EditarCliente />} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/pedidos" element={<Pedidos />} />
            </Routes>
          </main>
        </div>
      </Fragment>
    </BrowserRouter>
  );
}

export default App;
