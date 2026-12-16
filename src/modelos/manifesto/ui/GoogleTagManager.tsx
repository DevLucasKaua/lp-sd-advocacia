/**
 * Código de rastreamento do cliente (SD Advocacia), exatamente como enviado.
 * Fica no Header do modelo porque o Header aparece em todas as páginas.
 */
export function GoogleTagManager() {
  return (
    <>
      <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-N9FB96L2"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`,
        }}
      />
    </>
  );
}
