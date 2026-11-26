"use client";

import { useEffect, useState, type FormEvent } from "react";
import { consultar } from "@/lib/cifrado";
import type { Curso, CursoIndice, NotasEstudiante } from "@/lib/tipos";
import Resultado from "./Resultado";

export default function Consulta() {
  const [cursos, setCursos] = useState<CursoIndice[]>([]);
  const [curso, setCurso] = useState<Curso | null>(null);
  const [codigo, setCodigo] = useState("");
  const [clave, setClave] = useState("");
  const [notas, setNotas] = useState<NotasEstudiante | null>(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function cargarCurso(c: CursoIndice) {
    setCurso(null);
    const r = await fetch(`/${c.archivo.replace(/^\/+/, "")}`, { cache: "no-store" });
    setCurso(await r.json());
  }

  useEffect(() => {
    fetch("/data/cursos.json", { cache: "no-store" })
      .then((r) => r.json())
      .then((lista: CursoIndice[]) => {
        setCursos(lista);
        if (lista.length) return cargarCurso(lista[0]);
      })
      .catch(() => setError("No se pudieron cargar los datos del curso."));
  }, []);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (!curso) return;
    setError("");
    setCargando(true);
    const r = await consultar(curso, codigo, clave);
    setCargando(false);
    if (r) setNotas(r);
    else setError("Código o clave incorrectos. Revisa los datos e intenta de nuevo.");
  }

  function salir() {
    setNotas(null);
    setClave("");
  }

  return (
    <>
      <main className="ancho contenido">
        {notas && curso ? (
          <Resultado curso={curso} notas={notas} onSalir={salir} />
        ) : (
          <section className="tarjeta">
            <form className="rejilla" onSubmit={enviar} autoComplete="off">
              {cursos.length > 1 && (
                <div className="completa">
                  <label htmlFor="curso">Curso</label>
                  <select id="curso" onChange={(e) => cargarCurso(cursos[+e.target.value])}>
                    {cursos.map((c, i) => (
                      <option key={c.id} value={i}>
                        {c.titulo}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label htmlFor="codigo">Código estudiantil</label>
                <input id="codigo" inputMode="numeric" placeholder="Ej.: 2022119033" required
                  value={codigo} onChange={(e) => setCodigo(e.target.value)} />
              </div>
              <div>
                <label htmlFor="clave">Clave personal</label>
                <input id="clave" type="password" placeholder="8 caracteres" required autoCapitalize="characters"
                  value={clave} onChange={(e) => setClave(e.target.value)} />
              </div>
              <div className="completa">
                <button type="submit" disabled={cargando || !curso}>
                  {cargando ? "Verificando…" : "Consultar"}
                </button>
              </div>
            </form>
            <div className="mensaje" role="alert">{error}</div>
            <p className="pista">
              La clave personal la entrega el profesor. Tus notas viajan cifradas y solo se descifran en tu navegador
              con tu código y tu clave.
            </p>
          </section>
        )}
      </main>
      {curso && (
        <footer className="ancho pie">
          {curso.curso} · {curso.programa} · Grupo {curso.grupo} · {curso.periodo} · Prof. {curso.profesor}.
          Actualizado: {curso.actualizado}. {curso.aviso}
        </footer>
      )}
    </>
  );
}
