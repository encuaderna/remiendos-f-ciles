import React from "react";

// Dibujo decorativo: el lector de pantalla lo omite y el modo TEA lo oculta.
export default function Emoji({ children, className = "" }) {
  return <span aria-hidden="true" className={`decorativo ${className}`}>{children}</span>;
}
