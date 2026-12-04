"use client";

import { useEffect, useState } from "react";
import Botao from "@/components/Botao/Botao";
import Campo from "@/components/Campo/Campo";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import { criarCategoria, listarCategorias } from "@/lib/banco";
import { useSessao } from "@/lib/sessao";
import styles from "./categorias.module.css";

export default function Categorias() {
  const { usuario } = useSessao();
  const [categorias, setCategorias] = useState([]);
  const [nome, setNome] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  useEffect(() => {
    listarCategorias()
      .then(setCategorias)
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  const cadastrar = async (event) => {
    event.preventDefault();
    setErro("");
    setSucesso("");

    if (!nome.trim()) {
      setErro("Informe o nome da categoria.");
      return;
    }

    setEnviando(true);
    try {
      const categoria = await criarCategoria({ nome });
      setCategorias((atuais) => [...atuais, categoria]);
      setNome("");
      setSucesso("Categoria cadastrada com sucesso.");
    } catch (e) {
      setErro(e.message);
    } finally {
      setEnviando(false);
    }
  };

  if (carregando) return <Carregando texto="Carregando categorias..." />;

  return (
    <div className={styles.pagina}>
      <header className={styles.cabecalho}>
        <div>
          <span className={styles.etiqueta}>Organização</span>
          <h1>Categorias</h1>
        </div>
        <span className={styles.total}>{categorias.length}</span>
      </header>

      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
      {sucesso && <Mensagem tipo="sucesso">{sucesso}</Mensagem>}

      {usuario?.cargo === "admin" && (
        <form className={styles.formulario} onSubmit={cadastrar}>
          <Campo
            rotulo="Nova categoria"
            id="categoria"
            name="categoria"
            type="text"
            placeholder="Ex.: Música"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <Botao type="submit" disabled={enviando}>
            {enviando ? "Cadastrando..." : "Cadastrar categoria"}
          </Botao>
        </form>
      )}

      {categorias.length === 0 ? (
        <Mensagem>Nenhuma categoria cadastrada.</Mensagem>
      ) : (
        <ul className={styles.grade}>
          {categorias.map((categoria) => (
            <li key={categoria.id} className={styles.card}>
              <span className={styles.marcador} />
              <span>{categoria.nome}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
