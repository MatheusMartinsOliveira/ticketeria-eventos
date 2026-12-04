"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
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
  const [enviando, setEnviando] = useState(false);

  const enviar = async (event) => {
    event.preventDefault();
    setErro("");

    if (email.trim() === "" || senha === "") {
      setErro("Preencha o campo email e senha.");
      return;
    }

    setEnviando(true);
    try {
      const { token, nome, cargo } = await fazerLogin({ email, senha });
      entrar(token, nome, cargo);
      router.replace("/");
    } catch (e) {
      setErro(e.message);
      setEnviando(false);
    }
  };

  return (
    <div className={styles.pagina}>
      <form className={styles.cartao} onSubmit={enviar} noValidate>
        <header className={styles.cabecalho}>
          <span className={styles.etiqueta}>Bem-vindo de volta</span>
          <h1 className={styles.titulo}>Entrar</h1>
          <p className={styles.subtitulo}>
            Acesse sua conta para comprar ingressos e acompanhar seus eventos.
          </p>
        </header>

        <Mensagem tipo="erro">{erro}</Mensagem>

        <Campo
          rotulo="E-mail"
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Campo
          rotulo="Senha"
          id="senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          placeholder="Sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <Botao type="submit" disabled={enviando}>
          {enviando ? "Entrando..." : "Entrar"}
        </Botao>

        <p className={styles.rodape}>
          Não tem conta? <Link href="/cadastro">Cadastre-se</Link>
        </p>
      </form>
    </div>
  );
}
