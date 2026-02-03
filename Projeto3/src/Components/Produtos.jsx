import React from "react";
import CardsProduto from "./CardsProduto";

function Produtos() {
  return (
    <div className="containerProdutos" id="produtos">
      <h2>Catálogo de Produtos</h2>
      <CardsProduto />
      <CardsProduto />
      <CardsProduto />
      <CardsProduto />
    </div>
  );
}

export default Produtos;
