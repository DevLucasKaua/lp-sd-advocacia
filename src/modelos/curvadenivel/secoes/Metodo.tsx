import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { CabecaSecao } from "../ui/CabecaSecao";
import { doisDigitos } from "../ui/indice";
import { Marco } from "../ui/Marco";
import { Reveal, RevealGroup, RevealItem } from "../ui/Revela";

type Props = { id: string; dados: DadosDe<"metodo"> };

const COLUNAS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/**
 * Trilha pontilhada que passa por cada etapa (x = início de cada coluna,
 * na meia altura) e ondula entre elas, como um percurso marcado no mapa.
 * O desenho estica com a largura (preserveAspectRatio none); o traço não
 * (vector-effect), então os pontos ficam redondos.
 */
function trilha(n: number): string {
  const meio = 20;
  let d = `M0 ${meio}`;
  for (let i = 0; i < n; i++) {
    const x0 = (i / n) * 1000;
    const x1 = ((i + 1) / n) * 1000;
    const passo = (x1 - x0) / 3;
    const a = i % 2 === 0 ? 14 : -14;
    d += `C${Math.round(x0 + passo)} ${meio - a} ${Math.round(x1 - passo)} ${meio + a} ${Math.round(x1)} ${meio}`;
  }
  return d;
}

/**
 * Método como percurso: a trilha pontilhada liga os marcos das etapas e se
 * desenha enquanto atravessa a tela (CSS ligado à rolagem, sem
 * JavaScript); no celular ela desce pela esquerda. A ordem aqui é
 * informação, então as etapas levam número. Os documentos, quando
 * existem, viram uma lista de campo em duas colunas.
 */
export function Metodo({ id, dados }: Props) {
  const total = dados.etapas.length;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          enfase={dados.enfase}
          reserva="Método"
          introducao={dados.introducao}
        />

        <div className="relative mt-14 md:mt-20">
          <span
            aria-hidden
            className="cn-trilha-y cn-percorre-y absolute top-2 bottom-0 left-[3px] w-2 text-line-2 lg:hidden"
          />
          <svg
            aria-hidden
            focusable="false"
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            className="cn-percorre-x absolute inset-x-0 top-[-20px] hidden h-10 w-full lg:block"
            fill="none"
          >
            <path
              d={trilha(total)}
              className="cn-curva-destaque"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="0 9"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <RevealGroup como="ol" className={`grid gap-y-12 ${COLUNAS[total] ?? "lg:grid-cols-4"}`}>
            {dados.etapas.map((etapa, i) => (
              <RevealItem
                key={etapa.titulo}
                como="li"
                className="relative pl-10 lg:pt-12 lg:pr-10 lg:pl-0"
              >
                <span className="absolute top-0.5 left-0 grid size-3.5 place-items-center bg-canvas text-hi lg:-top-[7px]">
                  <Marco cheio={i === total - 1} className="size-3.5" />
                </span>
                <p className="cn-mono text-low">
                  <span className="cn-apoio">Etapa {doisDigitos(i + 1)}</span>
                  <span aria-hidden> de {doisDigitos(total)}</span>
                </p>
                <h3 className="mt-3 text-h3 text-hi">{etapa.titulo}</h3>
                <p className="mt-3 max-w-[40ch] text-body text-mid">{etapa.descricao}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {dados.documentos ? (
          <Reveal className="mt-20 grid gap-6 md:grid-cols-12 md:gap-8">
            <h3 className="text-h3 text-hi md:col-span-4 lg:col-span-3">
              {dados.documentos.titulo}
            </h3>
            <ul className="grid gap-x-10 border-t border-line sm:grid-cols-2 md:col-span-8 lg:col-start-5">
              {dados.documentos.itens.map((doc) => (
                <li
                  key={doc}
                  className="flex items-baseline gap-3 border-b border-line py-3.5 text-body text-hi"
                >
                  <Marco className="cn-apoio size-3 translate-y-px" />
                  {doc}
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        <Reveal className="mt-14 lg:ml-[calc((100%+2rem)/12*4)]">
          <Botao href={linkDoCta(dados.cta)} icone={<WhatsApp className="size-4" />}>
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
