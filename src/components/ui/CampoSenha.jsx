import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

import './CampoSenha.css';

/* Campo de senha com botão para mostrar/ocultar o que foi digitado. */
function CampoSenha({ id, label, ...campo }) {
  const [visivel, setVisivel] = useState(false);

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>

      <div className="campo-senha">
        <input
          id={id}
          className="form-control"
          type={visivel ? 'text' : 'password'}
          {...campo}
        />

        <button
          type="button"
          className="campo-senha__botao"
          onClick={() => setVisivel((atual) => !atual)}
          aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
          aria-pressed={visivel}
          title={visivel ? 'Ocultar senha' : 'Mostrar senha'}
        >
          {visivel ? <FiEyeOff /> : <FiEye />}
        </button>
      </div>
    </div>
  );
}

export default CampoSenha;
