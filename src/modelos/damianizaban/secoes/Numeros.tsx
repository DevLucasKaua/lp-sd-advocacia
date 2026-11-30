import type { DadosDe } from "@/conteudo/schema";
import { Losango } from "../ui/Icones";

type Props = { id: string; dados: DadosDe<"numeros"> };

function Lista({ itens, oculta = false }: { itens: Props["dados"]["itens"]; oculta?: boolean }) {
  return (
    <ul aria-hidden={oculta || undefined} className="flex shrink-0 items-center">
      {itens.map((numero) => (
        <li
          key={numero.rotulo}
          className="flex items-center gap-6 pr-6 whitespace-nowrap text-hi md:gap-8 md:pr-8"
        >
          <span className="flex items-baseline gap-2.5">
            <span className="caps text-sm font-medium tracking-[0.1em]">{numero.rotulo}</span>
            <span className="font-display text-numero font-semibold">
              {numero.valor}
              {numero.sufixo}
            </span>
          </span>
          <Losango className="size-1.5 text-hi/50" />
        </li>
      ))}
    </ul>
  );
}

/**
 * Faixa de números logo abaixo do hero: rótulo em Oswald caps e valor em
 * Bodoni rolando continuamente entre losangos (o "marquee" de credenciais da
 * origem). A segunda cópia da lista só existe para o loop ser contínuo e fica
 * fora da árvore de acessibilidade; sob prefers-reduced-motion ela some e a
 * primeira vira lista estática que quebra linha.
 */
export function Numeros({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="overflow-hidden border-y border-hi/10 bg-panel py-4 md:py-5"
    >
      <h2 id={`${id}-titulo`} className="sr-only">
        {dados.titulo}
      </h2>
      <div className="faixa-trilho flex w-max">
        <Lista itens={dados.itens} />
        <Lista itens={dados.itens} oculta />
      </div>
    </section>
  );
}
