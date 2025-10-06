import React from "react";

export const ItemListContainer = ({ greeting = "¡Bienvenido/a!" }) => {
  return (
    <section className="container-card">
      <h1 className="title">{greeting}</h1>
      <p className="muted"></p>
    </section>
  );
};
