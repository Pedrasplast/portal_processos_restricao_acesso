import { useState } from 'react';
import { FiArrowLeft, FiCheckCircle, FiMail } from 'react-icons/fi';
import { Link } from 'react-router-dom';

import { pedirRedefinicaoSenha } from '../../services/authService';

import '../Login/Login.css';

function EsqueciSenha() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');
  const [enviado, setEnviado] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErro('');
    setLoading(true);

    try {
      await pedirRedefinicaoSenha(email);
      setEnviado(true);
    } catch (error) {
      const mensagem = String(error?.message || '').toLowerCase();
      setErro(
        mensagem.includes('rate limit') || mensagem.includes('too many')
          ? 'Muitas tentativas. Aguarde alguns minutos e tente novamente.'
          : 'Não foi possível enviar o e-mail agora. Tente novamente.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <img src="/Logo_Pedrasplast.png" alt="Pedrasplast" className="login-logo" />

        <h1>Esqueci minha senha</h1>

        <p>Informe o e-mail da sua conta. Se ele estiver cadastrado, enviaremos um link para criar uma senha nova.</p>

        {enviado && (
          <div className="login-sucesso" role="status">
            <FiCheckCircle /> Se o e-mail estiver cadastrado, o link já foi enviado. Confira também a caixa de spam.
          </div>
        )}

        {erro && (
          <div className="login-error" role="alert">
            {erro}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="esqueci-email">E-mail</label>
          <input
            id="esqueci-email"
            className="form-control"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            placeholder="seu-email@dominio.com"
            disabled={loading}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary login-full" disabled={loading}>
          {loading ? <span className="login-botao-spinner" aria-hidden="true" /> : <FiMail />}
          {loading ? 'Enviando...' : enviado ? 'Enviar de novo' : 'Enviar link'}
        </button>

        <Link to="/login" className="btn btn-secondary login-full">
          <FiArrowLeft />
          Voltar para o login
        </Link>
      </form>
    </div>
  );
}

export default EsqueciSenha;
