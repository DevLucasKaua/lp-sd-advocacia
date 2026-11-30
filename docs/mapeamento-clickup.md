# Mapeamento: campos da task do ClickUp → `conteudo.json`

Lista "Desenvolvimento de sites" (`901300459503`). Campos determinísticos são copiados pelo worker sem passar pela IA; os marcados "IA" alimentam o prompt do redator, que escreve as seções.

| ID do campo | Campo | Destino | Como |
|---|---|---|---|
| `f028b7df-9ae6-42b9-a109-1681d5da53a9` | Nome completo do advogado responsável | `escritorio.advogado.nome` | determinístico |
| `9b809188-74ed-4a74-95a0-f0472ba4b703` | Nome do escritório (como deve aparecer) | `escritorio.nome`, `nomeCurto` | determinístico; curto = até o primeiro "Advocacia"/"Advogados" |
| `5bf1820d-3aa3-4e87-a98a-d938a67bc6b7` | Número da OAB (com UF) | `escritorio.advogado.oab` | parser; falha vira pendência |
| `75c53479-0788-4b70-ad7d-69c46cd78820` | WhatsApp para contato | `contato.whatsappE164`, `telefoneExibicao` | parser E.164 |
| `2fb58272-cc49-4f77-82c6-fd28110e7e45` | E-mail para contato | `contato.email` | determinístico |
| `e2403619-512a-4128-8269-c43c11b613b3` | Instagram | `contato.instagramUsuario` | normaliza `@` |
| `260610b3-5b7d-4b4e-82b3-00d3c264bd61` | Endereço do escritório | `contato.endereco` | parser best-effort; falha vira pendência |
| `f4dd575b-72ec-4f5e-8eea-81b46ca4d19f` | Principal tese/serviço | `hero`, `seo` | IA |
| `71b5e254-5022-4a4a-ab7a-a489f5f5f5e4` | Descreva os serviços | `frentes` | IA |
| `53581678-b8df-42bd-9b09-f91ab9bc4858` | Quem é o público ideal | `paraQuem` | IA |
| `feb58f27-4951-41cb-a183-cd088e298fb7` | Diferenciais | `diferenciais` | IA |
| `a9672784-6296-4662-bd6d-cfa691caff6e` | Conte sobre você e o escritório | `sobre` | IA |
| `8dae6cfd-1766-483e-b252-b7e4d3e06b02` | Especializações, pós, certificações | `credenciais` | IA (lista) |
| `fe449c9b-8ee3-47dc-a487-e6658dda5e58` | Associações jurídicas / comissões da OAB | `credenciais` | IA (lista) |
| `e0690776-9e11-4cef-bd3f-934d329a44e8` | Tempo de experiência | `advogado.tempoExperiencia`, `numeros` | determinístico + IA |
| `6870e540-dd27-432e-bf87-a69de4b9972d` | Frase ou slogan | `destaque.frase` | IA |
| `6bf0dd46-8319-4767-89a3-759267f72a70` | Linguagem (dropdown) | tom do prompt | informativa × persuasiva |
| `2f5b1faf-133d-4108-8a96-c53fb7924bc0` | Linguagem (texto livre) | tom do prompt | complementa o dropdown |
| `5cc52708-4d94-43cb-9911-aae347528efd` | Possui depoimentos? | inclui/omite `depoimentos` | Sim + texto nos comentários |
| `d5c9f4cb-049f-4137-8df7-42ae16e90bcb` | O que NÃO deve constar | restrições do prompt e do revisor | IA |
| `82bb15b0-6087-45df-b23d-1bbbce2228f8` | Paleta de cores | `tema.id`, `tema.paleta` | IA sugere; worker valida contraste |
| `639b89f2-5641-4ab6-a9bc-89919ee196d7` | Site atual | `docs/00-briefing.md` | referência |
| `4067f8d5-d634-4f5e-9ffd-971548ab3b80` | Link para materiais | `docs/00-briefing.md` | pendência manual |
| `f4b15824-9eb8-44a7-b9d7-d1311242386f` | Foto profissional (anexo) | `imagens-origem/retrato.*` → `imagens.retrato` | download + `scripts/imagens.mjs` |
| `72bd725f-2c49-44f4-9b4c-57ec4d713206` | Logotipo (anexo) | `imagens-origem/logo.*` → `imagens.logo`, `icon.png` | download + `scripts/imagens.mjs` |
| `924b79ec-ae9b-475d-b300-1d951df0db67` | Login - Domínio | nunca entra no repo | só o verdict, em `entrega.acessos` |
| `db02584f-5100-4746-b3b4-23ce698fe295` | Login - Hospedagem | nunca entra no repo | só o verdict, em `entrega.acessos` |
| `aca7746e-aba5-4175-921e-9d2cfe97a0cb` | Já possui domínio? | cenário do job `publicar` | |
| `af597482-92f6-45fe-9177-f6efcab60aae` | Já possui hospedagem? | cenário do job `publicar` | |
