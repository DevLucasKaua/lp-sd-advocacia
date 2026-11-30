import { conteudo } from "@/conteudo/carregar";
import { linhaDeApoio } from "./Assinatura";
import { Carimbo } from "./Carimbo";

type Props = { className?: string; tom?: "claro" | "escuro" };

/** O carimbo já preenchido com o nome curto e a praça do conteudo.json. */
export function CarimboDoEscritorio(props: Props) {
  return <Carimbo nome={conteudo.escritorio.nomeCurto} apoio={linhaDeApoio()} {...props} />;
}
