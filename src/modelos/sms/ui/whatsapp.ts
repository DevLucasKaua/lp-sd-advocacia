import { conteudo } from "@/conteudo/carregar";

/**
 * Opção `tema.whatsappVerde`: os botões que abrem o WhatsApp saem no verde
 * do WhatsApp em vez da cor da marca (como na página de conversão de origem).
 * As cores ficam no tokens.css (--wa-fundo, --wa-fundo-hover, --wa-tinta,
 * sob html[data-whatsapp="verde"]); este sinal só escolhe as classes nos
 * componentes de servidor que mudam de forma (contorno e vidro viram cheio).
 */
export const WHATSAPP_VERDE = conteudo.tema.whatsappVerde === true;

/** Fundo, texto e hover do botão cheio verde. */
export const CLASSES_VERDE = "bg-[var(--wa-fundo)] text-[color:var(--wa-tinta)]";
export const HOVER_VERDE = "bg-[var(--wa-fundo-hover)]";
