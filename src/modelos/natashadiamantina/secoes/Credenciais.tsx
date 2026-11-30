import { conteudo } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cartao } from "@/ui/Cartao";
import { Figura } from "@/ui/Figura";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Selo } from "@/ui/Icones";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Painel cinza com cartões brancos, um por credencial, e uma coluna de foto
 * à direita a partir de xl (a segunda cena de apoio). É o bloco "quem
 * conduz" da origem, sem os cartões de sócio.
 */
export function Credenciais({ id, dados }: Props) {
  const cena = conteudo.imagens.apoio[1];
  return (
    <Secao id={id} largo>
      <div className="nd-painel bg-carbon">
        <div className={`grid gap-8 ${cena ? "xl:grid-cols-[1fr_280px] xl:gap-12" : ""}`}>
          <div>
            <Reveal>
              <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
            </Reveal>
            <RevealGroup
              como="ul"
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
              intervalo={0.06}
            >
              {dados.itens.map((item) => (
                <RevealItem key={item.rotulo} como="li">
                  <Cartao estatico como="article" className="nd-cartao flex h-full flex-col">
                    <span className="grid size-11 place-items-center rounded-full bg-carbon text-mid">
                      <Selo className="size-5" />
                    </span>
                    <h3 className="mt-5 font-display text-h3 text-hi">{item.rotulo}</h3>
                    {item.detalhe ? (
                      <p className="mt-2 text-body text-mid">{item.detalhe}</p>
                    ) : null}
                  </Cartao>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
          {cena ? (
            <Reveal
              atraso={0.1}
              className="nd-imagem relative hidden min-h-[420px] overflow-hidden xl:block"
            >
              <Figura imagem={cena} sizes="280px" className="absolute inset-0" />
            </Reveal>
          ) : null}
        </div>
      </div>
    </Secao>
  );
}
