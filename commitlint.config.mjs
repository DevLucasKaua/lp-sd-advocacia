/* Conventional commits nos repos gerados pela fábrica: o worker escreve
   `feat(conteudo): …`, `fix(conteudo): …`, `chore(checklist): …`, e o CI recusa
   o resto. Escopos livres porque o assunto muda por etapa. */
const config = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "subject-case": [0],
    "header-max-length": [2, "always", 100],
    // o corpo traz o resumo das alterações pedidas pelo cliente, em linhas longas
    "body-max-line-length": [0],
  },
};

export default config;
