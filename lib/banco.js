import { api } from "@/lib/api";
import { pegarToken } from "@/lib/sessao";

function erro(status, mensagem) {
  const e = new Error(mensagem);
  e.status = status;
  return e;
}

function token() {
  const t = pegarToken();
  if (!t) throw erro(401, "Faça o login para continuar.");
  return t;
}

function paraCampoLocal(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

function converterEvento(e) {
  return {
    id: e.id,
    nome: e.titulo,
    data_hora: paraCampoLocal(e.dataHora),
    local: e.local ?? "",
    preco: Number(e.preco),
    descricao: e.descricao ?? "",
    capacidade: e.capacidade,
    categoria_id: e.categoriaId,
    categoria: e.categoria?.nome ?? "",
    status: e.status,
  };
}

function converterIngresso(i) {
  return {
    id: i.id,
    evento_id: i.eventoId,
    usuario_id: i.usuarioId,
    preco: Number(i.preco),
    comprado_em: i.criadoEm,
    ...(i.evento && { evento: converterEvento(i.evento) }),
  };
}

function montarEvento(dados) {
  if (!dados.nome || dados.nome.trim() === "")
    throw erro(400, "O nome é obrigatório.");
  if (!dados.categoria_id) throw erro(400, "A categoria é obrigatória.");
  if (!dados.local) throw erro(400, "O local é obrigatório.");
  if (!dados.capacidade) throw erro(400, "A capacidade é obrigatória.");

  let dataHora;
  if (dados.data_hora) {
    const data = new Date(dados.data_hora);
    if (Number.isNaN(data.getTime())) throw erro(400, "Data e hora inválidas.");
    dataHora = data.toISOString();
  }

  return {
    titulo: dados.nome.trim(),
    dataHora,
    local: dados.local,
    preco: Number(dados.preco) || 0,
    descricao: (dados.descricao || "").trim(),
    capacidade: Number(dados.capacidade),
    categoriaId: Number(dados.categoria_id),
  };
}

export async function listarCategorias() {
  return api("/api/categorias");
}

export async function criarCategoria({ nome }) {
  if (!nome || nome.trim() === "")
    throw erro(400, "O nome da categoria é obrigatório.");
  return api("/api/categorias", {
    metodo: "POST",
    corpo: { nome: nome.trim() },
    token: token(),
  });
}

export async function listarEventos() {
  const eventos = await api("/api/eventos");
  return eventos.map(converterEvento);
}

export async function buscarEvento(id) {
  return converterEvento(await api(`/api/eventos/${id}`));
}

export async function criarEvento(dados) {
  const t = token();
  const evento = await api("/api/eventos", {
    metodo: "POST",
    corpo: montarEvento(dados),
    token: t,
  });
  return converterEvento(evento);
}

export async function atualizarEvento(id, dados) {
  const t = token();
  const evento = await api(`/api/eventos/${id}`, {
    metodo: "PUT",
    corpo: montarEvento(dados),
    token: t,
  });
  return converterEvento(evento);
}

export async function excluirEvento(id) {
  await api(`/api/eventos/${id}`, { metodo: "DELETE", token: token() });
}

export async function cadastrarUsuario({ nome, email, senha }) {
  if (!nome || !email || !senha)
    throw erro(400, "Preencha nome, e-mail e senha.");
  try {
    return await api("/api/auth/cadastro", {
      metodo: "POST",
      corpo: { nome: nome.trim(), email: email.trim().toLowerCase(), senha },
    });
  } catch (e) {
    if (e.status === 409) throw erro(409, "Este email já está cadastrado");
    throw e;
  }
}

export async function fazerLogin({ email, senha }) {
  if (!email || !senha) throw erro(400, "Preencha email e senha.");
  const dados = await api("/api/auth/login", {
    metodo: "POST",
    corpo: { email: email.trim().toLowerCase(), senha },
  });
  return {
    token: dados.token,
    nome: dados.usuario.nome,
    cargo: dados.usuario.cargo,
  };
}

export async function comprarIngresso(eventoId) {
  const ingresso = await api(`/api/eventos/${eventoId}/ingressos`, {
    metodo: "POST",
    token: token(),
  });
  return converterIngresso(ingresso);
}

export async function ingressosRestantes(eventoId) {
  const dados = await api(`/api/eventos/${eventoId}/ingressos/restantes`);
  return dados.restantes;
}

export async function listarMeusIngressos() {
  const ingressos = await api("/api/ingressos/meus", { token: token() });
  return ingressos.map(converterIngresso);
}

export async function listarUsuarios() {
  return api("/api/usuarios", { token: token() });
}

export async function alterarCargo(id, cargo) {
  return api(`/api/usuarios/${id}/cargo`, {
    metodo: "PATCH",
    corpo: { cargo },
    token: token(),
  });
}

export async function excluirUsuario(id) {
  await api(`/api/usuarios/${id}`, { metodo: "DELETE", token: token() });
}
