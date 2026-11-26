import { Fragment } from "react";
import { fechaCorta, num, pts } from "@/lib/formato";
import type { Curso, NotasEstudiante } from "@/lib/tipos";
import Asistencia from "./Asistencia";

const Pendiente = () => <span className="pendiente">Pendiente</span>;

export default function Resultado({ curso, notas, onSalir }: { curso: Curso; notas: NotasEstudiante; onSalir: () => void }) {
  const st = curso.estadisticas;
  const aprueba = notas.definitiva >= curso.nota_minima;
  const totalMax = curso.cortes.reduce((s, k) => s + k.max, 0);

  return (
    <>
      <div className="tarjeta">
        <div className="encabezado">
          <div>
            <p className="nombre">{notas.nombre ?? `Código ${notas.codigo}`}</p>
            <div className="sub">
              {notas.nombre ? `Código ${notas.codigo} · ` : ""}{curso.curso} · Grupo {curso.grupo} · {curso.periodo}
            </div>
          </div>
          <div className="final">
            <div className="sub">Definitiva acumulada</div>
            <div className="n">{num(notas.definitiva, 2)}</div>
            <div className={`pildora ${aprueba ? "ok" : "mal"}`}>
              {aprueba ? "Aprobando" : `Por debajo de ${num(curso.nota_minima, 1)}`}
            </div>
          </div>
        </div>

        <div className="cortes">
          {curso.cortes.map((k, i) => {
            const v = notas.cortes[i];
            const prom = st.cortes[i];
            return (
              <div className="corte" key={k.corte}>
                <h3>{k.nombre}</h3>
                <div className="v">
                  {v == null ? <Pendiente /> : pts(v)} <span>/ {k.max} pts</span>
                </div>
                <div className="pista-barra" title={prom == null ? "" : `Promedio del grupo: ${pts(prom)} pts`}>
                  <div className="relleno" style={{ width: `${v == null ? 0 : Math.min(100, (v / k.max) * 100)}%` }} />
                  {prom != null && <div className="marca" style={{ left: `${(prom / k.max) * 100}%` }} />}
                </div>
              </div>
            );
          })}
        </div>
        <div className="leyenda">
          <span><i />Promedio del grupo</span>
          <span>Puntos acumulados: {pts(notas.puntos)} de {totalMax} (nota = puntos ÷ {curso.escala})</span>
        </div>
      </div>

      <div className="tarjeta desplazable">
        <table>
          <thead>
            <tr>
              <th>Actividad</th>
              <th className="num">Peso</th>
              <th className="num">Puntos</th>
              <th className="num">Equiv. 0–5</th>
              <th className="num">Prom. grupo</th>
            </tr>
          </thead>
          <tbody>
            {curso.cortes.map((k) => (
              <Fragment key={k.corte}>
                <tr className="grupo"><td colSpan={5}>{k.nombre}</td></tr>
                {curso.componentes.map((m, i) => {
                  if (m.corte !== k.corte) return null;
                  const v = notas.componentes[i];
                  const prom = st.componentes[i];
                  return (
                    <tr key={i}>
                      <td>
                        {m.nombre}
                        {m.fecha && <div className="tenue fecha">{fechaCorta(m.fecha)}</div>}
                      </td>
                      <td className="num">{m.peso}%</td>
                      <td className="num">{v == null ? <Pendiente /> : <><b>{pts(v)}</b> / {m.max}</>}</td>
                      <td className="num">{v == null ? "—" : num((v / m.max) * 5, 2)}</td>
                      <td className="num tenue">{prom == null ? "—" : pts(prom)}</td>
                    </tr>
                  );
                })}
                {k.nota && <tr><td colSpan={5} className="nota sin-borde">{k.nota}</td></tr>}
              </Fragment>
            ))}
          </tbody>
        </table>
        <p className="nota">{curso.aviso} Promedio del grupo calculado con {st.n} estudiantes.</p>
      </div>

      {curso.sesiones && curso.sesiones.length > 0 && notas.asistencia && (
        <Asistencia curso={curso} estados={notas.asistencia} />
      )}

      <button className="secundario" onClick={onSalir}>← Volver al listado</button>
    </>
  );
}
