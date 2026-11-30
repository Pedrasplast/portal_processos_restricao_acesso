import { supabase } from '../lib/supabase';

export async function loginComSenha(email, senha) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password: senha,
  });

  if (error) throw error;
  return data.user;
}

export async function sair() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function obterPerfil(userId) {
  if (!userId) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('id, regra, nome')
    .eq('id', userId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function cadastrarConta({
  nome,
  email,
  senha,
  convite = null,
}) {
  const { data, error } =
    await supabase.auth.signUp({
      email: email.trim().toLowerCase(),

      password: senha,

      options: {
        data: {
          nome: nome.trim(),
          ...(convite ? { convite } : {}),
        },
      },
    });

  if (error) {
    throw error;
  }

  return {
    user: data.user,
    session: data.session,
  };
}

/* Envia o e-mail de redefinição; o link leva para /redefinir-senha. */
export async function pedirRedefinicaoSenha(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(
    email.trim().toLowerCase(),
    { redirectTo: `${window.location.origin}/redefinir-senha` },
  );

  if (error) throw error;
}

/* Grava a nova senha da sessão de recuperação aberta pelo link do e-mail. */
export async function redefinirSenha(novaSenha) {
  const { error } = await supabase.auth.updateUser({ password: novaSenha });
  if (error) throw error;
}
