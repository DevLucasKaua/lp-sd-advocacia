import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cartao } from "@/ui/Cartao";
import { Reveal } from "@/ui/Reveal";
import { FotosMagneticas } from "../ui/FotosMagneticas";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * Cartão branco largo: fotos magnéticas à esquerda (retrato e a primeira
 * cena de apoio), título, texto e assinatura em itálico à direita. O OAB
 * entra aqui, em mono.
 */
export function Sobre({ id, dados }: Props) {
  const { advogado } = conteudo.escritorio;
  const { retrato, apoio } = conteudo.imagens;
  const fotos = apoio[0] ? [retrato, apoio[0]] : [retrato];
  return (
    <Secao id={id} largo>
      <Reveal>
        <Cartao estatico className="nd-cartao">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <FotosMagneticas
              imagens={fotos}
              className="aspect-[4/5] w-full lg:col-span-6 lg:aspect-auto lg:min-h-[480px]"
            />
            <div className="flex flex-col lg:col-span-6">
              <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
              <div className="mt-5 flex max-w-[62ch] flex-col gap-4 text-body text-mid">
                {dados.paragrafos.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
              <p className="mt-6 font-display text-2xl italic text-hi">{advogado.nome}</p>
              <div className="mt-8 flex flex-col gap-6 border-t border-line pt-8">
                <p className="font-mono text-micro tracking-[0.02em] text-low">
                  {OAB}
                  {advogado.tempoExperiencia ? ` · ${advogado.tempoExperiencia}` : ""}
                </p>
                <Pilula href={linkDoCta(dados.cta)} className="self-start">
                  {dados.cta.rotulo}
                </Pilula>
              </div>
            </div>
          </div>
        </Cartao>
      </Reveal>
    </Secao>
  );
}
