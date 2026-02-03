import React from "react";

function Header() {
  return (
    <header className="containerHeader" id="header">
      <div className="tituloHeader">
        <h1>Welcome to My App</h1>
      </div>
      <div className="logoHeader">
        <span>LogoTipo</span>
        <span>Loja Virtual</span>
      </div>
      <nav>
        <a href="#inicio">Inicio</a> <a href="#produtos">Produtos</a>{" "}
        <a href="#contato">Contato</a> <a href="#sobre">Sobre</a>
      </nav>
    </header>
  );
}

export default Header;
