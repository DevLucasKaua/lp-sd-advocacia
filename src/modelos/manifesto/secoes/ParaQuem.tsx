import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * Situações em lista de impacto: cada uma é uma linha inteira com o título
 * na display; ao passar o ponteiro, uma barra do acento atravessa a linha
 * por trás (só transform) e o título avança.
 */
export function ParaQuem({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative border-t border-line bg-canvas py-20 sm:py-28"
    >
      <div className="gutter mx-auto grid max-w-[1680px] gap-6 lg:grid-cols-[1fr_2fr]">
        {dados.eyebrow ? <Rotulo>{dados.eyebrow}</Rotulo> : <span aria-hidden />}
        <div>
          <h2 id={`${id}-titulo`} className="mf-titulo">
            <Palavras texto={dados.titulo} />
          </h2>
          {dados.introducao ? (
            <p className="mt-8 max-w-[52ch] text-lead text-mid">{dados.introducao}</p>
          ) : null}
        </div>
      </div>

      <RevealGroup como="ul" className="mt-16 border-b border-line sm:mt-20" intervalo={0.06}>
        {dados.situacoes.map((s, i) => (
          <RevealItem
            key={s.titulo}
            como="li"
            className="group relative isolate overflow-hidden border-t border-line"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-left scale-x-0 bg-panel transition-transform duration-700 ease-dvsy group-hover:scale-x-100"
            />
            <div className="gutter mx-auto grid max-w-[1680px] gap-x-10 gap-y-3 py-8 lg:grid-cols-[1fr_2fr] lg:items-baseline lg:py-10">
              <span className="mf-tecnico text-low">
                {String(i + 1).padStart(2, "0")}
                {s.rotulo ? (
                  <span className="ml-4 text-[color:var(--mf-apoio)]">{s.rotulo}</span>
                ) : null}
              </span>
              <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr] lg:items-baseline lg:gap-10">
                <h3 className="mf-display text-[clamp(1.8rem,1.1rem+2.2vw,3.4rem)] text-hi transition-transform duration-700 ease-dvsy lg:group-hover:translate-x-3">
                  {s.titulo}
                </h3>
                <p className="text-mid">{s.apoio}</p>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>

      <div className="gutter mx-auto mt-14 grid max-w-[1680px] gap-8 lg:grid-cols-[1fr_2fr]">
        <span aria-hidden />
        <Reveal>
          {dados.fechamento ? (
            <p className="max-w-[52ch] text-lead text-hi">{dados.fechamento}</p>
          ) : null}
          <Botao href={linkDoCta(dados.cta)} className={dados.fechamento ? "mt-8" : ""}>
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
