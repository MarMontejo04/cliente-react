import React from "react";

function Pedido({ pedido }) {
  const { cliente_id, productos, fecha, total, estado } = pedido;

  const fechaFormateada = new Date(fecha).toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <li className="cliente">
      <div className="info-cliente">
        <h3>Cliente:</h3>
        {cliente_id ? (
          <>
            <p>Nombre: {cliente_id.nombre}</p>
            <p>Correo: {cliente_id.correo}</p>
            <p>Teléfono: {cliente_id.telefono}</p>
          </>
        ) : (
          <p>Cliente no encontrado</p>
        )}
      </div>

      <div className="info-pedido">
        <h3>Productos:</h3>
        <ul>
          {productos.map((item, index) => (
            <li key={index}>
              <p>
                {item.producto_id
                  ? item.producto_id.nombre
                  : "Producto eliminado"}{" "}
                — Cantidad: {item.cantidad} — Precio: $
                {item.precio_unitario.toFixed(2)}
              </p>
            </li>
          ))}
        </ul>

        <p>
          <strong>Total:</strong> ${total.toFixed(2)}
        </p>
        <p>
          <strong>Fecha:</strong> {fechaFormateada}
        </p>
        <p>
          <strong>Estado:</strong> {estado}
        </p>
      </div>

      <div className="acciones">
        <button type="button" className="btn btn-azul">
          <i className="fas fa-pen-alt"></i> Editar Pedido
        </button>
        <button type="button" className="btn btn-rojo btn-eliminar">
          <i className="fas fa-times"></i> Eliminar Pedido
        </button>
      </div>
    </li>
  );
}

export default Pedido;
