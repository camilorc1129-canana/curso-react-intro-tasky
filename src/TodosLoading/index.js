import React from "react";
import './TodosLoading.css';

function TodosLoading({ mensaje = 'Cargando...' }) {
  return (
    <div className="loader-overlay">
      <div className="loader-box">
        <div className="dots">
          <span className="dot dot-1"></span>
          <span className="dot dot-2"></span>
          <span className="dot dot-3"></span>
        </div>
        <p className="loader-mensaje">{mensaje}</p>
      </div>
    </div>
  );
}

export {TodosLoading};