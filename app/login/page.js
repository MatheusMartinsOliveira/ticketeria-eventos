"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Campo from "@/components/Campo/Campo";
import Botao from "@/components/Botao/Botao";
import Mensagem from "@/components/Mensagem/Mensagem";
import { entrar } from "@/lib/sessao";
import { fazerLogin } from "@/lib/banco";
import styles from "./login.module.css";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const enviar = async (event) => {
    event.preventDefault();
    setErro("");

    if (email.trim() === "" || senha === "") {
      setErro("Preencha o campo email e senha.");
      return;
    }

    try {
      const { token, nome } = await fazerLogin({ email, senha });
      entrar(token, nome);
      router.replace("/");
    } catch (e) {
      setErro(e.message);
    }
  };

  return (
    <form className={styles.login} onSubmit={enviar} noValidate>
      <h1>Entrar</h1>
      <Mensagem tipo="erro">{erro}</Mensagem>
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
      <Botao type="submit">Entrar</Botao>
    </form>
  );
}
