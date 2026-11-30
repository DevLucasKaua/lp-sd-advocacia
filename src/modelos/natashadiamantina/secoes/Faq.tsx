import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { AcordeaoCartao } from "../ui/AcordeaoCartao";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"faq"> };

/** Coluna central de 760px: título, cartões de pergunta e a pílula de borda. */
export function Faq({ id, dados }: Props) {
  return (
    <Secao id={id}>
      <div className="mx-auto max-w-[760px]">
        <Reveal>
          <Titulo id={`${id}-titulo`} centrado>
            {dados.titulo}
          </Titulo>
        </Reveal>
        <div className="mt-12 md:mt-14">
          <AcordeaoCartao itens={dados.perguntas} />
        </div>
        <Reveal atraso={0.1} className="mt-10 flex justify-center md:mt-12">
          <Pilula href={linkDoCta(dados.cta)} variante="secundario">
            {dados.cta.rotulo}
          </Pilula>
        </Reveal>
      </div>
    </Secao>
  );
}
