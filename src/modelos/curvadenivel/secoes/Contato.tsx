import { conteudo, INSTAGRAM_URL, linkDoCta, urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { WhatsApp } from "@/ui/Icones";
import { Reveal } from "../ui/Revela";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Enfase";
import { Ficha, type LinhaFicha } from "../ui/Ficha";
import { Fio } from "../ui/Fio";
import { rotuloDaSecao, sementeDe } from "../ui/indice";
import { Mapa } from "../ui/Mapa";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"contato"> };

const classeLink =
  "-my-2 inline-flex min-h-11 items-center text-hi underline decoration-line-2 underline-offset-[0.3em] transition-[text-decoration-color] duration-300 ease-dvsy hover:decoration-current [overflow-wrap:anywhere]";

/**
 * Fechamento: título, apoio, o WhatsApp como ação única e os canais num
 * quadro de legenda. Com endereço no conteúdo, a coluna da direita é o
 * mapa estilizado da sede (relevo, rio, marco, rosa dos ventos; desenho
 * gerado, sem API de mapa) com o endereço e o link do mapa; sem endereço,
 * o texto ocupa a largura.
 */
export function Contato({ id, dados }: Props) {
  const { contato } = conteudo;
  const end = contato.endereco;
  const canais: LinhaFicha[] = [
    {
      chave: "WhatsApp",
      valor: (
        <a
          href={linkDoCta(dados.cta)}
          target="_blank"
          rel="noopener noreferrer"
          className={classeLink}
        >
          {contato.telefoneExibicao}
        </a>
      ),
    },
  ];
  if (contato.email)
    canais.push({
      chave: "E-mail",
      valor: (
        <a href={`mailto:${contato.email}`} className={classeLink}>
          <EnderecoEmail email={contato.email} />
        </a>
      ),
    });
  if (INSTAGRAM_URL)
    canais.push({
      chave: "Instagram",
      valor: (
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={classeLink}>
          {contato.instagramUsuario}
        </a>
      ),
    });
  if (contato.linkedinUrl)
    canais.push({
      chave: "LinkedIn",
      valor: (
        <a
          href={contato.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={classeLink}
        >
          Perfil profissional
        </a>
      ),
    });
  if (contato.atendimentoOnline)
    canais.push({ chave: "Atendimento", valor: "Online, em todo o Brasil" });
  for (const f of dados.fatos ?? [])
    if (f.rotulo && !f.link) canais.push({ chave: f.rotulo, valor: f.valor });

  const linhasEndereco = end
    ? [
        end.logradouro,
        end.bairro,
        `${end.cidade}/${end.uf}`,
        end.cep ? `CEP ${end.cep}` : undefined,
      ].filter((l): l is string => Boolean(l))
    : [];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-carbon py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <Fio semente={`fio:${id}`} />
        <div className="mt-5 grid gap-14 md:grid-cols-12 md:gap-8">
          <Reveal className={end ? "md:col-span-7 lg:col-span-6" : "md:col-span-10 lg:col-span-8"}>
            <Rotulo texto={rotuloDaSecao(id, dados.eyebrow, "Contato")} />
            <h2 id={`${id}-titulo`} className="mt-6 max-w-[16ch] text-h2 text-hi md:mt-8">
              <ComEnfase texto={dados.titulo} enfase={dados.enfase} />
            </h2>
            <p className="mt-6 max-w-[48ch] text-lead text-mid">{dados.apoio}</p>
            <Botao
              href={linkDoCta(dados.cta)}
              icone={<WhatsApp className="size-4" />}
              className="mt-10 w-full sm:w-auto"
            >
              {dados.cta.rotulo}
            </Botao>
            <Ficha className="mt-14" linhas={canais} />
          </Reveal>

          {end ? (
            <Reveal
              atraso={0.12}
              className="md:col-span-5 md:col-start-8 lg:col-span-5 lg:col-start-8"
            >
              <Mapa
                semente={sementeDe("contato")}
                rotulo="Sede"
                endereco={linhasEndereco}
                hrefMapa={urlMapa(linhasEndereco.join(", "))}
              />
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
