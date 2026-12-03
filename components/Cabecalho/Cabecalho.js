"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSessao, sair } from "@/lib/sessao";
import styles from "./Cabecalho.module.css";

const LINKS = [
  { href: "/", texto: "Eventos" },
  { href: "/eventos/novo", texto: "Novo evento" },
  { href: "/categorias", texto: "Categorias" },
];

export default function Cabecalho() {
  const caminho = usePathname();
  const router = useRouter();
  const { usuario } = useSessao();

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
        {LINKS.map((link) => (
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
            @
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
