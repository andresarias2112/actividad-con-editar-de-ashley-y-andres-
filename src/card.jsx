import { useState } from "react";
import "./app.css"; // asegúrate de que la ruta sea correcta

export default function Card() {
  const [isBlue, setIsBlue] = useState(false);

  const toggleColor = () => {
    setIsBlue(!isBlue);
  };

  return (
    <div className="card-container">
      <div className="card">
        <img
          className="avatar"
          src="https://shapes.inc/api/public/avatar/sinistermark-rncv"
          alt="Foto de Andres Felipe"
        />
        <h2 className="name">Andres Felipe</h2>
        <p className="role">Desarrollador front-end</p>
        <p className="bio">Apasionado por React y el diseño UI</p>
        <button
          onClick={toggleColor}
          className={isBlue ? "btn btn-blue" : "btn btn-white"}
        >
          {isBlue ? "Modo Azul" : "Modo Blanco"}
        </button>
      </div>
    </div>
  );
}
