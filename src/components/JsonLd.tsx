import { conteudo, INSTAGRAM_URL, OAB, PERGUNTAS, SITE_URL, UNIDADES } from "@/conteudo/carregar";

/**
 * Dados estruturados em um único @graph. Sem priceRange e sem aggregateRating
 * de propósito: o Provimento 205/2021 da OAB veda divulgação de honorários e
 * de avaliação de clientes em publicidade advocatícia.
 */
export function JsonLd() {
  const { escritorio, contato, seo } = conteudo;
  const idEscritorio = `${SITE_URL}/#escritorio`;
  const idAdvogado = `${SITE_URL}/#advogado`;
  const idSite = `${SITE_URL}/#website`;
  const idPagina = `${SITE_URL}/#webpage`;

  const areaAtendida = [
    ...UNIDADES.map((u) => ({ "@type": "City", name: u.cidade })),
    ...(contato.endereco ? [{ "@type": "City", name: contato.endereco.cidade }] : []),
    { "@type": "Country", name: "Brasil" },
  ];

  const pagina: Record<string, unknown> = {
    "@type": PERGUNTAS.length ? ["WebPage", "FAQPage"] : "WebPage",
    "@id": idPagina,
    url: `${SITE_URL}/`,
    name: seo.titulo,
    description: seo.descricao,
    inLanguage: "pt-BR",
    isPartOf: { "@id": idSite },
    about: { "@id": idEscritorio },
    primaryImageOfPage: `${SITE_URL}/og.jpg`,
  };
  if (PERGUNTAS.length) {
    pagina.mainEntity = PERGUNTAS.map((p) => ({
      "@type": "Question",
      name: p.pergunta,
      acceptedAnswer: { "@type": "Answer", text: p.resposta },
    }));
  }

  const grafo = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": idSite,
        url: `${SITE_URL}/`,
        name: escritorio.nome,
        inLanguage: "pt-BR",
        publisher: { "@id": idEscritorio },
      },
      pagina,
      {
        "@type": ["Attorney", "LegalService"],
        "@id": idEscritorio,
        name: escritorio.nome,
        url: `${SITE_URL}/`,
        description: seo.descricao,
        telephone: contato.whatsappE164,
        ...(contato.email ? { email: contato.email } : {}),
        image: `${SITE_URL}/og.jpg`,
        ...(contato.endereco
          ? {
              address: {
                "@type": "PostalAddress",
                streetAddress: contato.endereco.logradouro,
                addressLocality: contato.endereco.cidade,
                addressRegion: contato.endereco.uf,
                ...(contato.endereco.cep ? { postalCode: contato.endereco.cep } : {}),
                addressCountry: "BR",
              },
            }
          : {}),
        areaServed: areaAtendida,
        ...(UNIDADES.length
          ? {
              location: UNIDADES.map((u) => ({
                "@type": "Place",
                name: `${escritorio.nome}, ${u.cidade}`,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: u.endereco,
                  addressLocality: u.cidade,
                  addressRegion: u.uf,
                  addressCountry: "BR",
                },
              })),
            }
          : {}),
        ...(INSTAGRAM_URL ? { sameAs: [INSTAGRAM_URL] } : {}),
        knowsAbout: escritorio.areas,
        founder: { "@id": idAdvogado },
        employee: { "@id": idAdvogado },
      },
      {
        "@type": "Person",
        "@id": idAdvogado,
        name: escritorio.advogado.nome,
        jobTitle: escritorio.advogado.tratamento,
        identifier: OAB,
        knowsLanguage: "pt-BR",
        worksFor: { "@id": idEscritorio },
      },
      ...escritorio.areas.map((area, i) => ({
        "@type": "Service",
        "@id": `${SITE_URL}/#servico-${i + 1}`,
        serviceType: area,
        name: area,
        provider: { "@id": idEscritorio },
        areaServed: areaAtendida,
        availableLanguage: "pt-BR",
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      // O escape do "<" impede que uma string do conteúdo feche a tag antes da hora.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(grafo).replace(/</g, "\\u003c") }}
    />
  );
}
