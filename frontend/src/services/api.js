const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

export async function registrarUsuario({ nome, email, handle, senha }) {
  const res = await fetch(`${API_URL}/usuarios/criarUsuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, handle, senha }),
  });

  const dados = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(dados.erro || "Erro ao registrar");
  }

  return dados;
}

export async function loginUsuario({ identificador, senha }) {
  const res = await fetch(`${API_URL}/usuarios/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ identificador, senha }),
  });

  const dados = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(dados.erro || "Erro ao fazer login");
  }

  return dados;
}