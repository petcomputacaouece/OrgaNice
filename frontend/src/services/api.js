const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

export async function registrarUsuario({ nome, email, handle, senha, codigoGrupo }) {
  const res = await fetch(`${API_URL}/usuarios/criarUsuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, handle, senha, codigo_grupo: codigoGrupo }),
  });

  const dados = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(dados.erro || "Erro ao registrar");
  }

  return dados;
}

export async function registrarGrupo({ nome, usuario_id }) {
  const res = await fetch(`${API_URL}/grupos/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, usuario_id }),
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

export async function criarComissao(dados) {
  const response = await fetch(`${API_URL}/comissoes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.erro || "Erro ao criar comissão");
  return data;
}

export async function criarAtividade(dados) {
  const response = await fetch(`${API_URL}/atividades`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.erro || "Erro ao criar atividade");
  return data;
}

export async function listarMembros() {
  const res = await fetch(`${API_URL}/usuarios/membros`);
  const dados = await res.json().catch(() => []);
  if (!res.ok) throw new Error(dados.erro || "Erro ao listar membros");
  return dados;
}

export async function listarComissoes() {
  const res = await fetch(`${API_URL}/comissoes`);
  const dados = await res.json().catch(() => []);
  if (!res.ok) throw new Error(dados.erro || "Erro ao listar comissões");
  return dados;
}

export async function listarAtividades() {
  const res = await fetch(`${API_URL}/atividades`);
  const dados = await res.json().catch(() => []);
  if (!res.ok) throw new Error(dados.erro || "Erro ao listar atividades");
  return dados;
}

export async function vincularMembro(usuario_id, comissao_id, atividades_ids) {
  const res = await fetch(`${API_URL}/usuarios/vincular`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario_id, comissao_id, atividades_ids }),
  });

  const dados = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(dados.erro || "Erro ao vincular comissão e atividades");
  }

  return dados;
}