"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Campo from "@/components/Campo/Campo";
import Botao from "@/components/Botao/Botao";
import Mensagem from "@/components/Mensagem/Mensagem";
import { entrar } from "@/lib/sessao";
import styles from "./cadastro.module.css";
import { cadastrarUsuario } from "@/lib/banco";

export default function Cadastro() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");

  const enviar = async (event) => {
    event.preventDefault();
    setErro("");

    if (email.trim() === "" || senha === "" || confirmarSenha === "") {
      setErro("Preencha os campos.");
      return;
    }
    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    try {
      const nome = email.split("@")[0];
      await cadastrarUsuario({ nome, email, senha });
      router.replace("/login");
    } catch (e) {
      setErro(e.message);
    }
  };

  return (
    <form className={styles.cadastro} onSubmit={enviar} noValidate>
      <h1>Cadastrar</h1>
      <Mensagem tipo="erro">{erro}</Mensagem>
      <Campo
        rotulo="Nome"
        id="nome"
        type="text"
        value={email.split("@")[0]}
        onChange={(e) => setEmail(e.target.value)}
      ></Campo>

      <Campo
        rotulo="E-mail"
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Campo
        rotulo="Senha"
        id="senha"
        type="password"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />
      <Campo
        rotulo="Confirmar senha"
        id="confirmarSenha"
        type="password"
        value={confirmarSenha}
        onChange={(e) => setConfirmarSenha(e.target.value)}
      ></Campo>
      <Botao type="submit">Entrar</Botao>
    </form>
  );
}
