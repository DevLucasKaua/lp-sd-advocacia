import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { BotaoCta } from "../ui/BotaoCta";
import { Etiqueta } from "../ui/Etiqueta";
import { Perguntas } from "../ui/Perguntas";
import { rotuloDaSecao } from "../ui/rotulo";

type Props = { id: string; dados: DadosDe<"faq"> };

export function Faq({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-canvas pt-16 pb-24">
      <Reveal className="text-center">
        <Etiqueta>{rotuloDaSecao(id, "Dúvidas")}</Etiqueta>
        <h2 id={`${id}-titulo`} className="mx-auto mt-7 max-w-[24ch] text-h2 text-hi">
          {dados.titulo}
        </h2>
      </Reveal>
      <Reveal className="mx-auto mt-14 max-w-[930px]">
        <Perguntas itens={dados.perguntas} />
      </Reveal>
      <Reveal className="mt-12 flex justify-center">
        <BotaoCta href={linkDoCta(dados.cta)} className="w-full max-w-sm">
          {dados.cta.rotulo}
        </BotaoCta>
      </Reveal>
    </section>
  );
}
