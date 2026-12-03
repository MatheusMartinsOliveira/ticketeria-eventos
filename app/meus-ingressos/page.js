"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import { listarMeusIngressos } from "@/lib/banco";
import styles from "./meus-ingressos.module.css";

function formatarData(texto) {
  if (!texto) return "";
  if (texto.includes("T")) {
    return new Date(texto).toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
  }
  return texto;
}

export default function MeusIngressos() {
  const [ingressos, setIngressos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    listarMeusIngressos()
      .then(setIngressos)
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <RotaProtegida>
      <h1>Meus ingressos</h1>
      <Mensagem tipo="erro">{erro}</Mensagem>

      {carregando ? (
        <Carregando />
      ) : ingressos.length === 0 ? (
        <p>
          Você ainda não comprou nenhum ingresso.{" "}
          <Link href="/">Ver eventos</Link>
        </p>
      ) : (
        <ul className={styles.lista}>
          {ingressos.map((ing) => (
            <li key={ing.id} className={styles.cartao}>
              {ing.evento ? (
                <>
                  <h2>
                    <Link href={`/eventos/${ing.evento.id}`}>
                      {ing.evento.nome}
                    </Link>
                  </h2>
                  <p>
                    {formatarData(ing.evento.data_hora)} · {ing.evento.local}
                  </p>
                </>
              ) : (
                <h2>Evento removido</h2>
              )}
              <p className={styles.detalhe}>
                {ing.preco > 0 ? `R$${ing.preco}` : "Grátis"} · Comprado em{" "}
                {new Date(ing.comprado_em).toLocaleDateString("pt-BR")}
              </p>
              <p className={styles.codigo}>Ingresso nº {ing.id}</p>
            </li>
          ))}
        </ul>
      )}
    </RotaProtegida>
  );
}
