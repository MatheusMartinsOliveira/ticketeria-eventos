const API = process.env.NEXT_PUBLIC_API_URL;

export async function api(caminho, { metodo = "GET", corpo, token } = {}) {
  let res;
  try {
    res = await fetch(`${API}${caminho}`, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
  } catch {
    const e = new Error("Não foi possível conectar ao servidor.");
    e.status = 0;
    throw e;
  }

  const dados = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    const e = new Error(dados?.erro || "Erro na requisição.");
    e.status = res.status;
    e.detalhes = dados?.detalhes;
    throw e;
  }
  return dados;
}
