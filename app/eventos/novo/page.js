"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import FormEvento from "@/components/FormEvento/FormEvento";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import Mensagem from "@/components/Mensagem/Mensagem";
import Carregando from "@/components/Carregando/Carregando";
import { criarEvento, listarCategorias } from "@/lib/banco";

export default function NovoEvento() {
  const router = useRouter();
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    listarCategorias()
      .then(setCategorias)
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  const salvar = async (dados) => {
    await criarEvento(dados);
    router.push("/");
  };

  return (
    <RotaProtegida somenteAdmin>
      <h1>Novo evento</h1>
      {carregando ? (
        <Carregando texto="Carregando categorias..." />
      ) : erro ? (
        <Mensagem tipo="erro">{erro}</Mensagem>
      ) : (
        <FormEvento categorias={categorias} aoSalvar={salvar} />
      )}
    </RotaProtegida>
  );
}
