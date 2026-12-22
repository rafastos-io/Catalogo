# Kenlo Open API v2 — guia de capacidades

> Estudo da documentação oficial em https://kenlo-open-api-prd.kenlo.io/docs/v2.html
> (spec OpenAPI 3.1, versão `2.0.0`, baixada em 21/12/2026).
>
> - **Este arquivo**: o que a API permite, o que depende de contrato/consentimento,
>   armadilhas documentadas e o que isso significa para o Catálogo Meta Urban.
> - **[REFERENCIA.md](REFERENCIA.md)**: referência completa, gerada da spec — todos os
>   92 endpoints, 14 webhooks e 54 schemas, com todos os parâmetros, campos e exemplos.
> - **[openapi-v2.yaml](openapi-v2.yaml)**: cópia da spec original (fonte da verdade).
> - **[_gerar_referencia.py](_gerar_referencia.py)**: regenera o REFERENCIA.md quando a
>   Kenlo publicar nova versão (baixe a spec de novo e rode o script).
>
> Nada aqui foi testado contra a API ainda — ainda não temos credenciais. Tudo é o que
> a documentação **afirma**. Onde a própria doc diz "medido em …", está indicado.

---

## 1. Visão geral em uma página

| Item | Valor |
|---|---|
| Base URL (produção) | `https://imob-api.kenlo-open.com` |
| Prefixo | `/v2/...` (a v1 continua em `/v1/...`, documentada à parte em `/api-docs/`) |
| Autenticação | `X-API-Key` (chave do parceiro) **+** `x-user-info` (Base64 de um JSON que identifica a imobiliária e, em Leads, o usuário) |
| Quem pode ter chave | **Somente clientes do Plano K2**, via Marketplace Kenlo |
| Formato | JSON UTF-8, camelCase em query/body/resposta |
| Paginação padrão | `page` (1-based) + `pageSize` (padrão 20, máx. 100) → `{ data, pagination: { page, pageSize, total, totalPages } }` |
| Paginação por cursor | Change Feed, Listings (além de página 50), Reports |
| Erros | Envelope único `{ code, message, details, correlationId }` |
| Limite de requisições | Por contrato/plano, janela **rolante de 1 hora**; `429` + `Retry-After` |
| Prazo do gateway | Escritas: 60 s. Leituras: padrão da plataforma. `504` ≠ falha |
| Idempotência | `Idempotency-Key` (janela 24 h) honrada só em `POST /v2/properties` e nas escritas de Leads |
| Webhooks | Só Plano K2; cadastrados pela equipe Kenlo; eventos de imóvel e lead |

### Os cinco recursos (e mais quatro)

| Recurso | O que é | Ler | Escrever |
|---|---|---|---|
| **Property** (imóvel) | Registro do imóvel no CRM — **fonte da verdade**. Id **numérico** (`77104021`) | Busca `GET /v2/properties`, Change Feed | Criar, substituir, editar parcial, excluir, fotos |
| **Listing** (anúncio) | O que os portais/canais exibem. Id **texto** (`OPEN_PROPERTY_84499613`) | Lista, por id, por agência+código | — (só leitura) |
| **Customer** (cliente) | Proprietário, cliente, lead, corretor | Lista, busca, detalhe | Criar, atualizar |
| **Development** (empreendimento) | Torres, unidades, detalhes técnicos, combos | Tudo | Tudo (unidade também remove) |
| **Lead** (atendimento) | Funil: etapa, responsável, comentários, tarefas, visitas, propostas, histórico | Tudo | Tudo |
| Agents | Corretores/usuários da imobiliária | Lista | — |
| Reports | Datasets analíticos D-1 (imóveis, clientes, visitas, propostas, fechamentos, transferências de lead) | Tudo | — |
| Partner usage | "Mundo-K": registrar o que o parceiro fez pela imobiliária | Catálogo, consulta | Registrar eventos |
| Iconatus | Integração exclusiva do parceiro Iconatus | (exclusivo) | (exclusivo) |

> **Property ≠ Listing.** Não trocar os ids. Um imóvel pode ter zero ou vários anúncios.
> Para **exibir** (portal, feed da Meta), a doc manda usar **Listings**. Para **gerir o
> cadastro**, Properties.

---

## 2. Acesso e autenticação

### O que a Kenlo entrega no cadastro do Marketplace
1. **`X-API-Key`** — chave do parceiro no GCP API Gateway. Tratar como senha. Em caso de
   vazamento, pedir rotação.
2. **`x-user-info`** — já codificado em Base64, gerado pelo Marketplace. Conteúdo é o JSON
   do **usuário diretor** da imobiliária, ex.:
   `{"email":"…","id_imob":"12345","id_user":7788,"id_profile":1}`.
   Usar **sem alterar**.

Grafias aceitas dentro do `x-user-info` (equivalentes):

| Dado | Grafias | Obrigatório em |
|---|---|---|
| Imobiliária | `agencyId`, `agency_id`, `id_imob` | Todas as rotas de recurso |
| Usuário | `userId`, `user_id`, `id_user` | Leads |
| Perfil | `profileId`, `profile_id`, `id_profile` | Leads |
| E-mail | `email` | nenhuma |

- Dá para montar um `x-user-info` **por corretor** (`{"agencyId","userId","profileId"}` em
  Base64) usando os ids de `GET /v2/agents`. Útil em Leads para gravar "como" um corretor.
- **Quem grava é o usuário do `x-user-info`**, com as permissões dele na imobiliária. Ele
  **não** vira captador do imóvel.
- `GET /v2/health` **exige** a chave (a doc antiga dizia que era pública; não é).

### Headers
| Header | Obrigatório | Uso |
|---|---|---|
| `X-API-Key` | sim | todas as rotas |
| `x-user-info` | sim nas rotas de recurso | identidade da imobiliária (e do usuário em Leads) |
| `x-tracking-id` | não (UUID v4) | volta como `correlationId` nos **erros**; guardar para suporte |
| `Idempotency-Key` | recomendado | `POST /v2/properties` e escritas de Leads (janela 24 h) |

### Onde guardar quando chegarem as credenciais
Como variáveis de ambiente no Coolify (app `Catalogo`), por exemplo `KENLO_API_KEY` e
`KENLO_USER_INFO`. Nunca no repositório, nunca em log, nunca na CENTRAL (lá só o **nome**
da variável e onde é administrada).

---

## 3. Consentimentos (LGPD) — o que a imobiliária precisa liberar

Configurados pela **própria imobiliária no Marketplace** ao se vincular ao parceiro.
Sem resposta da imobiliária = **não**.

| Consentimento | Afeta | Sem ele |
|---|---|---|
| `address_consent` | `location.fullLocation` | Endereço completo vazio (cidade/estado/bairro/zona continuam) |
| `price_consent` | `pricing` / `pretension` | Preços **somem** do anúncio |
| `owner_data_consent` | `owner[]` | Lista vazia |
| `no_watermark_consent` | URLs de `media.image` | **Fotos com marca d'água** |
| `condo_photos_consent` | `media.imageCondo` | Lista vazia |
| `lead_get_status_consent` | Ler `/v2/leads` | `403 CONSENT_REQUIRED` |
| `lead_update_status_consent` | Escrever `/v2/leads` | `403 CONSENT_REQUIRED` |
| `add_property_consent` | `POST /v2/properties` | `403` |
| `update_property_consent` | `PUT`/`PATCH /v2/properties/{id}` | `403` |
| `delete_property_consent` | `DELETE /v2/properties/{id}` | `403` |
| `broker_data_consent` | Ler `/v2/agents` | `403` |
| `customer_data_consent` | Ler `/v2/customers` | `403` |
| `lead_share_all_consent` | Ler leads que o parceiro não enviou nem trabalhou | `403 LEAD_NOT_OWNED_BY_PARTNER` |

Também citados no texto, fora da tabela oficial: `report_data_consent` (Reports),
consentimento de **matrícula**
(`registrationNumber` vem `''` sem ele), de **dados do corretor** (`brokersCaptured`
vazio) e `lead_contact_consent` (sem ele, e-mail/telefone/observação somem dos webhooks
de lead).

> **Para o Catálogo:** `price_consent` e `no_watermark_consent` são **indispensáveis** —
> sem preço o anúncio da Meta não funciona, e foto com marca d'água piora o criativo.
> `address_consent` é desejável (endereço completo e lat/long).

Integrações que já estavam ativas antes dessas regras continuam com as regras antigas até
uma data combinada com a Kenlo.

---

## 4. O que dá para fazer — por recurso

### 4.1 Imóveis (Properties) — o cadastro no CRM

**Ler**
- `GET /v2/properties` — busca no índice do CRM.
  - Imóveis vêm em **`data[0].hits`**, não em `data`.
  - Filtros de data: `updatedAfter` / `updatedBefore`, **só data** (`AAAA-MM-DD`); com hora → `400`.
  - Filtro por código: `property_reference` (nome do CRM). **`propertyCode` não é filtro.**
  - **Nome de filtro errado não dá erro** — volta lista vazia.
  - `scope`: mande sempre (sem ele é mais lento). **Mas** `manager`/`community`
    **atravessam imobiliárias** — para ver só a própria carteira, não use esses dois.
  - O índice tem atraso de **~30 s** depois de uma escrita.
  - Áreas: use `area.totalArea` / `area.usableArea`. Os campos crus `areaUseful`/`areaBuilt`
    estão **invertidos** no CRM (`areaUseful` é a área total).
- **Não existe `GET /v2/properties/{id}`** (responde `405`, medido em 09/09/2026). Releia
  pela busca com `property_reference` ou pelo anúncio.
- `GET /v2/properties/changes` — **Change Feed** (ver §5.1).
- Catálogos (todos por imobiliária — não guardar lista global): `usages`, `types`,
  `purposes`, `type-purposes`, `statuses`, `property-standards`, `location-standards`,
  `commission-types`, `rate-types`, `faces`, `positions`, `iptu-payment-conditions`.

**Escrever** (exige os consentimentos `add_`/`update_`/`delete_property_consent`)
- `POST /v2/properties` — criar. Obrigatórios: `typeId`, `purposeId`, `ownerId`
  (proprietário criado antes em `POST /v2/customers`), `address`, `price` (pode ser `{}`).
  - Nasce só como Ativo (1), Ficha (5) ou Provisório (9). A regra da imobiliária pode
    forçar **Provisório** mesmo pedindo Ativo — vem em `warnings`.
  - **Chave desconhecida é descartada em silêncio** (o `PUT`/`PATCH` recusam com `400`).
  - Endereço em texto leva ~15 s (cria rua/bairro/cidade que faltarem); por id é rápido.
  - País por **nome** (`"Brasil"`), não sigla.
  - Código próprio vai em `alternativeReference` (máx. 15 caracteres); a `reference`
    (ex. `AP58454`) é sempre gerada pelo CRM.
  - Captador: lista `commissions` com `commissionTypeId: 1` e `userId` de `/v2/agents`.
  - Para aparecer no site: Ativo + `publication.advertise` + `publication.publishOnSite`
    + `description` + mínimo de fotos da imobiliária.
- `PUT /v2/properties/{id}` — substituição total (o que não vier é apagado; comissões vão
  inteiras).
- `PATCH /v2/properties/{id}` — parcial. É por aqui que se tira de circulação:
  `{"statusId": 2}` (Suspenso) ou `7` (Cancelado). Não existe "Inativo". Não muda
  comissões nem publicação.
- `DELETE /v2/properties/{id}` — **apaga de vez**, sem volta, com fotos e histórico. Três
  travas: liberação no contrato, consentimento da imobiliária e rota ligada. A doc
  recomenda usar `PATCH` com Suspenso/Cancelado em vez disso.

Situações e transições permitidas:

| De | Pode ir para |
|---|---|
| Ativo (1) | Suspenso, Vendido, Cancelado, Locado, Ficha |
| Suspenso (2) | Ativo, Ficha, Provisório |
| Vendido (3) | Ativo, Provisório |
| Ficha (5) | Ativo, Cancelado, Provisório |
| Cancelado (7) | Ativo, Provisório |
| Locado (8) | Ativo, Provisório |
| Provisório (9) | Ativo, Ficha, Cancelado |

Só **Ativo** aparece no site. Voltando para Ativo, religar a `publication`.

### 4.2 Fotos (Media)
- `POST /v2/properties/{id}/media` — `multipart/form-data`, **só foto** (JPEG/PNG, máx.
  5 MB). Vídeo, planta e tour → `422`.
- `PUT …/media/{mediaId}` (metadados) e `DELETE …/media/{mediaId}`.
- O id volta em `idImovelFoto` (não `id`). Nada do que foi enviado (legenda, ordem…) volta
  na resposta. URL servida por `lh3.googleusercontent.com`.

### 4.3 Anúncios (Listings) — o que os portais exibem
- `GET /v2/listings?agencyId=…` — **`agencyId` é obrigatório**.
  - Filtros: `q`, `city`, `neighborhood`, `finalityType` (`venda`/`aluguel`), faixas de
    preço de venda/aluguel, `publishedOnSite`.
  - Ordenação: `sort=updatedAt|createdAt` + `order`.
  - Paginação por `page` vai só até **5.000 itens** (~página 50 com `pageSize=100`);
    depois disso `400 DeepPaginationError`. Para a carteira toda use o **cursor**
    (`pagination.nextCursor`), mantendo os mesmos filtros e ordenação.
- `GET /v2/listings/{id}` e `GET /v2/listings/{agencyId}/{propertyCode}` — detalhe. Vem
  dentro de `properties[0]`, junto do bloco `provider` (nome, CRECI, site, filial,
  telefone da imobiliária).
- Conteúdo do anúncio: título, `purposes` (`FOR_SALE`/`FOR_RENT` — **use `purposes`**;
  o `purpose` sozinho vira `FOR_RENT` quando é venda **e** locação), fotos com
  `isPrimary` (exatamente uma capa), vídeos, fotos do condomínio, tipo, uso, descrição,
  quartos, banheiros, suítes, andares, nível de destaque, preço de venda/aluguel/
  condomínio/IPTU, período do aluguel, áreas, vagas (total, cobertas, descobertas),
  características (`features`), localização legada + **endereço RESO** com
  latitude/longitude, captador, proprietários, datas de criação/atualização.

### 4.4 Clientes (Customers)
- `POST /v2/customers` (com `?expand=all` cria endereços, telefones e interesses junto).
  A resposta traz só **`clientId`** — é ele que vai em `ownerId` do imóvel.
- `GET /v2/customers` — sem `q` vem do cadastro; com `q` busca por nome, telefone ou
  e-mail. `GET /v2/customers/{id}` — resumo.
- `PUT /v2/customers/{id}` (com `?expand=all` atualiza sub-recursos).
- **Limitação:** CPF, CNPJ, e-mail, telefone e papel **não voltam na leitura** hoje. O
  filtro `role` é aceito mas ignorado.

### 4.5 Empreendimentos (Developments)
CRUD de empreendimento → torres → unidades (unidade também tem `DELETE`), detalhes
técnicos e combos (`PUT` substitui o conjunto inteiro). Catálogos de sistemas de venda e
tipos de unidade.

### 4.6 Leads / atendimentos
- Ler exige `lead_get_status_consent`; escrever exige `lead_update_status_consent`.
- `GET /v2/leads` — filtros: etapa (`step`/`stage`), corretores (`brokerIds`), operação,
  `q`, `active`. **Data só `updatedFrom`** — e ele **vai virar obrigatório** (sem ele e sem
  `q` → `400`). Sincronizar sempre de forma incremental. Serviço lento (>8 s) → `504
  UPSTREAM_TIMEOUT` com `Retry-After`.
- `POST /v2/leads` — cria cliente (se não existir) e atendimento; nasce em
  `WITHOUT_ATTENDANCE`. Ao criar o cliente, `mediaId` (origem) é obrigatório.
- Ações: mover etapa, transferir responsável, arquivar, desarquivar, editar.
- Sub-recursos: comentários (criar/editar), tarefas (criar/ler/editar/cancelar/finalizar),
  visitas (agendar/ler/reagendar/confirmar/encerrar/cancelar), propostas
  (listar/criar/ler/editar/contraproposta/aceitar/recusar/cancelar), histórico (ler/criar).
- Regra do "dono do lead": sem `lead_share_all_consent`, só os leads que o parceiro enviou
  ou trabalhou.

### 4.7 Corretores (Agents)
`GET /v2/agents` (exige `broker_data_consent`): `userId`, nome, e-mail, perfil
(1 Admin, 2 Gerente, 3 Corretor, 4 Assistente, 5 Fotógrafo), ativo. O `userInfo` pronto
**só vem para a própria imobiliária**, não para parceiros. `pageSize` até 200.

### 4.8 Relatórios (Reports) — datasets D-1
`/v2/reports/properties | customers | visits | proposals | closings | lead-transfers`
- Dados do **dia útil anterior** (`dataAsOf`), saídos do BigQuery da Kenlo.
- Paginação por cursor; se o dataset recarregar no meio, `409 CursorExpired` → recomeçar.
- **Cota: 200 requisições/dia por dataset por parceiro**, zera à meia-noite de São Paulo.
- Exige escopo `reports:read` na chave e o consentimento `report_data_consent` da
  imobiliária (`403 CONSENT_DENIED` sem ele). Autenticação só por `X-API-Key`; a
  imobiliária é inferida da chave.
- `pageSize` até **1.000**; filtro `updatedAfter` (`AAAA-MM-DD` ou ISO-8601 com `Z`).
  BigQuery fora do ar → `503` com `Retry-After`.
- Conteúdo útil: imóveis (status, datas de cadastro/atualização/ativação, preços,
  características, endereço, captadores, filial), fechamentos (VG, comissão,
  financiamento, mídia de origem), visitas (notas do cliente), propostas, transferências
  de lead (roleta).

### 4.9 Partner usage ("Mundo-K")
Registrar fatos que o parceiro gerou para a imobiliária (placa instalada, crédito
aprovado…). Até 100 eventos por chamada, `externalId` evita duplicar, sem dado pessoal,
limite diário por imobiliária. **Só chave de parceiro** — a chave da própria imobiliária
recebe `403 PARTNER_ONLY`.

### 4.10 Iconatus
Rotas dedicadas ao parceiro Iconatus (transações EDI, destaques de bairro, histórico do
imóvel). Corpo opaco, não normalizado. **Não se aplica a nós**, a menos que a Kenlo
libere o histórico (`GET /v2/properties/history` cobre janelas de até 90 dias).

---

## 5. Receber mudanças: três caminhos

### 5.1 Change Feed — `GET /v2/properties/changes` (o melhor, se contratado)
- Devolve `upsert`/`delete` dos imóveis **desde um cursor**, em ordem total
  `(changedAt, id)`. No `upsert` vem a projeção pública do imóvel em `resource`; no
  `delete` vem `null`.
- Sem cursor = início da janela de **retenção de 30 dias**. `limit` até 500.
- `watermarkAt` = fronteira de frescor (mudanças mais novas que ela ficam retidas).
- **É item contratado**: `403` = não contratado (falar com o comercial, não com o
  suporte); `404` = feature desligada globalmente. A cadência (noturna ou near-live)
  depende do plano.
- Autenticação: **só `X-API-Key`** (sem `x-user-info`; cobre todas as imobiliárias do
  parceiro).

### 5.2 Webhooks — a Kenlo chama a gente
- Só no **Plano K2**; no período gratuito o cadastro responde `422`. Quando o período
  gratuito vence ou o acesso é revogado, a configuração é **apagada** (não pausada).
- Cadastrados pela equipe de integrações da Kenlo: URL HTTPS, método/caminho,
  autenticação (`bearer`, `hmac_sha256`, `basic` ou `none`) e categorias de evento.
- Eventos: `property.created`, `property.updated` (com `changedFields`),
  `property.deleted`, `lead.created`, `lead.move`, `lead.transfer`, `lead.archive`,
  `lead.unarchive`, `lead.accepted`, `lead.visit.schedule|reschedule|confirm|end|cancel`.
- Headers: `x-event-type`, `x-tracking-id` (deduplicar), `x-partner-id`; com assinatura,
  `x-kenlo-signature` (HMAC-SHA256 do corpo cru) e de preferência a **v2**
  `x-kenlo-signature-v2` = HMAC de `"{x-kenlo-timestamp}.{corpo cru}"`, aceitando 5 min
  de diferença de relógio.
- Reenvio: 5xx/sem resposta → tenta na hora, depois 1 s, 3 s e 9 s; depois fila de
  reprocessamento (até 3 vezes) e descarte. `400/403/404/422` = descarte imediato.
  `429` respeita `Retry-After` (máx. 30 s).
- **Podem chegar duplicados e fora de ordem.** O `x-kenlo-timestamp` é a hora do envio,
  não do fato. Tratar o evento como aviso e reler o estado atual antes de aplicar.

### 5.3 Varredura — sem contrato extra
- `GET /v2/listings?agencyId=…&sort=updatedAt&order=desc` com cursor, ou
  `GET /v2/properties?updatedAfter=AAAA-MM-DD`.
- Funciona com qualquer chave, mas gasta requisições do limite por hora.

---

## 6. Armadilhas documentadas (lista de conferência)

1. `504` do gateway **não** quer dizer que falhou — numa escrita o registro costuma ser
   criado. Sem `Idempotency-Key` não há reenvio seguro.
2. `Idempotency-Key` só vale em `POST /v2/properties` e nas escritas de Leads; nas outras
   é aceita e **ignorada**. Também não protege contra duas chamadas realmente simultâneas.
3. Todo `4xx` é permanente (exceto `429`). `502`/`503` são transitórios.
4. `404` pode ser "não existe" **ou** "é de outra imobiliária" (anti-enumeração).
5. Filtro com nome errado em `/v2/properties` → lista vazia, sem erro.
6. `POST /v2/properties` descarta chave desconhecida em silêncio; `warnings` não avisa.
7. Áreas cruas invertidas no índice do CRM (`areaUseful` = total).
8. Ids: imóvel numérico ≠ anúncio texto com prefixo.
9. Busca de imóveis com atraso de ~30 s após escrita.
10. `scope=manager|community` mistura imobiliárias.
11. Listings: `agencyId` obrigatório; paginação por página para em 5.000 itens.
12. `purpose` colapsado vira `FOR_RENT` em venda+locação — usar `purposes`.
13. `rentPeriod` ausente = período desconhecido; **não** assumir mensal.
14. Clientes: dados de contato não voltam na leitura.
15. Leads: `updatedFrom` vai ser obrigatório.
16. Reports: 200 chamadas/dia por dataset; cursor expira na recarga diária.
17. Sem consentimento de preço o anúncio vem **sem preço**; sem
    `no_watermark_consent`, fotos **com marca d'água**.
18. `correlationAudit` é da v1; na v2 é `correlationId` (exceto o bloco `provider` do
    detalhe de anúncio, que ainda traz `correlationAudit`).

---

## 7. O que isso significa para o Catálogo Meta Urban

Hoje o sync lê o **XML da Gaia** (`IMOVEIS_XML_URL`), que **ficou congelado de
14/12/2026 18:08 até pelo menos 21/12/2026** sem nenhum alarme. A API resolve isso.

**Caminho recomendado (a confirmar com as credenciais):**
1. **Fonte de dados:** `GET /v2/listings` (o recurso que a Kenlo indica para portais e
   canais — é exatamente o nosso caso: alimentar o catálogo da Meta). Carga inicial com
   cursor; depois incremental.
2. **Incremental:** Change Feed se estiver contratado (near-live, com deletes explícitos);
   senão webhooks `property.*` (K2) como aviso + releitura; senão varredura por
   `sort=updatedAt`.
3. **Desativação:** hoje é "sumiu do XML → Inativo". Com a API: `delete` do Change Feed,
   webhook `property.deleted`, ou ausência na varredura completa.
4. **Alarme de frescor:** com `watermarkAt` (Change Feed) ou `updateAt` dos anúncios, o
   `/health` pode acusar fonte parada — o que faltou nesta semana.

**Mapeamento a validar (XML atual → Listing):**

| Hoje (tabela `imoveis`) | Na API |
|---|---|
| `codigo` | `propertyCode` |
| `titulo`, `descricao` | `title`, `details.description` |
| `valor_venda`, `valor_aluguel`, `condominio_mes`, `iptu_ano` | `details.pricing.*` (exige `price_consent`) |
| `quartos`, `suites`, `banheiros`, `vagas` | `details.bedrooms/suites/bathrooms`, `details.garage.value` |
| `area_util`, `area_total` | `details.area.valueUsable/valueTotal` |
| `cidade`, `bairro`, `estado`, `endereco`, `cep`, `latitude`, `longitude` | `address` (RESO) — completo só com `address_consent` |
| fotos | `media.image[]` com `isPrimary` (sem marca d'água só com `no_watermark_consent`) |
| `tipo_imovel`, `finalidade` | `details.propertyType`, `details.usageType`, `purposes` |
| `filial` | `provider.agencyBranch` (só no detalhe) — **ver pendência** |
| `url_portal` (URL no site) | **não há campo de URL no anúncio** — montar a partir do código |
| `ultima_atualizacao` | `details.updateAt` |
| características (piscina, churrasqueira…) | `details.features[]` (lista de textos) |

---

## 8. Perguntas em aberto (responder antes de codar)

1. **Somos "parceiro" ou "a própria imobiliária"?** A chave é do Grupo Urban como
   imobiliária (K2) ou de um parceiro? Muda `userInfo` em `/v2/agents`, Partner usage e o
   escopo do Change Feed.
2. **Quantas agências (`agencyId`)?** O XML traz a filial (ex.: "Áquila By: GRUPO
   URBAN"). Se cada unidade for uma agência no Kenlo, precisamos de um `x-user-info` por
   agência e de uma chamada de Listings por `agencyId`.
3. **O Change Feed está contratado?** Com qual cadência (noturna ou near-live)?
4. **Webhooks:** estamos no K2 completo ou no período gratuito?
5. **Consentimentos liberados:** confirmar no Marketplace pelo menos `price_consent`,
   `no_watermark_consent` e `address_consent`.
6. **Limite de requisições por hora** do nosso plano (número exato).
7. **Escopos da chave:** inclui `reports:read`? Rotas de escrita?
8. Qual a relação entre o XML da Gaia e a API — o XML vai ser descontinuado? Por que
   parou em 14/12?

## 8b. O que já sabemos do nosso acesso (21/12/2026)

- **Plano:** período de teste do Mundo-K até **10/01/2027**. **60 chamadas por hora**
  (confirmado no header `x-ratelimit-limit: 60`), teto total de registros no período (valor
  não informado) e dados pessoais omitidos. Sem webhooks.
- **Chave da própria imobiliária** (Grupo Urban), não de parceiro. `x-user-info` traz
  `email`, `id_imob`, `id_user`, `id_profile`. **agencyId = 61766**
  (`provider.name`/`agencyBranch` = "GRUPO URBAN", CRECI 32734-J).
- **Permissões liberadas no Marketplace:** clientes interessados, clientes proprietários,
  dados do corretor, endereço, fotos do condomínio sem marca d'água, fotos do imóvel sem
  marca d'água, histórico, valores.
- **Regra da casa: a API é usada só para LEITURA.** Nenhum POST/PUT/PATCH/DELETE.

Teste com `scripts/kenlo-exportar-payload.ts SO3031` (somente leitura):
- Preço: ✓ (venda R$ 2.850.000, IPTU 12× R$ 957,60).
- Fotos: 55, capa marcada, servidas por `lh3.googleusercontent.com`, capa conferida no
  olho **sem marca d'água**.
- O SO3031 (filial "Áquila" no XML) está na agência 61766 → as unidades aparecem como
  filiais de uma única agência, não agências separadas (a confirmar numa varredura
  completa).
- Endereço com número `9999` e lat/long `0` — **o mesmo no nosso banco**: é cadastro no CRM,
  não limitação da API.
- `brokersCaptured` e `owner` vazios (dados pessoais omitidos no teste).
- `pagination.total` da listagem vem **limitado a 10.000** — não serve para contar a
  carteira; só uma varredura por cursor dá o total real.
- `features` vem em códigos (`BALCONY`, `AIR_CONDITIONING`, …), não em português.

Delta medido (9 chamadas, `sort=updatedAt&order=desc`): **898 anúncios mudaram depois do
último XML** (14/12 18:08) até 21/12, sendo **221 que nem existem no nosso banco**. O CRM
está sendo atualizado normalmente; quem parou foi só o XML da Gaia.

## 9. Primeiro teste quando chegarem as credenciais (só leitura)

1. `GET /v2/health` → confirma chave.
2. `GET /v2/listings?agencyId=<id>&pageSize=5` → confere formato, preço, fotos sem marca
   d'água, endereço.
3. `GET /v2/listings/<agencyId>/SO3031` → compara campo a campo com o banco atual.
4. `GET /v2/properties/changes?limit=5` → descobre se o Change Feed está liberado
   (`200`, `403` ou `404`).
5. `GET /v2/properties/catalog/statuses` e `/types` → catálogos da agência.

Nenhuma escrita (POST/PUT/PATCH/DELETE) até decidirmos explicitamente.

---

## 10. Rotina em produção: sync pela API (desde 22/12/2026)

`lib/sync/kenlo-api.ts` substitui o XML do Gaia na etapa `sync` do pipeline (01:00 e 12:00
BRT). **Só GET na Kenlo.**

1. `GET /v2/listings?agencyId&sort=updatedAt&order=desc` com cursor, até passar da marca
   d'água (tabela `sync_estado`, chave `kenlo_listings_ate`, com 2 h de folga). Anúncio
   novo → `INSERT`; existente → `UPDATE` só das colunas que mudaram; sempre `Ativo`.
2. `GET /v2/properties?updatedAfter=<marca − 1 dia>` (CRM). Imóvel que não está
   `statusId=1` **e** `publishedOnSite=true` → `Inativo` (Vendido/Locado também marcam
   `vendido_alugado`). Medido em 22/12: quem está Ativo + publicado é exatamente quem aparece
   em `/v2/listings`.
3. Grava a marca só se as duas leituras foram até o fim e não houve erro de escrita.

- Custo: ~10 chamadas por rodada (limite do teste: 60/hora). Teto por rodada:
  `KENLO_MAX_CHAMADAS` (padrão 40); estourou → aplica o que leu, não avança a marca.
- Fonte: `FONTE_IMOVEIS=kenlo|xml`. Sem a variável, usa `kenlo` se houver `KENLO_API_KEY`.
  Voltar ao XML = `FONTE_IMOVEIS=xml` no Coolify.
- Rodar à mão: `npm run sync:kenlo`.
- Variáveis (Coolify): `KENLO_API_KEY`, `KENLO_USER_INFO`, `KENLO_AGENCY_ID` (61766),
  `KENLO_API_BASE` (opcional).

- Do CRM (`/v2/properties`) também vêm campos que o anúncio não traz: **corretor captador**
  (`brokers` com `brokerComissionTypeId=1`), **filial real** (`officeName`, vai para `agent_company`
  no feed; desde 22/12, só em imóveis novos/alterados — os antigos seguem "Áquila" do XML),
  ocupação, face e exclusividade — conferido em
  22/12: captador igual ao XML em 252/252. `KENLO_CRM_DESDE=AAAA-MM-DD` força a janela do CRM
  (backfill manual).

**Não cobre:**
- Imóvel **apagado** do CRM (não só cancelado): decisão de 22/12 — não interessa ao
  Catálogo; só imóveis com situação no CRM contam.
- E-mail/telefone do corretor: omitidos no período de teste (vêm no K2).
- Padrão do imóvel, padrão de localização, ano de construção e salas: a API só aceita esses
  campos na **escrita**; a leitura (anúncio e índice do CRM) não devolve. Ficam como o XML
  deixou nos antigos e vazios nos novos.
- **Fim do período de teste (10/01/2027):** a Grupo Urban vai para o K2. Se a chave mudar,
  trocar `KENLO_API_KEY` no Coolify.
