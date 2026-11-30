import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { Reveal } from "@/ui/Reveal";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { comItalico } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"destaque"> };

/** Painel cinza com a frase grande à esquerda e uma cena de apoio à direita. */
export function Destaque({ id, dados }: Props) {
  const cena = conteudo.imagens.apoio[2] ?? conteudo.imagens.apoio[0] ?? conteudo.imagens.hero;
  return (
    <Secao id={id}>
      <div className="nd-painel grid grid-cols-1 gap-10 bg-carbon md:grid-cols-[1.1fr_0.9fr] md:gap-14">
        <Reveal className="flex flex-col items-start justify-center">
          <h2 id={`${id}-titulo`} className="max-w-[20ch] text-h2 text-hi">
            {comItalico(dados.frase)}
          </h2>
          {dados.apoio ? (
            <p className="mt-5 max-w-[46ch] text-body text-mid">{dados.apoio}</p>
          ) : null}
          <Pilula href={linkDoCta(dados.cta)} className="mt-9 w-full sm:w-auto">
            {dados.cta.rotulo}
          </Pilula>
        </Reveal>
        <Reveal
          atraso={0.1}
          className="nd-imagem relative min-h-[16rem] overflow-hidden md:min-h-[22rem]"
        >
          <Figura
            imagem={cena}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="absolute inset-0"
          />
        </Reveal>
      </div>
    </Secao>
  );
}
