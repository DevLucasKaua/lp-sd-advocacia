import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cartao } from "@/ui/Cartao";
import { Mapa } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Um cartão branco por unidade, com pino em círculo e link para o mapa. */
export function Unidades({ id, dados }: Props) {
  const n = dados.unidades.length;
  const colunas =
    n === 1
      ? ""
      : n === 2
        ? "sm:grid-cols-2"
        : n === 3
          ? "sm:grid-cols-2 lg:grid-cols-3"
          : "sm:grid-cols-2 xl:grid-cols-4";
  return (
    <Secao id={id}>
      <Reveal>
        <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
        {dados.apoio ? <p className="mt-5 max-w-[62ch] text-body text-mid">{dados.apoio}</p> : null}
      </Reveal>
      <RevealGroup como="ul" className={`mt-10 grid gap-6 ${colunas}`} intervalo={0.06}>
        {dados.unidades.map((u) => (
          <RevealItem key={`${u.cidade}-${u.uf}`} como="li">
            <Cartao estatico como="article" className="nd-cartao flex h-full flex-col">
              <span className="grid size-11 place-items-center rounded-full bg-carbon text-mid">
                <Mapa className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-h3 text-hi">
                {u.cidade}/{u.uf}
              </h3>
              <address className="mt-2 grow text-body text-mid not-italic">{u.endereco}</address>
              <Pilula href={urlMapa(u.consultaMapa)} variante="link" className="mt-5 self-start">
                Ver no mapa
              </Pilula>
            </Cartao>
          </RevealItem>
        ))}
      </RevealGroup>
    </Secao>
  );
}
