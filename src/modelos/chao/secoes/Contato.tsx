import { conteudo, INSTAGRAM_URL, linkDoCta, urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { WhatsApp } from "@/ui/Icones";
import type { ReactNode } from "react";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Enfase";
import { Lote } from "../ui/Lote";
import { Reveal } from "../ui/Revela";
import { Rotulo } from "../ui/Rotulo";
import { Seta } from "../ui/Seta";
import { classeLink, classeSecao, estrada, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"contato"> };

type Canal = { chave: string; valor: ReactNode };

/**
 * Fechamento em dois lotes: o de terra com o título, o WhatsApp como ação
 * única e os canais; o de barro com o endereço e o mapa como link (sem API
 * de mapa). Sem endereço, o lote de terra ocupa a largura inteira.
 */
export function Contato({ id, dados }: Props) {
  const { contato, rodape } = conteudo;
  const end = contato.endereco;
  const canais: Canal[] = [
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
    <section id={id} aria-labelledby={`${id}-titulo`} className={classeSecao}>
      <Reveal className={`${miolo} grid lg:grid-cols-12 ${estrada}`}>
        <Lote
          cor="terra"
          sulco={-34}
          className={`px-6 py-12 sm:px-10 md:py-16 lg:px-14 lg:py-20 ${
            end ? "lg:col-span-8" : "lg:col-span-12"
          }`}
        >
          <Rotulo texto={dados.eyebrow} className="mb-6" />
          <h2 id={`${id}-titulo`} className="max-w-[16ch] text-h2 text-hi">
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
          <dl
            className={`mt-12 grid gap-x-10 gap-y-5 border-t border-line pt-6 sm:grid-cols-2 ${
              end ? "" : "lg:grid-cols-3"
            }`}
          >
            {canais.map((c) => (
              <div key={c.chave}>
                <dt className="ch-rotulo text-low">{c.chave}</dt>
                <dd className="mt-1 text-[1.0625rem] text-hi">{c.valor}</dd>
              </div>
            ))}
          </dl>
        </Lote>

        {end ? (
          <Lote
            cor="barro"
            sulco={62}
            className="flex flex-col justify-between gap-10 px-6 py-12 sm:px-10 lg:col-span-4 lg:px-10 lg:py-20"
          >
            <div>
              <h3 className="text-h3 text-hi">Onde fica</h3>
              <address className="mt-5 text-body text-mid not-italic">
                {linhasEndereco.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              {rodape.atendimento?.length ? (
                <div className="mt-6 border-t border-line pt-5 text-body text-mid">
                  {rodape.atendimento.map((linha) => (
                    <p key={linha}>{linha}</p>
                  ))}
                </div>
              ) : null}
            </div>
            <a
              href={urlMapa(linhasEndereco.join(", "))}
              target="_blank"
              rel="noopener noreferrer"
              className={`${classeLink} self-start`}
            >
              Ver no mapa
              <Seta className="size-4 shrink-0" />
            </a>
          </Lote>
        ) : null}
      </Reveal>
    </section>
  );
}
