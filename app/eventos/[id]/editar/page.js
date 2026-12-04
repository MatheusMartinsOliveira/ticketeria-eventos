"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import FormEvento from "@/components/FormEvento/FormEvento";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import Mensagem from "@/components/Mensagem/Mensagem";
import { buscarEvento, atualizarEvento, listarCategorias } from "@/lib/banco";

export default function EditarEvento() {
  const { id } = useParams();
  const router = useRouter();
  const [evento, setEvento] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    Promise.all([buscarEvento(id), listarCategorias()])
      .then(([ev, cats]) => {
        setEvento(ev);
        setCategorias(cats);
      })
      .catch(() => setEvento(null))
      .finally(() => setCarregando(false));
  }, [id]);

  const salvar = async (dados) => {
    await atualizarEvento(id, dados);
    router.push(`/eventos/${id}`);
  };

  return (
    <RotaProtegida somenteAdmin>
      <h1>Editar evento</h1>
      {carregando ? (
        <p>Carregando...</p>
      ) : evento ? (
        <FormEvento
          categorias={categorias}
          eventoInicial={evento}
          aoSalvar={salvar}
        />
      ) : (
        <Mensagem tipo="erro">Evento não encontrado.</Mensagem>
      )}
    </RotaProtegida>
  );
}
