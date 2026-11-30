import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { AcordeaoSituacoes } from "../ui/AcordeaoSituacoes";
import { Botao } from "../ui/Botao";
import { Cabeca } from "../ui/Cabeca";
import { atraso } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/** Retrato em pé mostra o rosto (topo); paisagem fica no centro, como na referência. */
const posicaoDe = (foto?: { maior: number; altura: number }) =>
  foto && foto.altura > foto.maior ? "50% 18%" : "50% 50%";

/**
 * Bloco "Situações do dia a dia": cabeçalho, acordeão de fotos e a frase de
 * fechamento com o único CTA do cartão escuro. Mora dentro do cartão de
 * Frentes (como h3); sozinho, vira seção (como h2).
 */
export function Situacoes({ id, dados, dentro }: Props & { dentro: boolean }) {
  const { apoio } = conteudo.imagens;
  const paineis = dados.situacoes.map((s, i) => {
    const foto = apoio.length ? apoio[i % apoio.length] : conteudo.imagens.hero;
    return {
      titulo: s.titulo,
      rotulo: s.rotulo ?? s.titulo,
      apoio: s.apoio,
      foto,
      posicao: posicaoDe(foto),
    };
  });

  return (
    <div
      id={dentro ? id : undefined}
      className={`la-situacoes${dentro ? "" : " la-situacoes--solo"}`}
    >
      <Cabeca
        eyebrow={dados.eyebrow}
        idTitulo={`${id}-titulo`}
        nivel={dentro ? "h3" : "h2"}
        classeTitulo="la-situacoes__titulo"
        titulo={dados.titulo}
        introducao={dados.introducao}
      />
      <AcordeaoSituacoes paineis={paineis} nivel={dentro ? "h4" : "h3"} />
      {/* sem frase de fechamento, o bloco termina no acordeão (como na referência) */}
      {dados.fechamento ? (
        <div className="la-situacoes__fecho" data-la-reveal="" style={atraso(1)}>
          <p>{dados.fechamento}</p>
          <Botao href={linkDoCta(dados.cta)} externo seta variante="ghost">
            {dados.cta.rotulo}
          </Botao>
        </div>
      ) : null}
    </div>
  );
}

/** Versão autônoma, quando o conteúdo não tem seção de frentes para abrigá-la. */
export function ParaQuem({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="la-cartao-escuro" data-escuro="">
      <div className="la-container">
        <Situacoes id={id} dados={dados} dentro={false} />
      </div>
    </section>
  );
}
