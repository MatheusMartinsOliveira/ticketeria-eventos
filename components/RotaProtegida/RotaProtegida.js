"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSessao } from "@/lib/sessao";
import Carregando from "@/components/Carregando/Carregando";

export default function RotaProtegida({ children, somenteAdmin = false }) {
  const { carregando, usuario } = useSessao();
  const router = useRouter();
  const semPermissao = somenteAdmin && usuario?.cargo !== "admin";

  useEffect(() => {
    if (carregando) return;
    if (!usuario) router.replace("/login");
    else if (semPermissao) router.replace("/");
  }, [carregando, usuario, semPermissao, router]);

  if (carregando || !usuario || semPermissao)
    return <Carregando texto="Verificando login..." />;
  return children;
}
