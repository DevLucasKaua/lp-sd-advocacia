import type { ReactNode } from "react";
import { conteudo, INSTAGRAM_URL, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Email, Instagram, SetaDiagonal, WhatsApp } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Titulo } from "../ui/Titulo";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

type Props = { id: string; dados: DadosDe<"contato"> };

type Detalhe = {
  rotulo: string;
  valor: string;
  href?: string;
  externo?: boolean;
  icone?: ReactNode;
};

/**
 * Fechamento claro em duas colunas: título, apoio e botão à esquerda; à
 * direita, os dados de contato em réguas com rótulo em caixa alta.
 */
export function Contato({ id, dados }: Props) {
  const { contato } = conteudo;
  const endereco = contato.endereco;

  const detalhes: Detalhe[] = [];
  if (endereco) {
    detalhes.push({
      rotulo: "Endereço",
      valor: [
        endereco.logradouro,
        endereco.bairro,
        `${endereco.cidade}/${endereco.uf}`,
        endereco.cep ? `CEP ${endereco.cep}` : undefined,
      ]
        .filter(Boolean)
        .join(", "),
    });
  }
  if (contato.atendimentoOnline) {
    detalhes.push({ rotulo: "Atendimento", valor: "Online, em todo o Brasil" });
  }
  detalhes.push({
    rotulo: "WhatsApp",
    valor: contato.telefoneExibicao,
    href: linkDoCta(dados.cta),
    externo: true,
    icone: <WhatsApp className="size-[18px] shrink-0" />,
  });
  if (contato.email) {
    detalhes.push({
      rotulo: "E-mail",
      valor: contato.email,
      href: `mailto:${contato.email}`,
      icone: <Email className="size-[18px] shrink-0" />,
    });
  }
  if (INSTAGRAM_URL && contato.instagramUsuario) {
    detalhes.push({
      rotulo: "Instagram",
      valor: contato.instagramUsuario,
      href: INSTAGRAM_URL,
      externo: true,
      icone: <Instagram className="size-[18px] shrink-0" />,
    });
  }

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 md:py-20 lg:py-24">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
          <p className="mt-4 max-w-md text-body text-mid">{dados.apoio}</p>
          <div className="mt-8">
            <Botao href={linkDoCta(dados.cta)} icone={<WhatsApp className="size-4" />}>
              {dados.cta.rotulo}
            </Botao>
          </div>
        </Reveal>

        <RevealGroup como="ul">
          {detalhes.map((d) => (
            <RevealItem
              key={d.rotulo}
              como="li"
              className="border-t border-line py-5 last:border-b"
            >
              <h3 className="micro font-sans text-mid">{d.rotulo}</h3>
              {d.href ? (
                <a
                  href={d.href}
                  target={d.externo ? "_blank" : undefined}
                  rel={d.externo ? "noopener noreferrer" : undefined}
                  className="group mt-1 inline-flex min-h-11 items-center gap-2.5 text-body [overflow-wrap:anywhere] text-hi underline-offset-4 transition-colors duration-200 ease-out hover:underline"
                >
                  {d.icone}
                  <span>
                    {d.href?.startsWith("mailto:") ? <EnderecoEmail email={d.valor} /> : d.valor}
                  </span>
                  <SetaDiagonal className="size-4 shrink-0 text-mid transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <p className="mt-1 text-body text-hi">{d.valor}</p>
              )}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
