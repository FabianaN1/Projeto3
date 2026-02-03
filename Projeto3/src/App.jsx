import React from "react";
import Header from "./Components/Header";
import Inicio from "./Components/Inicio";
import Produtos from "./Components/Produtos";

function App() {
  return (
    <div>
      <header>
        <Header />
      </header>

      <main>
        <Inicio />
        <Produtos />
      </main>
    </div>
  );
}

export default App;
