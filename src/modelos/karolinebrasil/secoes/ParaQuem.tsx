import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { BotaoCta } from "../ui/BotaoCta";
import { Etiqueta } from "../ui/Etiqueta";
import { rotuloDaSecao } from "../ui/rotulo";
import { Selo } from "../ui/Selo";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * Situações atendidas nos cartões da FAQ da origem: fundo quase branco com
 * sombra curta, o primeiro na tinta creme, título em Prata na cor de apoio
 * escura e o selo como marcador.
 */
export function ParaQuem({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-24">
      <Reveal className="gutter text-center">
        <Etiqueta>{rotuloDaSecao(id, "Para quem")}</Etiqueta>
        <h2 id={`${id}-titulo`} className="mx-auto mt-7 max-w-[24ch] text-h2 text-hi">
          {dados.titulo}
        </h2>
      </Reveal>
      <RevealGroup
        como="ul"
        className="gutter mx-auto mt-14 grid max-w-[1080px] grid-cols-1 gap-4 md:grid-cols-2"
      >
        {dados.situacoes.map((s, i) => (
          <RevealItem
            key={s.titulo}
            como="li"
            className={`flex gap-5 rounded-lg px-6 py-7 ${
              i === 0
                ? "bg-(--kb-creme-tinta)"
                : "bg-panel shadow-[0_10px_25px_-20px_rgba(0,0,0,0.35)]"
            }`}
          >
            <Selo className="mt-1.5 h-6 w-9 shrink-0 text-(--kb-destaque)" />
            <div>
              <h3 className="text-[1.35rem] leading-snug text-(--kb-destaque-escuro)">
                {s.titulo}
              </h3>
              <p className="mt-2 text-body text-mid">{s.apoio}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
      <Reveal className="gutter mt-12 flex justify-center">
        <BotaoCta href={linkDoCta(dados.cta)} className="w-full max-w-sm">
          {dados.cta.rotulo}
        </BotaoCta>
      </Reveal>
    </section>
  );
}
