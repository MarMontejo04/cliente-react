import React, { useEffect, useState, Fragment } from "react";
import clienteAxios from "../../config/axios";
import Producto from "./Producto";

const Productos = () => {
  const [productos, guardarProductos] = useState([]);

  const consultarAPI = async () => {
    const res = await clienteAxios.get("/api/productos/consulta");
    guardarProductos(res.data);
  };

  useEffect(() => {
    consultarAPI();
  }, []);

  return (
    <Fragment>
      <h2>Productos</h2>
      <ul className="listado-clientes">
        {productos.map((producto) => (
          <Producto key={producto._id} producto={producto} />
        ))}
      </ul>
    </Fragment>
  );
};

export default Productos;
