export function formatarData(texto) {
  if (!texto) return "";
  if (texto.includes("T")) {
    return new Date(texto).toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
  }
  return texto;
}

export function formatarPreco(preco) {
  return Number(preco) > 0 ? `R$${Number(preco).toFixed(2)}` : "Grátis";
}

export function eventoEncerrado(texto) {
  return !!texto && texto.includes("T") && new Date(texto) < new Date();
}
