import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";
import { Trilho } from "../ui/Trilho";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Frentes num trilho horizontal preso: o título abre o trilho e cada frente
 * é uma lâmina alta com o índice em contorno gigante, o nome na display e o
 * botão para a conversa daquela frente. No celular, lista vertical.
 */
export function Frentes({ id, dados }: Props) {
  const { rotulo } = marcaDaSecao(id, "Atuação");
  const cabecalho = (
    <div className="flex shrink-0 flex-col justify-center lg:w-[min(38vw,34rem)] lg:pr-10">
      <Rotulo>{dados.eyebrow ?? rotulo}</Rotulo>
      <h2 id={`${id}-titulo`} className="mf-titulo mt-6">
        <Palavras texto={dados.titulo} enfase={dados.enfase} />
      </h2>
      {dados.introducao ? (
        <p className="mt-7 max-w-[34ch] text-lead text-mid">{dados.introducao}</p>
      ) : null}
      <p
        aria-hidden
        className="mf-tecnico mt-10 hidden items-center gap-3 text-low lg:flex motion-reduce:lg:hidden"
      >
        Role para percorrer
        <span className="h-px w-12 bg-line-2" />
      </p>
    </div>
  );

  return (
    <Trilho id={id} cabecalho={cabecalho}>
      <ol className="contents">
        {dados.itens.map((item, i) => (
          <li
            key={item.rotulo}
            data-cartao
            className="mf-fio group relative flex shrink-0 flex-col border-t border-line bg-canvas pt-8 lg:h-[min(70svh,640px)] lg:w-[min(30vw,30rem)] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
          >
            <span
              aria-hidden
              className="mf-display mf-contorno text-[clamp(5rem,3rem+8vw,11rem)] transition-colors duration-700 ease-dvsy group-hover:text-[color:var(--color-panel-hover)]"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            {item.etiqueta ? (
              <p className="mf-tecnico mt-4 text-[color:var(--mf-apoio)]">{item.etiqueta}</p>
            ) : null}
            <h3 className="mf-display mt-4 text-[clamp(2rem,1.2rem+2.4vw,3.4rem)] text-hi">
              {item.rotulo}
            </h3>
            <p className="mt-5 max-w-[38ch] text-mid">{item.descricao}</p>
            <a
              href={linkDoCta(item.cta)}
              target="_blank"
              rel="noopener noreferrer"
              className="mf-tecnico mt-8 inline-flex min-h-11 items-center gap-3 self-start text-hi transition-colors duration-300 hover:text-[color:var(--mf-enfase)] lg:mt-auto"
            >
              <span className="grid size-11 place-items-center border border-line-2 transition-colors duration-500 ease-dvsy group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                <WhatsApp className="size-4" />
              </span>
              {item.cta.rotulo}
            </a>
          </li>
        ))}
      </ol>
    </Trilho>
  );
}
