"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSessao, sair } from "@/lib/sessao";
import styles from "./Cabecalho.module.css";

const LINKS = [
  { href: "/", texto: "Eventos" },
  { href: "/meus-ingressos", texto: "Meus ingressos", logado: true },
  { href: "/eventos/novo", texto: "Novo evento", admin: true },
  { href: "/categorias", texto: "Categorias", admin: true },
  { href: "/usuarios", texto: "Usuários", admin: true },
];

export default function Cabecalho() {
  const caminho = usePathname();
  const router = useRouter();
  const { usuario } = useSessao();
  const ehAdmin = usuario?.cargo === "admin";

  const visiveis = LINKS.filter((link) => {
    if (link.admin) return ehAdmin;
    if (link.logado) return Boolean(usuario);
    return true;
  });

  const fazerLogout = () => {
    sair();
    router.push("/");
  };

  return (
    <header className={styles.cabecalho}>
      <Link href="/" className={styles.marca}>
        EventFlow
      </Link>
      <nav className={styles.menu}>
        {visiveis.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={caminho === link.href ? styles.ativo : styles.link}
          >
            {link.texto}
          </Link>
        ))}
        {usuario ? (
          <>
            <span className={styles.link}>Olá, {usuario.nome}</span>
            <button
              type="button"
              className="botao-secundario"
              onClick={fazerLogout}
            >
              Sair
            </button>
          </>
        ) : (
          <Link href="/login" className={styles.link}>
            Entrar
          </Link>
        )}
      </nav>
    </header>
  );
}
