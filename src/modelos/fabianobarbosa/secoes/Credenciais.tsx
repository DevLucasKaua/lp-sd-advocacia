import type { DadosDe } from "@/conteudo/schema";
import { Selo } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/** Os cartões de credencial da origem (ícone, rótulo e detalhe), aqui como seção própria. */
export function Credenciais({ id, dados }: Props) {
  const colunas = dados.itens.length <= 4 ? "xl:grid-cols-4" : "xl:grid-cols-3";
  return (
    <Secao id={id}>
      <Reveal>
        <Titulo id={id} className="max-w-2xl">
          {dados.titulo}
        </Titulo>
      </Reveal>
      <RevealGroup
        como="ul"
        className={`mt-10 grid gap-3.5 sm:grid-cols-2 sm:gap-4 ${colunas}`}
        intervalo={0.07}
      >
        {dados.itens.map((item) => (
          <RevealItem
            key={item.rotulo}
            como="li"
            className="flex gap-3.5 rounded-xl border border-line bg-hi/2 px-4.5 py-4"
          >
            <Selo className="mt-0.5 size-5 shrink-0 text-hi" />
            <div>
              <h3 className="font-sans text-small font-medium text-hi">{item.rotulo}</h3>
              {item.detalhe ? (
                <p className="mt-1 text-small font-light text-low">{item.detalhe}</p>
              ) : null}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Secao>
  );
}
