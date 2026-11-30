import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { Cabeca } from "../ui/Cabeca";
import { Perguntas } from "../ui/Perguntas";

type Props = { id: string; dados: DadosDe<"faq"> };

/** Cabeça e ação presas à esquerda; perguntas em disclosure à direita. */
export function Faq({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-secao">
      <div className="cs-container cs-faq__grade">
        <div className="cs-faq__cabeca">
          <Cabeca id={id} titulo={dados.titulo} eyebrow={dados.eyebrow} />
          <div data-cs-revela="">
            <Botao href={linkDoCta(dados.cta)} variante="secundario" externo>
              {dados.cta.rotulo}
            </Botao>
          </div>
        </div>
        <Perguntas perguntas={dados.perguntas} />
      </div>
    </section>
  );
}
