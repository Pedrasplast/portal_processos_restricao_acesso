import { useEffect, useState } from 'react';
import { FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

import CampoSenha from '../../components/ui/CampoSenha';
import { supabase } from '../../lib/supabase';
import { redefinirSenha, sair } from '../../services/authService';

import '../Login/Login.css';

function RedefinirSenha() {
  const navigate = useNavigate();
  const [situacao, setSituacao] = useState('verificando');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  /* O link do e-mail abre uma sessão de recuperação; sem ela, o link é inválido. */
  useEffect(() => {
    let ativo = true;

    const { data } = supabase.auth.onAuthStateChange((evento, sessao) => {
      if (ativo && (evento === 'PASSWORD_RECOVERY' || (evento === 'SIGNED_IN' && sessao))) {
        setSituacao('pronto');
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (ativo) setSituacao((atual) => (session ? 'pronto' : atual === 'pronto' ? atual : 'invalido'));
    });

    return () => {
      ativo = false;
      data.subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setErro('');

    if (senha.length < 6) {
      setErro('A senha deve possuir pelo menos 6 caracteres.');
      return;
    }

    if (senha !== confirmar) {
      setErro('As senhas informadas não são iguais.');
      return;
    }

    setLoading(true);

    try {
      await redefinirSenha(senha);
      await sair();
      navigate('/login', {
        replace: true,
        state: { aviso: 'Senha alterada. Entre com seu e-mail e a senha nova.' },
      });
    } catch (error) {
      const mensagem = String(error?.message || '').toLowerCase();
      setErro(
        mensagem.includes('same')
          ? 'A senha nova precisa ser diferente da anterior.'
          : 'Não foi possível alterar a senha. Peça um novo link e tente de novo.',
      );
    } finally {
      setLoading(false);
    }
  }

  if (situacao === 'verificando') return null;

  if (situacao === 'invalido') {
    return (
      <div className="login-page">
        <section className="login-card">
          <img src="/Logo_Pedrasplast.png" alt="Pedrasplast" className="login-logo" />
          <h1>Link inválido ou expirado</h1>
          <p>Peça um novo link para criar sua senha nova.</p>
          <Link to="/esqueci-senha" className="btn btn-primary login-full">
            Pedir novo link
          </Link>
          <Link to="/login" className="btn btn-secondary login-full">
            <FiArrowLeft />
            Voltar para o login
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <img src="/Logo_Pedrasplast.png" alt="Pedrasplast" className="login-logo" />

        <h1>Criar senha nova</h1>

        <p>Escolha a senha nova da sua conta.</p>

        {erro && (
          <div className="login-error" role="alert">
            {erro}
          </div>
        )}

        <CampoSenha
          id="redefinir-senha"
          label="Senha nova"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
          placeholder="Mínimo 6 caracteres"
          autoComplete="new-password"
          disabled={loading}
          required
        />

        <CampoSenha
          id="redefinir-confirmar"
          label="Confirmar senha"
          value={confirmar}
          onChange={(event) => setConfirmar(event.target.value)}
          placeholder="Repita a senha nova"
          autoComplete="new-password"
          disabled={loading}
          required
        />

        <button type="submit" className="btn btn-primary login-full" disabled={loading}>
          {loading ? <span className="login-botao-spinner" aria-hidden="true" /> : <FiCheckCircle />}
          {loading ? 'Salvando...' : 'Salvar senha nova'}
        </button>
      </form>
    </div>
  );
}

export default RedefinirSenha;
