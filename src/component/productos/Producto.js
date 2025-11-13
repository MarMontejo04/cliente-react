import React from "react";

function Producto({ producto }) {
  const { nombre, descripcion, precio, stock, categoria } = producto;
  return (
    <li className="producto">
      <div className="info-producto">
        <p>Nombre: {nombre}</p>
        <p>Descripción: {descripcion}</p>
        <p>Precio: ${precio}</p>
        <p>Stock: {stock}</p>
        <p>Categoría: {categoria}</p>
      </div>
    </li>
  );
}

export default Producto;
