import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cartao } from "@/ui/Cartao";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Check } from "../ui/Icones";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * As situações em dois cartões brancos lado a lado, cada linha com um
 * círculo de check: o par de listas "o que é / o que não é" da origem.
 */
export function ParaQuem({ id, dados }: Props) {
  const meio = Math.ceil(dados.situacoes.length / 2);
  const colunas = [dados.situacoes.slice(0, meio), dados.situacoes.slice(meio)].filter(
    (c) => c.length,
  );
  return (
    <Secao id={id}>
      <Reveal>
        <Titulo id={`${id}-titulo`} centrado>
          {dados.titulo}
        </Titulo>
      </Reveal>
      <RevealGroup
        className="mt-12 grid grid-cols-1 items-start gap-6 md:mt-14 md:grid-cols-2 md:gap-8"
        intervalo={0.08}
      >
        {colunas.map((coluna) => (
          <RevealItem key={coluna[0].titulo}>
            <Cartao estatico className="nd-cartao">
              <ul className="flex flex-col gap-5">
                {coluna.map((item) => (
                  <li key={item.titulo} className="flex items-start gap-3.5">
                    <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-carbon text-mid">
                      <Check className="size-4" />
                    </span>
                    <div>
                      <h3 className="font-sans text-body font-medium text-hi">{item.titulo}</h3>
                      <p className="mt-1 text-small text-mid">{item.apoio}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Cartao>
          </RevealItem>
        ))}
      </RevealGroup>
      <Reveal atraso={0.1} className="mt-10 flex justify-center md:mt-12">
        <Pilula href={linkDoCta(dados.cta)} variante="secundario">
          {dados.cta.rotulo}
        </Pilula>
      </Reveal>
    </Secao>
  );
}
