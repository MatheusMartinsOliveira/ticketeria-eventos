"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Botao from "@/components/Botao/Botao";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import ModalConfirmacao from "@/components/ModalConfirmacao/ModalConfirmacao";
import {
  buscarEvento,
  excluirEvento,
  comprarIngresso,
  ingressosRestantes,
} from "@/lib/banco";
import { useSessao } from "@/lib/sessao";
import { formatarData, formatarPreco, eventoEncerrado } from "@/lib/formatar";
import styles from "./detalhe.module.css";

export default function DetalheEvento() {
  const { id } = useParams();
  const router = useRouter();
  const { usuario } = useSessao();
  const [evento, setEvento] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [confirmando, setConfirmando] = useState(false);
  const [restantes, setRestantes] = useState(null);
  const [comprando, setComprando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    Promise.all([buscarEvento(id), ingressosRestantes(id)])
      .then(([ev, qtd]) => {
        setEvento(ev);
        setRestantes(qtd);
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, [id]);

  const excluir = async () => {
    setConfirmando(false);
    try {
      await excluirEvento(id);
      router.push("/");
    } catch (e) {
      setErro(e.message);
    }
  };

  const comprar = async () => {
    setComprando(true);
    setMensagem("");
    try {
      await comprarIngresso(id);
      setRestantes(await ingressosRestantes(id));
      setMensagem("Ingresso comprado com sucesso!");
    } catch (e) {
      if (e.status === 401) {
        router.push("/login");
        return;
      }
      setMensagem(e.message);
    } finally {
      setComprando(false);
    }
  };

  if (carregando) return <Carregando />;
  if (!evento) {
    return (
      <>
        <Mensagem tipo="erro">{erro}</Mensagem>
        <Link href="/">Voltar para a lista de eventos</Link>
      </>
    );
  }

  // só aqui o evento já existe, então as contas ficam seguras
  const vendidos = restantes !== null ? evento.capacidade - restantes : 0;
  const percentual = Math.min(
    Math.round((vendidos / evento.capacidade) * 100),
    100,
  );
  const esgotado = restantes === 0;
  const encerrado = eventoEncerrado(evento.data_hora);

  return (
    <article className={styles.detalhe}>
      <Mensagem tipo="erro">{erro}</Mensagem>

      <div className={styles.topo}>
        <span className={styles.categoria}>{evento.categoria}</span>
        {encerrado && <span className={styles.selo}>Encerrado</span>}
        {esgotado && !encerrado && (
          <span className={styles.selo}>Esgotado</span>
        )}
      </div>

      <h1>{evento.nome}</h1>

      {evento.descricao && (
        <p className={styles.descricao}>{evento.descricao}</p>
      )}

      <dl className={styles.infos}>
        <div>
          <dt>Data e hora</dt>
          <dd>{formatarData(evento.data_hora)}</dd>
        </div>
        <div>
          <dt>Local</dt>
          <dd>{evento.local}</dd>
        </div>
        <div>
          <dt>Preço</dt>
          <dd>{formatarPreco(evento.preco)}</dd>
        </div>
      </dl>

      {restantes !== null && (
        <div className={styles.progresso}>
          <div className={styles.barra}>
            <div
              className={styles.preenchido}
              style={{ width: `${percentual}%` }}
            />
          </div>
          <p>
            {vendidos} de {evento.capacidade} ingressos vendidos · {restantes}{" "}
            restantes
          </p>
        </div>
      )}

      <div className={styles.acoes}>
        <Botao
          variante="secundario"
          type="button"
          onClick={() => router.back()}
        >
          ← Voltar
        </Botao>
        {usuario && (
          <>
            <Link
              href={`/eventos/${evento.id}/editar`}
              className={styles.editar}
            >
              Editar
            </Link>
            <Botao
              variante="perigo"
              type="button"
              onClick={() => setConfirmando(true)}
            >
              Excluir
            </Botao>
          </>
        )}
        <Botao
          variante="principal"
          type="button"
          onClick={comprar}
          disabled={comprando || esgotado || encerrado}
        >
          {encerrado
            ? "Encerrado"
            : esgotado
              ? "Esgotado"
              : comprando
                ? "Comprando..."
                : "Comprar"}
        </Botao>
      </div>

      <Mensagem>{mensagem}</Mensagem>

      <ModalConfirmacao
        aberto={confirmando}
        titulo="Excluir evento?"
        aoConfirmar={excluir}
        aoCancelar={() => setConfirmando(false)}
      >
        <p>{evento.nome} vai ser apagado. Não dá para desfazer.</p>
      </ModalConfirmacao>
    </article>
  );
}
