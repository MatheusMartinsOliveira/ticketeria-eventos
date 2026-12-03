"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Campo from "@/components/Campo/Campo";
import Botao from "@/components/Botao/Botao";
import Mensagem from "@/components/Mensagem/Mensagem";
import { cadastrarUsuario } from "@/lib/banco";
import styles from "./cadastro.module.css";

export default function Cadastro() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  const enviar = async (event) => {
    event.preventDefault();
    setErro("");

    if (
      nome.trim() === "" ||
      email.trim() === "" ||
      senha === "" ||
      confirmarSenha === ""
    ) {
      setErro("Preencha os campos.");
      return;
    }
    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }
    if (senha.length < 6) {
      setErro("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }

    setEnviando(true);
    try {
      await cadastrarUsuario({ nome: nome.trim(), email, senha });
      router.replace("/login");
    } catch (e) {
      setErro(e.message);
      setEnviando(false);
    }
  };

  return (
    <div className={styles.pagina}>
      <form className={styles.cartao} onSubmit={enviar} noValidate>
        <header className={styles.cabecalho}>
          <span className={styles.etiqueta}>Crie sua conta</span>
          <h1 className={styles.titulo}>Cadastrar</h1>
          <p className={styles.subtitulo}>
            Cadastre-se para comprar ingressos e criar seus próprios eventos.
          </p>
        </header>

        <Mensagem tipo="erro">{erro}</Mensagem>

        <Campo
          rotulo="Nome"
          id="nome"
          name="nome"
          type="text"
          autoComplete="name"
          placeholder="Seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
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
          autoComplete="new-password"
          placeholder="Mínimo de 6 caracteres"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <Campo
          rotulo="Confirmar senha"
          id="confirmarSenha"
          name="confirmarSenha"
          type="password"
          autoComplete="new-password"
          placeholder="Repita a senha"
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
        />

        <Botao type="submit" disabled={enviando}>
          {enviando ? "Cadastrando..." : "Criar conta"}
        </Botao>

        <p className={styles.rodape}>
          Já tem conta? <Link href="/login">Entrar</Link>
        </p>
      </form>
    </div>
  );
}
