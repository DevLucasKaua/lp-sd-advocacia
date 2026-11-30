import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/** Formação e registros em régua fina, em segundo plano em relação à marca. */
export function Credenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-canvas py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Titulo id={`${id}-titulo`} titulo={dados.titulo} classeTitulo="max-w-[13ch]" />
        <RevealGroup como="ul" className="border-t border-line" intervalo={0.08}>
          {dados.itens.map((item) => (
            <RevealItem key={item.rotulo} como="li" className="border-b border-line py-6">
              <h3 className="font-display text-h3 text-hi">{item.rotulo}</h3>
              {item.oab || item.atuacao ? (
                <p className="micro mt-2 text-low">
                  {[item.oab, item.atuacao].filter(Boolean).join(" · ")}
                </p>
              ) : null}
              {item.detalhe ? <p className="mt-2 text-mid">{item.detalhe}</p> : null}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
