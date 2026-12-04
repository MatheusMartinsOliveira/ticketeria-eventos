"use client";

import { useEffect, useState } from "react";
import Botao from "@/components/Botao/Botao";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import ModalConfirmacao from "@/components/ModalConfirmacao/ModalConfirmacao";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import { listarUsuarios, alterarCargo, excluirUsuario } from "@/lib/banco";
import styles from "./usuarios.module.css";

function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [aExcluir, setAExcluir] = useState(null);

  useEffect(() => {
    listarUsuarios()
      .then(setUsuarios)
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  const mudarCargo = async (usuario) => {
    const novo = usuario.cargo === "admin" ? "cliente" : "admin";
    setErro("");
    try {
      await alterarCargo(usuario.id, novo);
      setUsuarios((lista) =>
        lista.map((u) => (u.id === usuario.id ? { ...u, cargo: novo } : u)),
      );
    } catch (e) {
      setErro(e.message);
    }
  };

  const excluir = async () => {
    const usuario = aExcluir;
    setAExcluir(null);
    setErro("");
    try {
      await excluirUsuario(usuario.id);
      setUsuarios((lista) => lista.filter((u) => u.id !== usuario.id));
    } catch (e) {
      setErro(e.message);
    }
  };

  if (carregando) return <Carregando />;

  return (
    <>
      <h1>Usuários</h1>
      <Mensagem tipo="erro">{erro}</Mensagem>

      <div className={styles.tabelaWrap}>
        <table className={styles.tabela}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Cargo</th>
              <th>Cadastro</th>
              <th>Ingressos</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id}>
                <td>
                  {u.nome}
                  {u.voce && <span className={styles.voce}>você</span>}
                </td>
                <td>{u.email}</td>
                <td>
                  <span
                    className={
                      u.cargo === "admin" ? styles.admin : styles.cliente
                    }
                  >
                    {u.cargo}
                  </span>
                </td>
                <td>{new Date(u.criadoEm).toLocaleDateString("pt-BR")}</td>
                <td>{u.totalIngressos}</td>
                <td className={styles.acoes}>
                  <Botao
                    variante="secundario"
                    type="button"
                    disabled={u.voce}
                    onClick={() => mudarCargo(u)}
                  >
                    {u.cargo === "admin" ? "Tornar cliente" : "Tornar admin"}
                  </Botao>
                  <Botao
                    variante="perigo"
                    type="button"
                    disabled={u.voce || u.totalIngressos > 0}
                    title={
                      u.totalIngressos > 0
                        ? "Contas com ingressos não podem ser excluídas"
                        : undefined
                    }
                    onClick={() => setAExcluir(u)}
                  >
                    Excluir
                  </Botao>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ModalConfirmacao
        aberto={aExcluir !== null}
        titulo="Excluir conta?"
        aoConfirmar={excluir}
        aoCancelar={() => setAExcluir(null)}
      >
        <p>
          A conta de {aExcluir?.nome} ({aExcluir?.email}) vai ser apagada. Não
          dá para desfazer.
        </p>
      </ModalConfirmacao>
    </>
  );
}

export default function Usuarios() {
  return (
    <RotaProtegida somenteAdmin>
      <ListaUsuarios />
    </RotaProtegida>
  );
}
