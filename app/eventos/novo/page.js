"use client";

import { useRouter } from "next/navigation";
import FormEvento from "@/components/FormEvento/FormEvento";
import { categorias } from "@/dados/exemplo";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import { criarEvento } from "@/lib/banco";

export default function NovoEvento() {
  const router = useRouter();

  const salvar = async (dados) => {
    await criarEvento(dados);
    router.push("/");
  };

  return (
    <RotaProtegida>
      <h1>Novo evento</h1>
      <FormEvento categorias={categorias} aoSalvar={salvar} />
    </RotaProtegida>
  );
}
