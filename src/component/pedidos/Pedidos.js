import React, { useEffect, useState, Fragment } from "react";
import clienteAxios from "../../config/axios";
import Pedido from "./Pedido";

const Pedidos = () => {
  const [pedidos, setPedidos] = useState([]);

  const consultarAPI = async () => {
    try {
      const respuesta = await clienteAxios.get("/api/pedidos/consulta");
      setPedidos(respuesta.data);
    } catch (error) {
      console.error("Error al obtener pedidos:", error);
    }
  };

  useEffect(() => {
    consultarAPI();
  }, []);

  return (
    <Fragment>
      <h2>Pedidos</h2>
      {pedidos.length === 0 ? (
        <p>No hay pedidos registrados.</p>
      ) : (
        <ul className="listado-clientes">
          {pedidos.map((pedido) => (
            <Pedido key={pedido._id} pedido={pedido} />
          ))}
        </ul>
      )}
    </Fragment>
  );
};

export default Pedidos;
