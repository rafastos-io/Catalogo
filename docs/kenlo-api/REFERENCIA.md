# Kenlo Open API v2 — Referência completa (gerada)

> Gerado automaticamente de `openapi-v2.yaml` (versão da spec `2.0.0`, OpenAPI `3.1.0`) por `_gerar_referencia.py`. Não edite à mão.

Servidor: `https://imob-api.kenlo-open.com` (Produção (GCP API Gateway))

Fonte: https://kenlo-open-api-prd.kenlo.io/docs/v2.html

## Índice de operações

| Grupo | Método | Caminho | Resumo |
|---|---|---|---|
| System | GET | `/v2/health` | Health check da v2 |
| Properties | GET | `/v2/properties/changes` | Change Feed — delta de imóveis (near-live) |
| Properties | GET | `/v2/properties/catalog/usages` | Usos do imóvel |
| Properties | GET | `/v2/properties/catalog/types` | Tipos do imóvel |
| Properties | GET | `/v2/properties/catalog/purposes` | Finalidades do imóvel |
| Properties | GET | `/v2/properties/catalog/type-purposes` | Pares tipo × finalidade aceitos |
| Properties | GET | `/v2/properties/catalog/statuses` | Situações do imóvel |
| Properties | GET | `/v2/properties/catalog/property-standards` | Padrões de imóvel |
| Properties | GET | `/v2/properties/catalog/location-standards` | Padrões de localização |
| Properties | GET | `/v2/properties/catalog/commission-types` | Tipos de comissão |
| Properties | GET | `/v2/properties/catalog/rate-types` | Tipos de taxa |
| Properties | GET | `/v2/properties/catalog/faces` | Faces do imóvel |
| Properties | GET | `/v2/properties/catalog/positions` | Posições do imóvel |
| Properties | GET | `/v2/properties/catalog/iptu-payment-conditions` | Condições de pagamento de IPTU |
| Properties | GET | `/v2/properties` | Busca imóveis no CRM |
| Properties | POST | `/v2/properties` | Cria um imóvel (registro CRM) |
| Properties | PUT | `/v2/properties/{id}` | Substitui um imóvel |
| Properties | PATCH | `/v2/properties/{id}` | Atualiza parcialmente um imóvel |
| Properties | DELETE | `/v2/properties/{id}` | Exclui um imóvel em definitivo |
| Media | POST | `/v2/properties/{id}/media` | Envia uma mídia ao imóvel |
| Media | PUT | `/v2/properties/{id}/media/{mediaId}` | Atualiza metadados de uma mídia |
| Media | DELETE | `/v2/properties/{id}/media/{mediaId}` | Remove uma mídia |
| Listings | GET | `/v2/listings` | Lista anúncios dos canais |
| Listings | GET | `/v2/listings/{id}` | Obtém um anúncio por id |
| Listings | GET | `/v2/listings/{agencyId}/{propertyCode}` | Obtém um anúncio por agência + código |
| Customers | POST | `/v2/customers` | Cria um cliente |
| Customers | GET | `/v2/customers` | Lista clientes |
| Customers | GET | `/v2/customers/{id}` | Obtém um cliente por id |
| Customers | PUT | `/v2/customers/{id}` | Atualiza um cliente |
| Developments | POST | `/v2/developments` | Cria um empreendimento |
| Developments | GET | `/v2/developments` | Lista empreendimentos |
| Developments | GET | `/v2/developments/{developmentId}` | Obtém um empreendimento |
| Developments | PUT | `/v2/developments/{developmentId}` | Atualiza um empreendimento |
| Developments | POST | `/v2/developments/{developmentId}/towers` | Cria uma torre |
| Developments | GET | `/v2/developments/{developmentId}/towers` | Lista torres |
| Developments | GET | `/v2/developments/{developmentId}/towers/{towerId}` | Obtém uma torre |
| Developments | PUT | `/v2/developments/{developmentId}/towers/{towerId}` | Atualiza uma torre |
| Developments | GET | `/v2/developments/{developmentId}/details` | Lista detalhes do empreendimento |
| Developments | PUT | `/v2/developments/{developmentId}/details` | Define detalhes do empreendimento |
| Developments | GET | `/v2/developments/{developmentId}/combos` | Lista combos do empreendimento |
| Developments | PUT | `/v2/developments/{developmentId}/combos` | Define combos do empreendimento |
| Developments | POST | `/v2/developments/{developmentId}/towers/{towerId}/units` | Cria uma unidade |
| Developments | GET | `/v2/developments/{developmentId}/towers/{towerId}/units` | Lista unidades |
| Developments | PUT | `/v2/developments/{developmentId}/towers/{towerId}/units/{unitId}` | Atualiza uma unidade |
| Developments | DELETE | `/v2/developments/{developmentId}/towers/{towerId}/units/{unitId}` | Remove uma unidade |
| Developments Catalog | GET | `/v2/developments/catalog/sales-systems` | Listar sistemas de venda |
| Developments Catalog | GET | `/v2/developments/catalog/unit-types` | Listar tipos de unidade |
| Leads | GET | `/v2/leads` | Lista leads/atendimentos |
| Leads | POST | `/v2/leads` | Cria um lead/atendimento |
| Leads | GET | `/v2/leads/{id}` | Obtém um lead por id |
| Leads | PATCH | `/v2/leads/{id}` | Atualiza um lead |
| Leads | POST | `/v2/leads/{id}/stage` | Move o lead de etapa do funil |
| Leads | POST | `/v2/leads/{id}/transfer` | Transfere o responsável do lead |
| Leads | POST | `/v2/leads/{id}/archive` | Arquiva o lead |
| Leads | POST | `/v2/leads/{id}/unarchive` | Desarquiva o lead |
| Leads | POST | `/v2/leads/{leadId}/comments` | Cria um comentário no lead |
| Leads | PATCH | `/v2/leads/{leadId}/comments/{commentId}` | Atualiza um comentário do lead |
| Leads | POST | `/v2/leads/{leadId}/tasks` | Cria uma tarefa no lead |
| Leads | GET | `/v2/leads/{leadId}/tasks/{taskId}` | Obtém uma tarefa do lead |
| Leads | PATCH | `/v2/leads/{leadId}/tasks/{taskId}` | Atualiza uma tarefa do lead |
| Leads | DELETE | `/v2/leads/{leadId}/tasks/{taskId}` | Cancela uma tarefa do lead |
| Leads | POST | `/v2/leads/{leadId}/tasks/{taskId}/finish` | Finaliza uma tarefa do lead |
| Leads | POST | `/v2/leads/{leadId}/visits` | Agenda uma visita no lead |
| Leads | GET | `/v2/leads/{leadId}/visits/{visitId}` | Obtém uma visita do lead |
| Leads | POST | `/v2/leads/{leadId}/visits/{visitId}/reschedule` | Reagenda uma visita do lead |
| Leads | POST | `/v2/leads/{leadId}/visits/{visitId}/confirm` | Confirma uma visita do lead |
| Leads | POST | `/v2/leads/{leadId}/visits/{visitId}/end` | Encerra uma visita do lead |
| Leads | POST | `/v2/leads/{leadId}/visits/{visitId}/cancel` | Cancela uma visita do lead |
| Leads | GET | `/v2/leads/{leadId}/proposals` | Lista propostas do lead |
| Leads | POST | `/v2/leads/{leadId}/proposals` | Cria uma proposta no lead |
| Leads | GET | `/v2/leads/{leadId}/proposals/{proposalId}` | Obtém uma proposta do lead |
| Leads | PATCH | `/v2/leads/{leadId}/proposals/{proposalId}` | Atualiza uma proposta do lead |
| Leads | POST | `/v2/leads/{leadId}/proposals/{proposalId}/counter` | Contraproposta |
| Leads | POST | `/v2/leads/{leadId}/proposals/{proposalId}/accept` | Aceita uma proposta |
| Leads | POST | `/v2/leads/{leadId}/proposals/{proposalId}/refuse` | Recusa uma proposta |
| Leads | POST | `/v2/leads/{leadId}/proposals/{proposalId}/cancel` | Cancela uma proposta |
| Leads | GET | `/v2/leads/{leadId}/history` | Lista histórico do lead |
| Leads | POST | `/v2/leads/{leadId}/history` | Cria um registro de histórico no lead |
| Agents | GET | `/v2/agents` | Lista corretores/usuários da imobiliária |
| Iconatus | POST | `/v2/iconatus/transactions` | Processa lote de transações da Iconatus |
| Iconatus | PUT | `/v2/properties/{reference}/iconatus/neighborhood-highlights` | Atualiza destaques de bairro (Iconatus) |
| Iconatus | GET | `/v2/properties/history` | Histórico dos imóveis da imobiliária (Iconatus) |
| Iconatus | GET | `/v2/properties/{reference}/history` | Histórico do imóvel (Iconatus) |
| Reports | GET | `/v2/reports/properties` | Dataset de imóveis (D-1) |
| Reports | GET | `/v2/reports/customers` | Dataset de clientes (D-1) |
| Reports | GET | `/v2/reports/visits` | Dataset de visitas (D-1) |
| Reports | GET | `/v2/reports/proposals` | Dataset de propostas (D-1) |
| Reports | GET | `/v2/reports/closings` | Dataset de fechamentos (D-1) |
| Reports | GET | `/v2/reports/lead-transfers` | Dataset de transferências de leads (D-1) |
| Partner usage | GET | `/v2/partner/usage-events/types` | Catálogo de eventos de uso |
| Partner usage | POST | `/v2/partner/usage-events` | Registrar o que o parceiro fez para a imobiliária |
| Partner usage | GET | `/v2/partner/usage-events` | Consultar os eventos de uso que você registrou |

## Introdução oficial (texto da Kenlo, na íntegra)

<strong style="color: tomato">Atenção! Esta API deve ser utilizada de forma exclusiva
para integração de parceiros estratégicos com o ecossistema Kenlo Imob.</strong>

### Introdução

A **Kenlo Open API v2** é uma API RESTful que permite a CRMs, parceiros
estratégicos e canais consultar e operar dados das imobiliárias integradas
ao ecossistema Kenlo Imob — imóveis, anúncios, clientes, empreendimentos e
atendimentos.

O acesso é feito através do **GCP API Gateway**, que valida a `X-API-Key`
e roteia para o backend Kenlo no GKE. Os tipos de sistemas que costumam
consumir a API:

- **CRMs imobiliários** (de mercado ou proprietários)
- **Portais de listagem** que consomem o índice de anúncios publicados
- **Incorporadoras** que mantêm seus empreendimentos atualizados
- **Parceiros de inteligência de mercado** que percorrem o catálogo completo

> **Importante:** o escopo do uso deve sempre respeitar os termos do contrato
> estabelecidos entre a Kenlo e a sua empresa.

### Organização dos recursos

A v2 trabalha com cinco grandes recursos. Conhecer a relação entre eles é
pré-requisito para escolher o endpoint correto.

#### Listing (anúncio)

O **anúncio publicado nos canais** — o objeto que os portais e canais
consomem para exibir o imóvel ao consumidor final. Tem ciclo de vida
separado do `Property` (um imóvel pode ter zero ou muitos anúncios em
canais diferentes). Identificado pelo `id` canônico ou pela chave de
negócio `(agencyId, propertyCode)`. Leitura via
[GET /v2/listings](/#operation/listListings),
[GET /v2/listings/{id}](/#operation/getListing) e
[GET /v2/listings/{agencyId}/{propertyCode}](/#operation/getListingByCode).

#### Lead (atendimento)

Atendimento gerado a partir do interesse de um lead. Tem **etapa do
funil** (`stage`), **responsável** e ações REST como sub-recursos:
movimentar etapa, transferir, arquivar, desarquivar. Migração do
`client-attend` da v1, com endpoints em [/v2/leads](/#tag/Leads).

#### Property (imóvel)

O **registro do imóvel no CRM** — a fonte de verdade. Identificado pelo
`id` **numérico** (medido em 09/09/2026: `77104021`) ou pela chave de negócio
`propertyCode` (`AP-100`). O id do **anúncio** é outro e é texto com prefixo
(`OPEN_PROPERTY_84499613`) — não os troque.
É escrito pelo CRM via [POST /v2/properties](/#operation/createProperty),
[PUT /v2/properties/{id}](/#operation/updateProperty) e
[PATCH /v2/properties/{id}](/#operation/patchProperty). Mídias do imóvel
(foto, planta, vídeo, tour) são tratadas como sub-recurso em
[/v2/properties/{id}/media](/#tag/Media). Para consumir mudanças
incrementais, use o **Change Feed**
[GET /v2/properties/changes](/#operation/getPropertyChanges) — delta
near-live paginado por cursor.

#### Customer (cliente)

Qualquer pessoa relevante para a imobiliária — proprietário, cliente,
lead ou corretor. O campo `role` diferencia o papel. Operações em
[/v2/customers](/#tag/Customers). O criar com sub-recursos usa
`?expand=all` ([POST /v2/customers](/#operation/createCustomer)).

#### Development (empreendimento)

Um conjunto de **torres** e **unidades**, com **detalhes** (atributos
técnicos) e **combos** (conjuntos pré-definidos de unidades). Substitui
o `enterprises` da v1 e unifica o naming dos parâmetros de path para
`developmentId / towerId / unitId`. Operações em
[/v2/developments](/#tag/Developments).

### Autenticação e Autorização

A v2 utiliza **API Key + identidade da imobiliária**. O GCP API Gateway
valida a `X-API-Key` antes de chegar ao backend; a identidade da
imobiliária vai no header `x-user-info`. Não há OAuth 2.0 — o modelo é
simples e o consentimento é gerenciado server-side pelo Marketplace Kenlo.

#### Como obter sua API Key

1. **Apenas clientes associados ao Plano K2** podem gerar API Keys.
2. Após o cadastro no **Marketplace Kenlo**, a Kenlo emite o seu par
   `x-api-key` + `x-user-info` (este último é gerado pelo próprio
   Marketplace e entregue já codificado em Base64).
3. **Configure os consentimentos** no Marketplace para liberar o uso
   das rotas que dependem deles (ver
   [Consentimentos e LGPD](/#section/Consentimentos-e-LGPD)).

> **Trate a `X-API-Key` como uma senha.** Não exponha em código-fonte público,
> logs ou respostas. Em caso de comprometimento, solicite rotação imediata.

<!-- ReDoc-Inject: <security-definitions /> -->

### Headers da requisição

| Header | Obrigatório | Tipo | Usado em | Descrição |
|---|---|---|---|---|
| `X-API-Key` | Sim | string | Todos (exceto `/v2/health` e webhooks públicos) | Chave de API emitida pela Kenlo |
| `x-user-info` | Sim | string (Base64) | Todos os endpoints autenticados que tocam recursos da imobiliária | JSON codificado em Base64 com a imobiliária (`agencyId`). Nas rotas de **Leads** também `userId` e `profileId`. `email` é opcional. A grafia do Marketplace (`id_imob`, `id_user`, `id_profile`) e a com sublinhado (`agency_id`, `user_id`, `profile_id`) também são aceitas — ver [kenloUserInfo](/#section/Autenticacao-e-Autorizacao/kenloUserInfo) |
| `x-tracking-id` | Não | string (UUID v4) | Todos | ID de rastreamento; se ausente, gerado automaticamente. Volta como `correlationId` nas respostas de **erro**. Corpos de sucesso não repetem o id — a exceção é o recurso Leads, que o inclui como `correlationId` |
| `Idempotency-Key` | Recomendado | string | `POST /v2/properties` e as escritas de `/v2/leads` | Chave de idempotência com janela de 24h. É ela que permite reenviar depois de um `504` sem duplicar — ver [Prazo de resposta](/#section/Prazo-de-resposta). Mesma chave com payload divergente devolve `409 IDEMPOTENCY_CONFLICT` |

> O valor de `x-user-info` é gerado pelo Marketplace Kenlo e entregue
> já codificado em Base64 — veja
> [kenloUserInfo](/#section/Autenticacao-e-Autorizacao/kenloUserInfo)
> para o detalhe do conteúdo.

### Convenções da v2

A v2 padronizou um conjunto de convenções que valem para todos os
endpoints — qualquer rota que não as siga é considerada bug.

#### Casing

- **`camelCase`** em query parameters, request bodies e response bodies.
- Path parameters seguem o nome canônico do recurso (`developmentId`,
  `towerId`, `unitId`, `propertyCode`).

#### Paginação

Listagens sempre usam:

- `page` — 1-based, default `1`.
- `pageSize` — default `20`, máximo `100`.
- A resposta sempre envelopa em `{ data, pagination }`, com `pagination`
  contendo `page`, `pageSize`, `total` e `totalPages`.

Exemplo:

```
GET /v2/properties?page=2&pageSize=50
```

Para percorrer um catálogo completo, incremente `page` enquanto `data`
retornado for não-vazio (ou enquanto `page <= pagination.totalPages`).

#### Ordenação e busca

- `sort=<campo>` + `order=asc|desc` — controle de ordenação.
- `q=<termo>` — busca textual livre quando aplicável.
- Filtros adicionais sempre via query string, com nomes em camelCase.

#### Identificadores

Cada recurso tem **um ID canônico opaco** (`{id}`) e, quando aplicável,
uma chave de negócio (ex.: `propertyCode`) que vira filtro de query ou
path dedicado.

#### Envelope de erro

Todas as respostas de erro seguem **um envelope único**:

```json
{
  "code": "VALIDATION_ERROR",
  "message": "pageSize must be <= 100",
  "details": [
    { "field": "pageSize", "reason": "exceeds_maximum", "allowedMax": 100 }
  ],
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```

Guarde o `correlationId` ao reportar problemas ao suporte — ele
identifica a requisição nos logs internos da Kenlo.

**O `code` diz se vale tentar de novo.** Todo `4xx` é permanente: o pedido está errado
e repeti-lo devolve o mesmo erro — corrija o corpo. `429` é a exceção, com
`retryAfter`. Já `502` e `503` são falhas nossas, transitórias, e aí a nova tentativa
faz sentido.

Quando a recusa vem de um serviço interno, o `code` e o `message` são os **dele**, e
`details` traz a lista de campos quando ele informa uma. O status HTTP é o real —
uma validação recusada pelo CRM chega como `400`, não embrulhada em `502`.

| HTTP | `code` | Quando acontece |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Campo obrigatório ausente, tipo inválido, valor fora do enum |
| 401 | `UNAUTHORIZED` | `X-API-Key` ou `x-user-info` ausente/inválido |
| 403 | `FORBIDDEN_AGENCY` | Parceiro sem permissão para a imobiliária consultada |
| 403 | `CONSENT_REQUIRED` | Operação exige consentimento LGPD que não está habilitado |
| 404 | `NOT_FOUND` | Recurso inexistente OU pertencente a outra agência (anti-enumeração) |
| 409 | `IDEMPOTENCY_CONFLICT` | Mesma `Idempotency-Key` com payload divergente |
| 422 | `BUSINESS_RULE_VIOLATION` | Regra de negócio violada (`type=photo` apenas para mídia, etc.) |
| 429 | `RATE_LIMITED` | Limite de requisições atingido — ver `retryAfter` |
| 500 | `INTERNAL_ERROR` | Falha inesperada — informar `correlationId` ao suporte |
| 502 | `UPSTREAM_ERROR` | Falha em serviço interno; `details` indica o que foi aplicado/pulado |
| 504 | *(sem corpo da API)* | O gateway parou de esperar o backend. **Não quer dizer que a operação falhou** — ver [Prazo de resposta](/#section/Prazo-de-resposta) |

### Prazo de resposta

Toda chamada passa por um gateway antes de chegar na API, e o gateway tem prazo
para desistir. Os prazos são:

| Tipo de rota | Prazo |
|---|---|
| Escrita (`POST`, `PUT`, `PATCH`, `DELETE`) | 60 segundos |
| Leitura (`GET`) | prazo padrão da plataforma |

#### O que um 504 quer dizer

`504` quer dizer **"o gateway parou de esperar"**, e nada além disso. Não é a API
dizendo que recusou, nem que falhou. Numa escrita, o mais comum é o oposto: o
backend termina o serviço alguns instantes depois e o registro fica criado. Você é
que não viu a resposta.

O corpo de um `504` vem do gateway, não da API — não espere o formato de erro da v2
(`code`, `message`, `correlationId`) nesse caso.

#### Como reenviar sem duplicar

Mande `Idempotency-Key` em toda escrita. Com a chave, o reenvio depois de um `504`
devolve o que já foi criado, com o cabeçalho `Idempotent-Replay: true`, em vez de
criar um segundo registro.

Sem a chave não existe reenvio seguro. Depois de um `504` você não tem como
distinguir "não criou, preciso repetir" de "criou, vou duplicar" — e a única saída é
consultar a listagem para descobrir o que aconteceu.

> **Onde a chave é honrada hoje:** `POST /v2/properties` e todas as escritas de
> **Leads** (`/v2/leads` e os sub-recursos: etapa, transferência, arquivo, histórico,
> comentários, tarefas, visitas e propostas). Só essas operações listam o cabeçalho
> nesta documentação. Nas demais ele é aceito e ignorado — nelas, um `504` exige
> consulta antes do reenvio.

#### O que deixa uma chamada lenta

Números medidos em staging em 05/09/2026, na imobiliária 1 (55.320 imóveis):

- **Criar imóvel com endereço em texto — 14,9s** (backend direto) e **15,2s** (pelo
  gateway). A API traduz o texto em identificadores chamando o serviço de endereços,
  que cadastra país/estado/cidade/bairro/rua que faltarem. Mandar `streetId` e
  `commercialNeighborhoodId` evita esse passo. Detalhe em
  [POST /v2/properties](/#operation/createProperty).
- **Buscar sem `scope` — 7,2s / 6,0s / 4,6s** em três tentativas, contra **4,4s** com
  `scope=manager`. Mais lento, e o custo cresce com o tamanho da base.

> Os 15 segundos da criação são o motivo do prazo declarado de 60: a operação passa
> perto do limite padrão da plataforma, e um `504` intermitente já foi observado nela.

### Rate Limiting

| Item | Valor |
|---|---|
| Limite padrão | **Varia conforme o tipo de parceria** — definido no contrato e refletido no plano associado à `X-API-Key` |
| Janela | 1 hora (rolling window) |
| Sinal de erro | HTTP **429** com header `Retry-After` (segundos) e campo `retryAfter` no corpo |

Caso precise de um limite diferente do contratado, fale com a equipe
comercial Kenlo — o ajuste é feito do lado do Gateway sem mudança no
código do parceiro.

#### Boas práticas

- Implemente **exponential backoff** ao receber 429.
- Use `pageSize=100` para reduzir o número de chamadas quando percorrer
  um catálogo grande.
- Distribua as requisições ao longo do tempo em vez de disparar todas
  de uma vez.
- Considere **cache local** com TTL alinhado à frequência de
  atualização do seu negócio.

### Rastreabilidade

Toda requisição pode incluir o header opcional `x-tracking-id` com um
UUID v4 gerado pelo seu sistema:

```
x-tracking-id: 550e8400-e29b-41d4-a716-446655440000
```

Se ausente, o gateway gera um automaticamente. O valor é registrado nos logs de
auditoria Kenlo e volta na resposta de **erro** como **`correlationId`**. Corpos de
sucesso não repetem o identificador — a única exceção é o recurso Leads, que também o
inclui como `correlationId`. **Sempre informe esse identificador** ao acionar o suporte.

> `correlationAudit` é nome da v1 e **não é emitido pela v2** em resposta nenhuma.
> Se a sua integração lê esse campo, troque por `correlationId`.

### Consentimentos e LGPD

A Kenlo Open API implementa gestão de consentimentos em conformidade
com a **LGPD**. Campos sensíveis só são retornados quando o
consentimento correspondente está habilitado para o parceiro.

> A tabela abaixo é gerada a partir de
> [`docs/consents.json`](https://gitlab.com/kenlo1/kenlo-open/kenlo-open-api/-/blob/master/docs/consents.json).
> Para adicionar/remover um consentimento, edite o JSON e rode
> `npm run docs:v2:consents`.

<!-- consents:start -->
| Consentimento | Campo afetado | Sem consentimento |
|---|---|---|
| `address_consent` | `location.fullLocation` | Campo omitido ou vazio |
| `price_consent` | `pricing` | Campos de preço omitidos |
| `owner_data_consent` | `owner[]` | Array retorna vazio |
| `no_watermark_consent` | URLs em `media.image` | Imagens com watermark |
| `condo_photos_consent` | `media.imageCondo` | Array retorna vazio |
| `lead_get_status_consent` | Leitura de `/v2/leads` | `403 CONSENT_REQUIRED` |
| `lead_update_status_consent` | Escrita de `/v2/leads` | `403 CONSENT_REQUIRED` |
| `delete_property_consent` | `DELETE /v2/properties/{id}` (exclusão definitiva do imóvel) | `403 CONSENT_REQUIRED` |
| `add_property_consent` | `POST /v2/properties` (cadastro de imóvel) | `403 CONSENT_REQUIRED` |
| `update_property_consent` | `PUT` e `PATCH /v2/properties/{id}` (edição de imóvel) | `403 CONSENT_REQUIRED` |
| `broker_data_consent` | Leitura de `/v2/agents` (corretores) | `403 CONSENT_REQUIRED` |
| `customer_data_consent` | Leitura de `/v2/customers` (lista e detalhe) | `403 CONSENT_REQUIRED` |
| `lead_share_all_consent` | Leads de `/v2/leads/{id}` que o parceiro não enviou nem trabalhou (regra do dono do lead) | `403 LEAD_NOT_OWNED_BY_PARTNER` (quando a regra do dono do lead estiver ligada) |
<!-- consents:end -->

Os consentimentos são configurados no **Marketplace Kenlo** pela
própria imobiliária ao vincular-se ao parceiro. Solicite à equipe
Kenlo apenas os consentimentos necessários para a sua operação.

**Integrações que já existiam.** As regras de consentimento desta seção valem para as
integrações criadas ou reativadas depois da entrada delas. Uma integração entre parceiro e
imobiliária que já estava ativa antes continua com as regras que valiam quando ela começou,
sem corte de dados. A Kenlo combina com cada parceiro a data em que essas integrações passam
para as regras desta seção.

### Uso por tipo de parceiro

#### CRM imobiliário

Diariamente, para cada imobiliária vinculada:

1. **Sincronize o catálogo do CRM** chamando
   [POST /v2/properties](/#operation/createProperty) (novos imóveis),
   [PUT /v2/properties/{id}](/#operation/updateProperty) (atualizações
   completas) ou
   [PATCH /v2/properties/{id}](/#operation/patchProperty) (atualizações
   parciais).
2. **Envie mídias** via
   [POST /v2/properties/{id}/media](/#operation/createPropertyMedia)
   (multipart/form-data, máx 5MB, JPEG/PNG).
3. **Mantenha clientes atualizados** em [/v2/customers](/#tag/Customers).
4. **Receba notificações de batch concluído** no seu endpoint webhook
   (registrado no onboarding).

#### Portal de listagem

Use exclusivamente [/v2/listings](/#tag/Listings) — a leitura do índice
de canais é otimizada para alta frequência e tem o endereço estruturado
no vocabulário **RESO**.

#### Inteligência de mercado

Combine [GET /v2/listings](/#operation/listListings) com
[GET /v2/developments](/#operation/listDevelopments) para percorrer o
catálogo completo. Use o filtro de janela temporal apenas para o
incremento diário; para o load inicial, percorra todas as páginas.

#### Incorporadora

Use [/v2/developments](/#tag/Developments) para manter empreendimentos,
torres, unidades, detalhes técnicos e combos atualizados. As unidades
seguem o ciclo Criar/Atualizar/Remover refletido em
[POST](/#operation/createDevelopmentUnit) /
[PUT](/#operation/updateDevelopmentUnit) /
[DELETE](/#operation/deleteDevelopmentUnit).

### Outras observações

#### Codificação

A API retorna resultados em **UTF-8**. Parâmetros de query devem ser
codificados em *URI encoding (percent-encoding)* — espaços viram `%20`
em nomes como `São%20Paulo`. Isso já é feito automaticamente pelos
métodos de URI encoding inclusos em quase todas as linguagens.

#### Convivência com a v1

A **v1 segue disponível** em `/v1/...` durante a transição. A v1 está
documentada separadamente em `/api-docs/` (Swagger UI). Novas
integrações devem usar a v2; integrações existentes podem migrar
incrementalmente recurso a recurso.

#### Versão da spec

A version da spec segue *semver*. Bumps **minor** ocorrem ao adicionar
endpoints; **patch**, ao corrigir descrições/examples sem alterar
contrato; **major**, ao romper compatibilidade (não há plano nessa
fase).

### Webhooks

A Kenlo Open API entrega notificações de eventos em tempo real para um
endpoint HTTP cadastrado pelo parceiro. O dispatcher (`kenlo-open-webhook`)
consome eventos do **GCP Pub/Sub** e os entrega via HTTP conforme ocorrem
no CRM da imobiliária.

#### Disponibilidade

Webhook é recurso do **plano K2**. No **período gratuito** a integração é só por
requisição: o cadastro e a alteração do webhook da imobiliária respondem **422**
(`Precondition`, *webhooks are only available on the K2 plan*).

O motivo está no caminho de entrega. Os limites do período gratuito — o
mascaramento de dados pessoais, o teto de registros e o limite de requisições —
são aplicados na hora da requisição, na API. A entrega de eventos não passa por
eles. Liberar webhook no período gratuito entregaria os mesmos dados sem nenhuma
dessas travas.

Quando o período gratuito expira, ou o acesso é revogado, a configuração é
**apagada** — não pausada, e a entrega para. Ao contratar o K2, cadastre o
webhook de novo.

#### Configuração

O webhook é registrado pelo time de integrações Kenlo no painel de parceiros.
Na configuração ficam definidos:

- **URL** — endpoint HTTPS que receberá os eventos
- **Método e caminho** — cadastrados no onboarding; sem cadastro específico, `POST` na URL
- **Autenticação** — `bearer`, `hmac_sha256`, `basic` ou `none`, com o segredo combinado no onboarding
- **Eventos** — quais categorias deseja receber (imóvel, lead ou ambas)

#### Headers enviados pela Kenlo

Toda entrega inclui:

| Header | Valor | Descrição |
|---|---|---|
| `Content-Type` | `application/json` | Sempre JSON |
| `x-event-type` | nome do evento | Ex.: `property.updated` |
| `x-tracking-id` | UUID v4 | ID da entrega. Use para correlacionar com logs e para descartar entregas repetidas |
| `x-partner-id` | número | Identificador do seu parceiro na Kenlo |

E, conforme a autenticação configurada:

| Autenticação | Header enviado |
|---|---|
| `bearer` | `Authorization: Bearer {segredo}` |
| `basic` | `Authorization: Basic {segredo em Base64}` |
| `hmac_sha256` | `x-kenlo-signature: {assinatura}` — ver abaixo |
| `none` | nenhum header de autenticação |

> Parceiros com integração dedicada seguem o contrato próprio combinado no onboarding.

#### Como validar a assinatura `hmac_sha256`

`x-kenlo-signature` é o HMAC-SHA256 do **corpo da requisição, exatamente como chegou**,
calculado com o segredo combinado e escrito em **hexadecimal**. Para validar:

1. Leia o corpo cru, antes de interpretar o JSON.
2. Calcule `HMAC-SHA256(segredo, corpo)` em hexadecimal.
3. Compare com `x-kenlo-signature` usando comparação de tempo constante.

```js
const esperado = crypto.createHmac('sha256', segredo).update(corpoCru).digest('hex')
const ok = esperado.length === assinatura.length &&
  crypto.timingSafeEqual(Buffer.from(esperado), Buffer.from(assinatura))
```

Esta assinatura **não inclui data e hora**: ela prova origem e integridade, mas não impede
que uma entrega capturada seja reenviada. Use `x-tracking-id` para descartar repetições, e
prefira a **assinatura v2** (`x-kenlo-signature-v2` com `x-kenlo-timestamp`), descrita na
seção [Webhooks](/#tag/Webhooks), que inclui data e hora.

#### Política de retry

Seu endpoint deve responder com qualquer **código 2xx** para confirmar o recebimento.

| Resposta do seu endpoint | O que a Kenlo faz |
|---|---|
| `2xx` | Entrega confirmada |
| `500`, `502`, `503`, `504`, ou nenhuma resposta dentro do prazo | Tenta de novo na hora, depois de **1 s**, **3 s** e **9 s** |
| `429` | Espera o `Retry-After` (no máximo 30 s) e tenta de novo |
| `400`, `403`, `404`, `422` | **Erro permanente:** a entrega é descartada, sem nova rodada |
| Qualquer outra (inclusive `401`) | Vai para a fila de reprocessamento |

Esgotadas as tentativas imediatas, a entrega entra na fila de reprocessamento
(`kenlo-open-webhook-dlq`, Pub/Sub) e é reprocessada **até 3 vezes**. Depois disso ela é
descartada, e a falha fica registrada no log de auditoria.

#### Eventos disponíveis

| Evento | Trigger |
|---|---|
| `property.created` | Novo imóvel publicado no canal |
| `property.updated` | Imóvel atualizado (`changedFields` lista os campos alterados) |
| `property.deleted` | Imóvel removido do canal |
| `lead.created` | Atendimento criado |
| `lead.move` | Lead moveu de etapa no funil |
| `lead.transfer` | Lead transferido entre corretores |
| `lead.archive` | Lead arquivado |
| `lead.unarchive` | Lead desarquivado |
| `lead.accepted`  | Lead aceito pelo corretor |
| `lead.visit.schedule` | Visita agendada |
| `lead.visit.reschedule` | Visita remarcada |
| `lead.visit.confirm` | Visita a confirmar |
| `lead.visit.end` | Visita realizada |
| `lead.visit.cancel` | Visita cancelada |

Os eventos de visita identificam **qual** visita e **qual imóvel**: o payload traz
`propertyId` (ou `enterpriseId`, em atendimento de empreendimento) e `scheduledDate`.
Campos que não se aplicam são **omitidos**, não enviados como `null`.

Os payloads detalhados estão na seção [Webhooks](/#tag/Webhooks).

## System

Saúde e metadados da API.

### `GET /v2/health`
**Health check da v2** — operationId `getV2Health`

_Autenticação: kenloApiKey + kenloUserInfo_

Retorna o status de saúde do namespace v2 da API.

**Exige a chave de API**, como todas as demais rotas. A documentação anterior
dizia que esta rota era pública; não é — o API Gateway recusa a chamada sem
`X-API-Key`. Use-a como verificação de disponibilidade do seu lado da integração,
não como sonda anônima.

**Respostas**

- **200** — Serviço saudável.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.

**Corpo da resposta 200** (`application/json`) — schema `HealthResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `status` | string | sim | example="ok" |  |
| `version` | string | sim | example="v2" |  |


_Exemplo — exemplo:_
```json
{
  "status": "ok",
  "version": "v2"
}
```


---

## Properties

Registro do imóvel no CRM (a fonte de verdade). Inclui leitura/busca e
escrita. Corrige a inversão histórica da v1 (em que `GET /v1/listings`
retornava o imóvel do CRM).

### `GET /v2/properties/changes`
**Change Feed — delta de imóveis (near-live)** — operationId `getPropertyChanges`

_Autenticação: kenloApiKey_

Retorna as mudanças (`upsert`/`delete`) dos imóveis das imobiliárias do
parceiro desde um cursor, em ordem total `(change_timestamp, id)`. O
parceiro pagina por `cursor` até `pagination.hasMore=false`.

**Freshness**: `watermarkAt` é a fronteira de frescor; mudanças mais
novas que o watermark de segurança são retidas.

> **O Change Feed é um item contratado.** O acesso não é liberado por padrão:
> ele depende do contrato entre a Kenlo e a sua empresa, inclusive a **cadência**
> de atualização (noturna ou near-live), que vem do plano. Se você precisa do feed
> e recebe `403`, o caminho é o seu contato comercial na Kenlo — não é defeito e
> não se resolve por suporte técnico.

**Gating**: responde `404` quando o Change Feed está globalmente
desligado (feature flag), e `403` quando **não está habilitado para o parceiro** —
que é o caso de quem ainda não o contratou.

Sem o feed, a via prevista para sincronizar é a varredura paginada de
[GET /v2/properties](/#operation/listProperties).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `cursor` | query | string |  |  | Cursor opaco devolvido em `pagination.nextCursor` na página anterior. Ausente = início da janela de retenção (30 dias). Cursor malformado = 400. |
| `limit` | query | integer |  | default=100; minimum=1; maximum=500 | Tamanho da página. Clampado em [1, 500]; valor inválido/ausente usa 100. |

**Respostas**

- **200** — Página do Change Feed.
- **400** — Cursor malformado.
- **403** — Change Feed não habilitado para este parceiro.
- **404** — Change Feed desabilitado (feature flag global desligada).

**Corpo da resposta 200** (`application/json`) — schema `PropertyChangeFeedPage`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<PropertyChangeItem> | sim |  |  |
| `pagination` | object | sim |  |  |
| `pagination.nextCursor` | string\|null | sim |  | Cursor para a próxima página; `null` quando `hasMore=false`. |
| `pagination.hasMore` | boolean | sim |  | Há mais páginas após esta. |
| `watermarkAt` | string (date-time) | sim |  | Fronteira de frescor (UTC). |



---

### `GET /v2/properties/catalog/usages`
**Usos do imóvel** — operationId `getPropertyCatalogUsages`

_Autenticação: kenloApiKey + kenloUserInfo_

Uso do imóvel, que no CRM é a **finalidade** (o `purposeId` da criação): Residencial,
Comercial, Industrial, Rural, Temporada, Corporativa. Esta lista traz só as
finalidades que **esta imobiliária usa**; [purposes](/#operation/getPropertyCatalogPurposes)
traz a tabela inteira. O `value` daqui é o mesmo `purposeId`.

Venda e locação não são uso nem finalidade: vêm do preço (`price.saleValue` e
`price.rentalValue`).

> **Resolvido por imobiliária.** O resultado depende da agência do `x-user-info`;
> não guarde uma lista única para todas.

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 1,
    "label": "Residencial"
  },
  {
    "value": 2,
    "label": "Comercial"
  },
  {
    "value": 3,
    "label": "Industrial"
  }
]
```


---

### `GET /v2/properties/catalog/types`
**Tipos do imóvel** — operationId `getPropertyCatalogTypes`

_Autenticação: kenloApiKey + kenloUserInfo_

Tipos do imóvel (`typeId`). Aceita `?usageId=` para filtrar por uso.

> **Resolvido por imobiliária.** O resultado depende da agência do `x-user-info`;
> não guarde uma lista única para todas.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `usageId` | query | integer |  |  | Filtra os tipos por uso. |

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 44,
    "label": "Andar Corporativo"
  },
  {
    "value": 2,
    "label": "Apartamento"
  },
  {
    "value": 35,
    "label": "Apartamento Duplex"
  }
]
```


---

### `GET /v2/properties/catalog/purposes`
**Finalidades do imóvel** — operationId `getPropertyCatalogPurposes`

_Autenticação: kenloApiKey + kenloUserInfo_

Finalidade (`purposeId`) é o **uso** do imóvel: Residencial, Comercial, Industrial,
Rural, Temporada, Corporativa. Os nomes vêm da tabela de finalidades do CRM e podem
mudar: leia o catálogo, não copie a lista daqui.

**Venda e locação não são finalidade.** O imóvel é de venda quando `price.saleValue`
é informado e de locação quando `price.rentalValue` é informado; os dois juntos é a
dupla pretensão.

Se este catálogo devolver "Venda", "Locação" e "Temporada" para os ids `1`, `2` e `3`,
é a versão antiga do serviço do CRM: no CRM esses ids são Residencial, Comercial e
Industrial. Quem gravou `purposeId` por aqueles rótulos gravou a finalidade errada.

[usages](/#operation/getPropertyCatalogUsages) é esta mesma lista recortada ao que a
imobiliária usa.

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 1,
    "label": "Residencial"
  },
  {
    "value": 2,
    "label": "Comercial"
  },
  {
    "value": 3,
    "label": "Industrial"
  }
]
```


---

### `GET /v2/properties/catalog/type-purposes`
**Pares tipo × finalidade aceitos** — operationId `getPropertyCatalogTypePurposes`

_Autenticação: kenloApiKey + kenloUserInfo_

Combinações de `typeId` com `purposeId` que o CRM aceita. **Confira aqui antes de
criar**: uma combinação fora desta lista é recusada com
`Invalid type and purpose combination`.

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].typeId` | integer | sim | example=2 |  |
| `[].purposeId` | integer | sim | example=1 |  |


_Exemplo — exemplo:_
```json
[
  {
    "typeId": 2,
    "purposeId": 1
  },
  {
    "typeId": 5,
    "purposeId": 1
  },
  {
    "typeId": 7,
    "purposeId": 1
  }
]
```


---

### `GET /v2/properties/catalog/statuses`
**Situações do imóvel** — operationId `getPropertyCatalogStatuses`

_Autenticação: kenloApiKey + kenloUserInfo_

Situações do imóvel (`statusId`). Não existe uma situação "Inativo": para tirar um
imóvel de circulação use Suspenso (2) ou Cancelado (7) no
[PATCH](/#operation/patchProperty).

| id | Situação | Observação |
|---|---|---|
| 1 | Ativo | Única situação que aparece no site. |
| 2 | Suspenso | Tira o imóvel do ar. |
| 3 | Vendido | Tira o imóvel do ar. |
| 5 | Ficha | Não aparece no site. |
| 7 | Cancelado | Tira o imóvel do ar. |
| 8 | Locado | Tira o imóvel do ar. |
| 9 | Provisório | Não aparece no site. |

**No cadastro** (`POST`) o imóvel só pode nascer como 1 (Ativo), 5 (Ficha) ou
9 (Provisório). A regra da imobiliária pode forçar Provisório (veja o
[POST](/#operation/createProperty)).

**Na troca de situação** (`PUT`/`PATCH`) só valem estas transições. Qualquer outra
responde `400` com o campo `statusId` ("Cannot transition from X to Y."):

| De | Pode ir para |
|---|---|
| Ativo (1) | Suspenso, Vendido, Cancelado, Locado, Ficha |
| Suspenso (2) | Ativo, Ficha, Provisório |
| Vendido (3) | Ativo, Provisório |
| Ficha (5) | Ativo, Cancelado, Provisório |
| Cancelado (7) | Ativo, Provisório |
| Locado (8) | Ativo, Provisório |
| Provisório (9) | Ativo, Ficha, Cancelado |

Para levar um imóvel Cancelado para Ficha, faça dois passos: Cancelado → Provisório
e depois Provisório → Ficha. Ao sair de Suspenso, Vendido, Cancelado ou Locado para
Ativo, ligue a publicação de novo (`publication`).

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 1,
    "label": "Ativo"
  },
  {
    "value": 2,
    "label": "Suspenso"
  },
  {
    "value": 3,
    "label": "Vendido"
  },
  {
    "value": 5,
    "label": "Ficha"
  },
  {
    "value": 7,
    "label": "Cancelado"
  },
  {
    "value": 8,
    "label": "Locado"
  },
  {
    "value": 9,
    "label": "Provisório"
  }
]
```


---

### `GET /v2/properties/catalog/property-standards`
**Padrões de imóvel** — operationId `getPropertyCatalogPropertyStandards`

_Autenticação: kenloApiKey + kenloUserInfo_

Padrões construtivos (`propertyStandardId`).

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 1,
    "label": "Médio"
  },
  {
    "value": 2,
    "label": "Alto"
  },
  {
    "value": 3,
    "label": "Regular"
  }
]
```


---

### `GET /v2/properties/catalog/location-standards`
**Padrões de localização** — operationId `getPropertyCatalogLocationStandards`

_Autenticação: kenloApiKey + kenloUserInfo_

Padrões de localização (`locationStandardId`).

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 6,
    "label": "Boa"
  },
  {
    "value": 4,
    "label": "Média"
  },
  {
    "value": 1,
    "label": "Não informado"
  }
]
```


---

### `GET /v2/properties/catalog/commission-types`
**Tipos de comissão** — operationId `getPropertyCatalogCommissionTypes`

_Autenticação: kenloApiKey + kenloUserInfo_

Tipos de comissão (`commissionTypeId`), usados nas listas `commissions` e
`thirdPartyCommissions` do [POST](/#operation/createProperty) e do
[PUT](/#operation/updateProperty). O **Captador** é o `1`. Se a comissão vale
para venda ou locação é dito pelos campos `sale` e `rental` de cada item, não pelo
tipo.

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 1,
    "label": "Captador"
  },
  {
    "value": 2,
    "label": "Indicação"
  },
  {
    "value": 5,
    "label": "Corretor"
  },
  {
    "value": 10,
    "label": "Anúncio"
  }
]
```


---

### `GET /v2/properties/catalog/rate-types`
**Tipos de taxa** — operationId `getPropertyCatalogRateTypes`

_Autenticação: kenloApiKey + kenloUserInfo_

Tipos de taxa.

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 1,
    "label": "Bombeiro"
  },
  {
    "value": 2,
    "label": "Foro"
  },
  {
    "value": 3,
    "label": "Laudêmio"
  }
]
```


---

### `GET /v2/properties/catalog/faces`
**Faces do imóvel** — operationId `getPropertyCatalogFaces`

_Autenticação: kenloApiKey + kenloUserInfo_

Face/orientação do imóvel (`faceId`).

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 2,
    "label": "Leste"
  },
  {
    "value": 6,
    "label": "Manhã"
  },
  {
    "value": 5,
    "label": "Norte"
  }
]
```


---

### `GET /v2/properties/catalog/positions`
**Posições do imóvel** — operationId `getPropertyCatalogPositions`

_Autenticação: kenloApiKey + kenloUserInfo_

Posição do imóvel no terreno (`positionId`).

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 1,
    "label": "Frente"
  },
  {
    "value": 2,
    "label": "Fundos"
  },
  {
    "value": 3,
    "label": "Lateral"
  }
]
```


---

### `GET /v2/properties/catalog/iptu-payment-conditions`
**Condições de pagamento de IPTU** — operationId `getPropertyCatalogIptuPaymentConditions`

_Autenticação: kenloApiKey + kenloUserInfo_

Condições de pagamento do IPTU (`price.iptuPaymentConditionId`): o período do IPTU,
a mesma lista da tela de cadastro do Kenlo Imob (Anual, Mensal, Isento).

**Respostas**

- **200** — Lista de opções.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |


_Exemplo — exemplo:_
```json
[
  {
    "value": 1,
    "label": "Anual"
  },
  {
    "value": 2,
    "label": "Mensal"
  },
  {
    "value": 3,
    "label": "Isento"
  }
]
```


---

### `GET /v2/properties`
**Busca imóveis no CRM** — operationId `listProperties`

_Autenticação: kenloApiKey + kenloUserInfo_

Lê e pesquisa o registro do imóvel no CRM da imobiliária autenticada
no header `x-user-info`. Corrige a inversão da v1: este é o endpoint
de **registro CRM** (era `GET /v1/listings`); para o anúncio público
nos canais, use [GET /v2/listings](/#operation/listListings).

O parâmetro `scope` delimita o universo de busca na fonte do CRM. Ele não é
recusado quando ausente, mas **mande sempre**: sem ele a busca fica mais ampla e
mais lenta, e o custo cresce com o tamanho da base. A agência é resolvida do
`x-user-info` — não passar `agencyId` em query.

Para percorrer o catálogo completo, faça paginação incremental
baseada em `pagination.totalPages`.

Para recortar por data de atualização do registro no CRM, use
`updatedAfter`/`updatedBefore` — por exemplo, imóveis parados há mais
de 60 dias: `?updatedBefore=<hoje − 60 dias>`. As duas aceitam só a data
(`AAAA-MM-DD`); com hora a chamada é recusada com `400`. Cada imóvel da resposta
traz a data em `updatedDate`.


Os imóveis vêm **dentro de `data[0].hits`**, e não direto em `data`: `data` tem um
único item, `{ total, hits }`, e `hits` é a página de imóveis. O total também vem em
`pagination.total`. Os campos de cada imóvel são os do índice de busca do CRM, em
camelCase (`propertyReference`, `statusId`, `salePrice`, `rentPrice`, `updatedDate`…).

**Áreas.** Cada imóvel traz `area.totalArea` e `area.usableArea` (m²). Os campos crus
`areaUseful` e `areaBuilt` continuam por compatibilidade, mas estão **depreciados**:
no índice do CRM, `areaUseful` guarda a **área total** e `areaBuilt` a área
útil/construída. Quem lia `areaUseful` como área útil lia a área total. Não inverta
as áreas na escrita para compensar: a escrita grava cada área no lugar certo.


Além de `scope`, paginação, ordenação e datas, os filtros vão com o nome do CRM. Para
buscar pelo código do imóvel use `property_reference` (a referência que o CRM gerou e
devolveu em `reference` na criação). **`propertyCode` não é filtro.**

> **Nome de filtro errado não dá erro.** Um parâmetro que o CRM não conhece faz a
> busca voltar vazia (`200` com a lista vazia). Se a lista veio vazia sem motivo,
> confira os nomes dos parâmetros.


Esta busca lê um índice que o CRM alimenta por sincronização. Um imóvel criado ou
alterado aparece aqui depois de **cerca de 30 segundos**. Releia depois desse tempo em
vez de concluir que a escrita falhou.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `scope` | query | string |  |  | Delimita o universo de busca na fonte do CRM. Apesar do nome, **não é recusado quando ausente**: a chamada é aceita e vira uma busca mais ampla. Medido em staging em 05/09/2026 sobre 55.320 imóveis: sem `scope` respondeu `200` em 7,2s / 6,0s / 4,6s em três tentativas; com `scope=manager`, `200` em 4,4s. Ou seja, omitir custa tempo e cresce com o tamanho da base — mande sempre, mas não conte com uma recusa se esquecer. Valores conhecidos: `manager` e `community`. Atenção: eles **atravessam imobiliárias** — o resultado não fica restrito à agência do `x-user-info`. Se você quer só a sua carteira, não use esses dois. |
| `page` | query | integer |  | default=1; minimum=1 | Página 1-based. Default `1`. |
| `pageSize` | query | integer |  | default=20; minimum=1; maximum=100 | Tamanho da página. Default `20`, máximo `100`. |
| `sort` | query | string |  |  | Campo de ordenação. |
| `order` | query | string (enum: `asc`, `desc`) |  | default="desc" | Direção de ordenação. |
| `updatedAfter` | query | string (date) |  |  | Só imóveis cujo registro no CRM foi atualizado **a partir** desta data (inclusive). Formato **`YYYY-MM-DD`** — data, não datetime. Valor fora do formato é recusado com `400` nomeando o campo, e `updatedAfter` maior que `updatedBefore` também. Combinado com `updatedBefore` forma um intervalo fechado. |
| `updatedBefore` | query | string (date) |  |  | Só imóveis cujo registro no CRM foi atualizado **até** esta data (inclusive). Formato **`YYYY-MM-DD`** — data, não datetime. Valor fora do formato é recusado com `400` nomeando o campo. Pode ser usado sozinho: `?updatedBefore=2026-07-25` devolve o estoque sem atualização desde essa data. |

**Respostas**

- **200** — Lista paginada de imóveis (registro CRM).
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **500** (`InternalError`) — 500 — Falha interna do servidor.

**Corpo da resposta 200** (`application/json`) — schema `PropertyListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<object> | sim |  |  |
| `data[].total` | integer |  |  | Total de imóveis da busca. |
| `data[].hits` | array<PropertyListHit> |  |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "total": 135,
      "hits": [
        {
          "id": 77104018,
          "propertyReference": "AP58454",
          "statusId": 1,
          "areaUseful": 90,
          "areaBuilt": 75.5,
          "area": {
            "totalArea": 90,
            "usableArea": 75.5
          }
        }
      ]
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "total": 135,
    "totalPages": 7
  }
}
```


---

### `POST /v2/properties`
**Cria um imóvel (registro CRM)** — operationId `createProperty`

_Autenticação: kenloApiKey + kenloUserInfo_

Cria o **registro do imóvel no CRM** da imobiliária autenticada.


São cinco campos obrigatórios, e três deles são identificadores que você precisa
buscar antes. Nesta ordem:

1. **`ownerId`** — crie o proprietário em
   [POST /v2/customers](/#operation/createCustomer) e guarde o `id` numérico.
2. **`typeId`** — em
   [GET /v2/properties/catalog/types](/#operation/getPropertyCatalogTypes).
3. **`purposeId`** — a finalidade, que é o uso do imóvel (Residencial, Comercial…), em
   [GET /v2/properties/catalog/purposes](/#operation/getPropertyCatalogPurposes).
   Confira também
   [type-purposes](/#operation/getPropertyCatalogTypePurposes): nem toda combinação
   de tipo com finalidade é aceita.
4. **`address`** e **`price`** — ver o exemplo abaixo.

> Os catálogos são resolvidos **por imobiliária**. Consulte por agência; não guarde
> uma lista única para todas.


A criação **aceita e descarta sem erro** uma chave que o CRM não conhece (por exemplo
`propertyCode`, ou um nome digitado errado), e `warnings` não lista essa chave. O
`PUT` e o `PATCH` recusam a mesma chave com `400`, nomeando-a. Confira os nomes no
esquema abaixo antes de integrar. Para guardar o código do imóvel no seu sistema, use
`alternativeReference`. A referência do imóvel (`reference`, por exemplo `AP58454`) é
sempre gerada pelo CRM.


O usuário do `x-user-info` **não** vira captador do imóvel. Ele é só quem faz a
gravação: as regras e permissões da imobiliária valem para ele. O `x-user-info`
que o Marketplace entrega é o do **diretor** da imobiliária, e não o do corretor que
captou o imóvel.

Para gravar o captador, mande a lista `commissions`:

```json
"commissions": [
  { "userId": 559566, "commissionTypeId": 1, "sale": true, "rental": false }
]
```

1. **`userId`** — o `userId` do corretor em
   [GET /v2/agents](/#operation/listAgents). Precisa ser um usuário da
   imobiliária; outro id é recusado com `400` no campo `commissions.<i>.userId`.
2. **`commissionTypeId`** — `1` é o Captador. Os outros tipos estão em
   [GET /v2/properties/catalog/commission-types](/#operation/getPropertyCatalogCommissionTypes).
3. **`sale`** e **`rental`** — se a comissão vale para venda, para locação ou para
   as duas. Os dois são obrigatórios.

Captador de fora da imobiliária vai em `thirdPartyCommissions`, com `name` no lugar
de `userId`. Sem `commissions`, o imóvel fica sem captador.

No [PUT](/#operation/updateProperty) a lista vai inteira: o que não estiver nela é
removido. O [PATCH](/#operation/patchProperty) não muda comissões. Alguns perfis
de usuário não podem mexer em comissões; nesse caso a resposta é `403` com o campo
`commissions`.


O imóvel só pode nascer como Ativo (1), Ficha (5) ou Provisório (9). Mesmo enviando
`statusId: 1`, ele pode nascer **Provisório**: isso acontece quando a regra de dados
do imóvel da imobiliária é restrita e o usuário do `x-user-info` não tem a permissão
"incluir imóvel". A resposta traz então `statusId: 9` e o aviso em `warnings`. Quem
muda isso é a imobiliária, no Kenlo Imob (a regra ou a permissão do usuário).


O imóvel só aparece no site da imobiliária quando:

1. está **Ativo** (1). Ficha e Provisório não aparecem;
2. `publication.advertise` e `publication.publishOnSite` são `true`;
3. `description` está preenchida (sem ela, `publishOnSite: true` é recusado com `400`);
4. tem o mínimo de fotos que a imobiliária exige para o site, quando ela usa essa
   regra. Sem o mínimo, a publicação no site é desligada e a resposta avisa em
   `warnings`.


Há duas formas de mandar o endereço, e a escolha muda o tempo de resposta.

**1. Por identificador (recomendado quando você já tem os ids).**
Envie `streetId`, `number` e `commercialNeighborhoodId`. A API usa os ids como
vieram: **nada de novo é cadastrado** e a criação é a mais rápida possível.

**2. Em texto (rua, número, bairro, cidade, estado, CEP, país).**
A API precisa traduzir esse texto em identificadores antes de falar com o CRM.
Para isso ela chama o serviço de endereços, que **cadastra o que ainda não existe**
— país, estado, cidade, bairro e rua, até cinco registros novos numa única
chamada. É a forma mais cômoda e a mais lenta: a criação passa a depender de
três serviços em sequência em vez de um.

> Se você vai criar imóveis em lote na mesma região, resolva os identificadores
> **uma vez** e reaproveite. Isso troca N traduções de endereço por uma.

Em qualquer um dos dois: o campo `unparsedAddress` é de leitura e é recusado
aqui com `400`. No país, use o **nome** — `"Brasil"` funciona, `"BR"` não.


Esta rota tem prazo de **60 segundos** no gateway. Estourando o prazo você recebe
`504` — e o `504` **não** significa que o imóvel não foi criado; significa apenas
que o gateway parou de esperar. O backend segue trabalhando e normalmente conclui.

Por isso, mande sempre `Idempotency-Key` nesta rota. Com a chave, o reenvio
depois de um `504` devolve o imóvel que foi criado, com o cabeçalho
`Idempotent-Replay: true`, em vez de criar um segundo. Sem a chave, não há como
reenviar com segurança: você fica sem saber se está repetindo ou corrigindo.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `PropertyRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `typeId` | integer | sim | example=2 | Tipo do imóvel. Consulte `GET /v2/properties/catalog/types`. |
| `purposeId` | integer | sim | example=1 | Finalidade, que é o **uso** do imóvel (Residencial, Comercial, Industrial, Rural, Temporada, Corporativa). Consulte `GET /v2/properties/catalog/purposes`, ou `.../catalog/usages` para a mesma lista recortada ao que a imobiliária usa. Venda e locação não entram aqui: vêm de `price.saleValue` e `price.rentalValue`. **Nem toda combinação tipo × finalidade é aceita** — os pares válidos estão em `GET /v2/properties/catalog/type-purposes`. |
| `ownerId` | integer | sim | example=12345 | Identificador **numérico** do proprietário no CRM. Crie o cliente em `POST /v2/customers` e use o `id` devolvido. Não existe criar proprietário junto com o imóvel. |
| `address` | AddressWrite | sim |  | Endereço aceito na **escrita** de imóvel. Duas formas, escolha uma: **a) Por texto** (a API resolve os identificadores para você): `street`, `number`, `neighborhood`, `city`, `state`, `postalCode`, `country`. **b) Por identificador** (se você já os tem, é o caminho mais rápido e não cria cadastro novo): `streetId`, `number`, `commercialNeighborhoodId`. Enviar `unparsedAddress` aqui é recusado com `400` — ele é campo de leitura. |
| `price` | object | sim |  | **Obrigatório**, mesmo que vazio (`{}`). Os campos internos são todos opcionais. |
| `price.saleValue` | number |  | example=850000 |  |
| `price.rentalValue` | number |  | example=3200 |  |
| `price.condoFee` | number |  | example=900 |  |
| `price.iptuValue` | number |  | example=120 |  |
| `price.iptuPaymentConditionId` | integer |  |  | Consulte `GET /v2/properties/catalog/iptu-payment-conditions`. |
| `alternativeReference` | string |  | maxLength=15; example="AP-100" | Referência auxiliar do imóvel no CRM, texto livre de até 15 caracteres. É o campo para guardar o código do imóvel no seu sistema. Não existe `propertyCode` na escrita: a criação descarta essa chave e o `PUT` a recusa com `400`. |
| `title` | string |  | maxLength=200; example="Apartamento 2 quartos em Moema" |  |
| `description` | string |  | maxLength=5000 | Obrigatória quando o imóvel for publicado no site. |
| `statusId` | integer |  | example=1 | Situação do imóvel. Consulte `GET /v2/properties/catalog/statuses`. Na criação só valem 1 (Ativo), 5 (Ficha) e 9 (Provisório); na troca, só as transições da tabela daquele catálogo. |
| `area` | object |  |  |  |
| `area.totalArea` | number |  | example=90 |  |
| `area.usableArea` | number |  | example=75.5 |  |
| `area.commonArea` | number |  |  |  |
| `detail` | object |  |  | Contagem de cômodos e vagas. Abaixo estão os mais usados; no `POST` e no `PUT` o bloco aceita também os outros cômodos do CRM (por exemplo `powderRooms`, `livingRooms`, `kitchens`, `serviceAreas`, `balconies` e `closets`). No `PATCH` só os sete campos abaixo são aceitos. |
| `detail.bedrooms` | integer |  | example=2 |  |
| `detail.suites` | integer |  | example=1 |  |
| `detail.bathrooms` | integer |  | example=2 |  |
| `detail.garages` | integer |  | example=1 |  |
| `detail.uncoveredGarages` | integer |  |  | Vagas descobertas. |
| `detail.parkingTypeId` | integer |  |  |  |
| `detail.parkingCharacteristicId` | integer |  |  |  |
| `subtypeId` | integer |  |  | Subtipo do imóvel no CRM. Esta API não tem catálogo de subtipos; envie só se já tiver o valor. |
| `categoryId` | integer |  |  | Categoria do imóvel no CRM. Esta API não tem catálogo de categorias; envie só se já tiver o valor. |
| `propertyStandardId` | integer |  |  | Consulte `GET /v2/properties/catalog/property-standards`. |
| `locationStandardId` | integer |  |  | Consulte `GET /v2/properties/catalog/location-standards`. |
| `faceId` | integer |  |  | Consulte `GET /v2/properties/catalog/faces`. |
| `positionId` | integer |  |  | Consulte `GET /v2/properties/catalog/positions`. |
| `commissions` | array<object> |  |  | Comissões de corretores da imobiliária. É aqui que se grava o **captador** (`commissionTypeId` 1); o usuário do `x-user-info` não vira captador. No `PUT` a lista vai inteira. Não aceito no `PATCH`. |
| `commissions[].userId` | integer | sim | example=559566 | `userId` do corretor em `GET /v2/agents`. |
| `commissions[].commissionTypeId` | integer | sim | example=1 | Consulte `GET /v2/properties/catalog/commission-types`. 1 = Captador. |
| `commissions[].sale` | boolean | sim |  | Vale para venda. |
| `commissions[].rental` | boolean | sim |  | Vale para locação. |
| `commissions[].percentage` | number |  | minimum=0; maximum=100 |  |
| `commissions[].mediaId` | integer |  |  |  |
| `commissions[].publicationDate` | string |  |  |  |
| `thirdPartyCommissions` | array<object> |  |  | Comissões de pessoas de fora da imobiliária (por exemplo um captador externo). No `PUT` a lista vai inteira. |
| `thirdPartyCommissions[].name` | string | sim | maxLength=64 |  |
| `thirdPartyCommissions[].phone` | string |  | maxLength=20 |  |
| `thirdPartyCommissions[].cpf` | string |  | maxLength=20 |  |
| `thirdPartyCommissions[].commissionTypeId` | integer | sim |  | Consulte `GET /v2/properties/catalog/commission-types`. |
| `thirdPartyCommissions[].sale` | boolean | sim |  |  |
| `thirdPartyCommissions[].rental` | boolean | sim |  |  |
| `thirdPartyCommissions[].percentage` | number |  | minimum=0; maximum=100 |  |
| `thirdPartyCommissions[].mediaId` | integer |  |  |  |
| `thirdPartyCommissions[].publicationDate` | string |  |  |  |
| `publication` | object |  |  | Onde o imóvel é publicado. Para aparecer no site, o imóvel precisa estar Ativo, com `advertise` e `publishOnSite` em `true` e `description` preenchida. |
| `publication.advertise` | boolean |  |  | Anunciar o imóvel. Com `false` a publicação no site é desligada. |
| `publication.publishOnSite` | boolean |  |  | Publicar no site da imobiliária. Exige `description`. |
| `publication.publishOnNetwork` | boolean |  |  |  |
| `publication.publishOnPartners` | boolean |  |  |  |
| `publication.publishOnImob` | boolean |  |  |  |
| `publication.publishPrintMedia` | boolean |  |  |  |
| `publication.useCustomSiteTitle` | boolean |  |  |  |
| `publication.automaticTitle` | boolean |  |  |  |
| `publication.videoLink` | string |  | maxLength=160 | Link do YouTube. |
| `publication.virtualTourLink` | string |  | maxLength=200 |  |
| `publication.printMediaDescription` | string |  | maxLength=3000 |  |
| `publication.siteValueDisplayId` | integer |  |  |  |


_Exemplo — Endereço em texto (a API resolve os identificadores):_
```json
{
  "typeId": 2,
  "purposeId": 1,
  "ownerId": 12345,
  "alternativeReference": "AP-100",
  "title": "Apartamento 2 quartos em Moema",
  "price": {
    "saleValue": 850000,
    "condoFee": 900
  },
  "address": {
    "street": "Rua Inhambu",
    "number": "500",
    "neighborhood": "Moema",
    "city": "São Paulo",
    "state": "SP",
    "postalCode": "04520010",
    "country": "Brasil"
  },
  "area": {
    "usableArea": 75.5
  },
  "detail": {
    "bedrooms": 2,
    "suites": 1,
    "bathrooms": 2,
    "garages": 1
  }
}
```

_Exemplo — Endereço por identificador (mais rápido, não cria cadastro novo):_
```json
{
  "typeId": 2,
  "purposeId": 1,
  "ownerId": 12345,
  "price": {},
  "address": {
    "streetId": 10,
    "number": "500",
    "commercialNeighborhoodId": 7
  }
}
```


**Respostas**

- **201** — Imóvel criado.
  - header `Idempotent-Replay`: Presente e igual a `true` quando esta resposta veio do cache de idempotência — ou seja, o imóvel já havia sido criado numa chamada anterior com a mesma `Idempotency-Key`. Ausente numa criação de verdade.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** — `CONSENT_REQUIRED` quando a imobiliária não autorizou o cadastro de imóveis por parceiro (regra `add_property_consent`), ou `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária.
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `PropertyCreatedResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | integer | sim | example=77104019 | Identificador do imóvel no CRM. |
| `reference` | string |  | example="AP58454" | Código de referência gerado pelo CRM (a "referência" que o corretor vê). |
| `statusId` | integer |  | example=1 | Situação com que o imóvel nasceu. Ver [statuses](/#operation/getPropertyCatalogStatuses). |
| `createdAt` | string (date-time) |  | example="2026-09-05T15:17:04.567Z" |  |
| `warnings` | array<string> |  | example=[] | Avisos do CRM que não impedem a criação. Hoje cobrem: imóvel que nasceu **Provisório** porque a regra da imobiliária obriga, publicação no site sem as fotos mínimas, a réplica para o site e a publicação nos portais. **Não lista chaves ignoradas**: uma chave que o CRM não conhece é descartada sem aviso. Leia sempre: um `201` com aviso pode significar que o imóvel não nasceu como você pediu. |


_Exemplo — exemplo:_
```json
{
  "id": 77104019,
  "reference": "AP58454",
  "statusId": 1,
  "createdAt": "2026-09-05T15:17:04.567Z",
  "warnings": []
}
```


---

### `PUT /v2/properties/{id}`
**Substitui um imóvel** — operationId `updateProperty`

_Autenticação: kenloApiKey + kenloUserInfo_

Atualização **total** (PUT) do registro do imóvel no CRM. Todos os
campos não enviados serão considerados como removidos. Para
atualizações parciais, use
[PATCH /v2/properties/{id}](/#operation/patchProperty).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do imóvel no CRM. É **numérico**. Medido em 09/09/2026: um imóvel criado recebeu `77104021`, e `PATCH /v2/properties/77104021` respondeu `200`. Não confunda com o id do **anúncio** (`GET /v2/listings`), que é um texto com prefixo, como `OPEN_PROPERTY_84499613`. São dois recursos diferentes. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `PropertyRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `typeId` | integer | sim | example=2 | Tipo do imóvel. Consulte `GET /v2/properties/catalog/types`. |
| `purposeId` | integer | sim | example=1 | Finalidade, que é o **uso** do imóvel (Residencial, Comercial, Industrial, Rural, Temporada, Corporativa). Consulte `GET /v2/properties/catalog/purposes`, ou `.../catalog/usages` para a mesma lista recortada ao que a imobiliária usa. Venda e locação não entram aqui: vêm de `price.saleValue` e `price.rentalValue`. **Nem toda combinação tipo × finalidade é aceita** — os pares válidos estão em `GET /v2/properties/catalog/type-purposes`. |
| `ownerId` | integer | sim | example=12345 | Identificador **numérico** do proprietário no CRM. Crie o cliente em `POST /v2/customers` e use o `id` devolvido. Não existe criar proprietário junto com o imóvel. |
| `address` | AddressWrite | sim |  | Endereço aceito na **escrita** de imóvel. Duas formas, escolha uma: **a) Por texto** (a API resolve os identificadores para você): `street`, `number`, `neighborhood`, `city`, `state`, `postalCode`, `country`. **b) Por identificador** (se você já os tem, é o caminho mais rápido e não cria cadastro novo): `streetId`, `number`, `commercialNeighborhoodId`. Enviar `unparsedAddress` aqui é recusado com `400` — ele é campo de leitura. |
| `price` | object | sim |  | **Obrigatório**, mesmo que vazio (`{}`). Os campos internos são todos opcionais. |
| `price.saleValue` | number |  | example=850000 |  |
| `price.rentalValue` | number |  | example=3200 |  |
| `price.condoFee` | number |  | example=900 |  |
| `price.iptuValue` | number |  | example=120 |  |
| `price.iptuPaymentConditionId` | integer |  |  | Consulte `GET /v2/properties/catalog/iptu-payment-conditions`. |
| `alternativeReference` | string |  | maxLength=15; example="AP-100" | Referência auxiliar do imóvel no CRM, texto livre de até 15 caracteres. É o campo para guardar o código do imóvel no seu sistema. Não existe `propertyCode` na escrita: a criação descarta essa chave e o `PUT` a recusa com `400`. |
| `title` | string |  | maxLength=200; example="Apartamento 2 quartos em Moema" |  |
| `description` | string |  | maxLength=5000 | Obrigatória quando o imóvel for publicado no site. |
| `statusId` | integer |  | example=1 | Situação do imóvel. Consulte `GET /v2/properties/catalog/statuses`. Na criação só valem 1 (Ativo), 5 (Ficha) e 9 (Provisório); na troca, só as transições da tabela daquele catálogo. |
| `area` | object |  |  |  |
| `area.totalArea` | number |  | example=90 |  |
| `area.usableArea` | number |  | example=75.5 |  |
| `area.commonArea` | number |  |  |  |
| `detail` | object |  |  | Contagem de cômodos e vagas. Abaixo estão os mais usados; no `POST` e no `PUT` o bloco aceita também os outros cômodos do CRM (por exemplo `powderRooms`, `livingRooms`, `kitchens`, `serviceAreas`, `balconies` e `closets`). No `PATCH` só os sete campos abaixo são aceitos. |
| `detail.bedrooms` | integer |  | example=2 |  |
| `detail.suites` | integer |  | example=1 |  |
| `detail.bathrooms` | integer |  | example=2 |  |
| `detail.garages` | integer |  | example=1 |  |
| `detail.uncoveredGarages` | integer |  |  | Vagas descobertas. |
| `detail.parkingTypeId` | integer |  |  |  |
| `detail.parkingCharacteristicId` | integer |  |  |  |
| `subtypeId` | integer |  |  | Subtipo do imóvel no CRM. Esta API não tem catálogo de subtipos; envie só se já tiver o valor. |
| `categoryId` | integer |  |  | Categoria do imóvel no CRM. Esta API não tem catálogo de categorias; envie só se já tiver o valor. |
| `propertyStandardId` | integer |  |  | Consulte `GET /v2/properties/catalog/property-standards`. |
| `locationStandardId` | integer |  |  | Consulte `GET /v2/properties/catalog/location-standards`. |
| `faceId` | integer |  |  | Consulte `GET /v2/properties/catalog/faces`. |
| `positionId` | integer |  |  | Consulte `GET /v2/properties/catalog/positions`. |
| `commissions` | array<object> |  |  | Comissões de corretores da imobiliária. É aqui que se grava o **captador** (`commissionTypeId` 1); o usuário do `x-user-info` não vira captador. No `PUT` a lista vai inteira. Não aceito no `PATCH`. |
| `commissions[].userId` | integer | sim | example=559566 | `userId` do corretor em `GET /v2/agents`. |
| `commissions[].commissionTypeId` | integer | sim | example=1 | Consulte `GET /v2/properties/catalog/commission-types`. 1 = Captador. |
| `commissions[].sale` | boolean | sim |  | Vale para venda. |
| `commissions[].rental` | boolean | sim |  | Vale para locação. |
| `commissions[].percentage` | number |  | minimum=0; maximum=100 |  |
| `commissions[].mediaId` | integer |  |  |  |
| `commissions[].publicationDate` | string |  |  |  |
| `thirdPartyCommissions` | array<object> |  |  | Comissões de pessoas de fora da imobiliária (por exemplo um captador externo). No `PUT` a lista vai inteira. |
| `thirdPartyCommissions[].name` | string | sim | maxLength=64 |  |
| `thirdPartyCommissions[].phone` | string |  | maxLength=20 |  |
| `thirdPartyCommissions[].cpf` | string |  | maxLength=20 |  |
| `thirdPartyCommissions[].commissionTypeId` | integer | sim |  | Consulte `GET /v2/properties/catalog/commission-types`. |
| `thirdPartyCommissions[].sale` | boolean | sim |  |  |
| `thirdPartyCommissions[].rental` | boolean | sim |  |  |
| `thirdPartyCommissions[].percentage` | number |  | minimum=0; maximum=100 |  |
| `thirdPartyCommissions[].mediaId` | integer |  |  |  |
| `thirdPartyCommissions[].publicationDate` | string |  |  |  |
| `publication` | object |  |  | Onde o imóvel é publicado. Para aparecer no site, o imóvel precisa estar Ativo, com `advertise` e `publishOnSite` em `true` e `description` preenchida. |
| `publication.advertise` | boolean |  |  | Anunciar o imóvel. Com `false` a publicação no site é desligada. |
| `publication.publishOnSite` | boolean |  |  | Publicar no site da imobiliária. Exige `description`. |
| `publication.publishOnNetwork` | boolean |  |  |  |
| `publication.publishOnPartners` | boolean |  |  |  |
| `publication.publishOnImob` | boolean |  |  |  |
| `publication.publishPrintMedia` | boolean |  |  |  |
| `publication.useCustomSiteTitle` | boolean |  |  |  |
| `publication.automaticTitle` | boolean |  |  |  |
| `publication.videoLink` | string |  | maxLength=160 | Link do YouTube. |
| `publication.virtualTourLink` | string |  | maxLength=200 |  |
| `publication.printMediaDescription` | string |  | maxLength=3000 |  |
| `publication.siteValueDisplayId` | integer |  |  |  |


_Exemplo — exemplo:_
```json
{
  "typeId": 2,
  "purposeId": 1,
  "ownerId": 12345,
  "alternativeReference": "AP-100",
  "title": "Apartamento reformado em Moema",
  "price": {
    "saleValue": 920000
  },
  "address": {
    "streetId": 10,
    "number": "500",
    "commercialNeighborhoodId": 7
  }
}
```


**Respostas**

- **200** — Imóvel atualizado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** — `CONSENT_REQUIRED` quando a imobiliária não autorizou a edição de imóveis por parceiro (regra `update_property_consent`), ou `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `PropertyResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | integer | sim | example=77104021 | ID do imóvel no CRM. **Número**, não texto. Medido em 09/09/2026. O id do anúncio (`GET /v2/listings`) é outro e é texto com prefixo. |
| `propertyCode` | string |  | example="AP-100" |  |
| `title` | string |  | example="Apartamento 2 quartos em Moema" |  |
| `description` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |
| `typeId` | integer |  | example=2 |  |
| `purposeId` | integer |  | example=1 |  |
| `statusId` | integer |  | example=1 |  |
| `ownerId` | integer |  | example=12345 |  |
| `price` | object |  |  |  |
| `price.saleValue` | number |  | example=850000 |  |
| `price.rentalValue` | number |  |  |  |
| `price.condoFee` | number |  |  |  |
| `price.iptuValue` | number |  |  |  |
| `area` | object |  |  |  |
| `area.totalArea` | number |  |  |  |
| `area.usableArea` | number |  | example=75.5 |  |
| `area.commonArea` | number |  |  |  |
| `detail` | object |  |  |  |
| `detail.bedrooms` | integer |  | example=2 |  |
| `detail.suites` | integer |  | example=1 |  |
| `detail.bathrooms` | integer |  | example=2 |  |
| `detail.garages` | integer |  | example=1 |  |
| `createdAt` | string (date-time) |  |  |  |
| `updatedAt` | string (date-time) |  |  |  |



---

### `PATCH /v2/properties/{id}`
**Atualiza parcialmente um imóvel** — operationId `patchProperty`

_Autenticação: kenloApiKey + kenloUserInfo_

Atualização **parcial** (PATCH) do registro do imóvel no CRM. Apenas
os campos enviados são alterados. Para substituição completa, use
[PUT /v2/properties/{id}](/#operation/updateProperty).


Situação (`statusId`), tipo, subtipo e categoria (`typeId`, `subtypeId`,
`categoryId`), finalidade (`purposeId`), proprietário (`ownerId`), `title`,
`description`, `alternativeReference`, endereço por identificador, preço, área e, em
`detail`, só `bedrooms`, `suites`, `bathrooms`, `garages`, `uncoveredGarages`,
`parkingTypeId` e `parkingCharacteristicId`.

**Não aceita** padrão do imóvel (`propertyStandardId`), padrão de localização
(`locationStandardId`), face (`faceId`), posição (`positionId`) nem os outros cômodos
de `detail`. Para mudar esses campos use o [PUT](/#operation/updateProperty), que
manda o cadastro inteiro. Chave que o PATCH não conhece é recusada com `400`
nomeando a chave; nada é descartado em silêncio.


Não existe a situação "Inativo". Para tirar um imóvel das buscas e do site sem
apagá-lo — inclusive um cadastrado por engano — mude a situação por aqui para
**Suspenso** (2) ou **Cancelado** (7):

```json
{ "statusId": 7 }
```

É reversível e preserva o histórico. O [DELETE](/#operation/deleteProperty) apaga
o imóvel em definitivo.

Só valem as transições da tabela em
[GET /v2/properties/catalog/statuses](/#operation/getPropertyCatalogStatuses). Por
exemplo, Cancelado só volta para Ativo ou Provisório. Uma transição fora da tabela
responde `400` no campo `statusId`. Não marque como Vendido (3) ou Locado (8) um
imóvel que só deve sair do ar: essas situações têm outro significado no CRM.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do imóvel no CRM. É **numérico**. Medido em 09/09/2026: um imóvel criado recebeu `77104021`, e `PATCH /v2/properties/77104021` respondeu `200`. Não confunda com o id do **anúncio** (`GET /v2/listings`), que é um texto com prefixo, como `OPEN_PROPERTY_84499613`. São dois recursos diferentes. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `PropertyPatchRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `statusId` | integer |  |  | Situação do imóvel. Consulte `GET /v2/properties/catalog/statuses`. **Não copie valores de outra documentação** — leia o catálogo. |
| `typeId` | integer |  |  |  |
| `subtypeId` | integer |  |  |  |
| `categoryId` | integer |  |  |  |
| `purposeId` | integer |  |  | Finalidade. Consulte `GET /v2/properties/catalog/purposes`. |
| `ownerId` | integer |  |  | Proprietário (id numérico do cliente no CRM). |
| `title` | string |  | maxLength=200 |  |
| `description` | string |  | maxLength=5000 |  |
| `alternativeReference` | string |  | maxLength=15 |  |
| `address` | AddressWrite |  |  | Endereço aceito na **escrita** de imóvel. Duas formas, escolha uma: **a) Por texto** (a API resolve os identificadores para você): `street`, `number`, `neighborhood`, `city`, `state`, `postalCode`, `country`. **b) Por identificador** (se você já os tem, é o caminho mais rápido e não cria cadastro novo): `streetId`, `number`, `commercialNeighborhoodId`. Enviar `unparsedAddress` aqui é recusado com `400` — ele é campo de leitura. |
| `price` | object |  |  |  |
| `price.saleValue` | number |  |  |  |
| `price.rentalValue` | number |  |  |  |
| `price.condoFee` | number |  |  |  |
| `price.iptuValue` | number |  |  |  |
| `price.iptuPaymentConditionId` | integer |  |  |  |
| `area` | object |  |  |  |
| `area.totalArea` | number |  |  |  |
| `area.usableArea` | number |  |  |  |
| `area.commonArea` | number |  |  |  |
| `detail` | object |  |  | Só estes sete campos. Os outros cômodos mudam pelo `PUT`. |
| `detail.bedrooms` | integer |  |  |  |
| `detail.suites` | integer |  |  |  |
| `detail.bathrooms` | integer |  |  |  |
| `detail.garages` | integer |  |  |  |
| `detail.uncoveredGarages` | integer |  |  |  |
| `detail.parkingTypeId` | integer |  |  |  |
| `detail.parkingCharacteristicId` | integer |  |  |  |


_Exemplo — Tirar um imóvel de circulação (Cancelado):_
```json
{
  "statusId": 7
}
```

_Exemplo — Corrigir o preço:_
```json
{
  "price": {
    "saleValue": 880000
  }
}
```


**Respostas**

- **200** — Imóvel atualizado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** — `CONSENT_REQUIRED` quando a imobiliária não autorizou a edição de imóveis por parceiro (regra `update_property_consent`), ou `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `PropertyResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | integer | sim | example=77104021 | ID do imóvel no CRM. **Número**, não texto. Medido em 09/09/2026. O id do anúncio (`GET /v2/listings`) é outro e é texto com prefixo. |
| `propertyCode` | string |  | example="AP-100" |  |
| `title` | string |  | example="Apartamento 2 quartos em Moema" |  |
| `description` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |
| `typeId` | integer |  | example=2 |  |
| `purposeId` | integer |  | example=1 |  |
| `statusId` | integer |  | example=1 |  |
| `ownerId` | integer |  | example=12345 |  |
| `price` | object |  |  |  |
| `price.saleValue` | number |  | example=850000 |  |
| `price.rentalValue` | number |  |  |  |
| `price.condoFee` | number |  |  |  |
| `price.iptuValue` | number |  |  |  |
| `area` | object |  |  |  |
| `area.totalArea` | number |  |  |  |
| `area.usableArea` | number |  | example=75.5 |  |
| `area.commonArea` | number |  |  |  |
| `detail` | object |  |  |  |
| `detail.bedrooms` | integer |  | example=2 |  |
| `detail.suites` | integer |  | example=1 |  |
| `detail.bathrooms` | integer |  | example=2 |  |
| `detail.garages` | integer |  | example=1 |  |
| `createdAt` | string (date-time) |  |  |  |
| `updatedAt` | string (date-time) |  |  |  |



---

### `DELETE /v2/properties/{id}`
**Exclui um imóvel em definitivo** — operationId `deleteProperty`

_Autenticação: kenloApiKey + kenloUserInfo_

<strong style="color: tomato">Esta operação apaga o imóvel. Não há como desfazer.</strong>

O registro é removido do CRM junto com os detalhes, as fotos e a captação. O histórico
vai com ele. **Não é arquivamento e não é "marcar como excluído".**


Se o objetivo é tirar o imóvel das buscas e do site — inclusive no caso de um cadastro
feito por engano —, o caminho é
[PATCH /v2/properties/{id}](/#operation/patchProperty) com `statusId` 7 (Cancelado)
ou 2 (Suspenso).
É reversível, preserva o histórico, e resolve o mesmo problema.

Use o `DELETE` apenas quando a exigência for a remoção do dado de fato.


Três travas, em série. As três precisam deixar passar:

1. **A Kenlo libera a rota para o seu contrato.** Sem essa liberação, a chamada é
   recusada com `403` antes de qualquer regra de negócio. Se você precisa dela, fale
   com o seu contato na Kenlo — não é defeito.
2. **A imobiliária marcou "Deletar imóveis"** nas Permissões compartilhadas dela. Sem
   isso, a chamada é recusada com `403 CONSENT_REQUIRED`.
3. **A rota está ligada no ambiente.** Em produção ela está ligada. Num ambiente em
   que não estiver, ela responde `404`.

A ausência de resposta conta como **não**: uma imobiliária que nunca abriu essa tela
também recebe `403`. Para uma operação irreversível, essa é a falha correta.

A autorização é por imobiliária **e** por parceiro. Uma imobiliária pode liberar a
exclusão para um parceiro e negar para outro.


Só é possível excluir imóvel da imobiliária autenticada no `x-user-info`. Um `id` de
outra imobiliária devolve `404`, e não `403`, de propósito: a resposta não confirma a
existência de registro alheio.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do imóvel no CRM. É **numérico**. Medido em 09/09/2026: um imóvel criado recebeu `77104021`, e `PATCH /v2/properties/77104021` respondeu `200`. Não confunda com o id do **anúncio** (`GET /v2/listings`), que é um texto com prefixo, como `OPEN_PROPERTY_84499613`. São dois recursos diferentes. |

**Respostas**

- **204** — Imóvel excluído. Sem corpo na resposta.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** — A imobiliária não autorizou exclusão de imóvel por parceiro.
- **404** — Imóvel inexistente, imóvel de outra imobiliária, **ou** a rota não está ligada no ambiente. Rota não liberada para o seu contrato devolve `403`, e não `404`.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

---

## Media

Mídias de imóveis (foto/vídeo/planta/tour). Hoje o backend suporta apenas
foto; demais tipos retornam `422`. Anexada ao recurso Property como
sub-recurso REST.

### `POST /v2/properties/{id}/media`
**Envia uma mídia ao imóvel** — operationId `createPropertyMedia`

_Autenticação: kenloApiKey + kenloUserInfo_

Upload de mídia para o imóvel via `multipart/form-data`. O tipo é
definido pelo campo `type` no body — atualmente apenas `photo` é
suportado (JPEG/PNG, máx 5MB); demais tipos retornam `422`.

**Campos opcionais:** `caption`, `description`, `order`, `featured`
(booleano), `visible` (booleano), `isVertical` (booleano).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do imóvel no CRM. É **numérico**. Medido em 09/09/2026: um imóvel criado recebeu `77104021`, e `PATCH /v2/properties/77104021` respondeu `200`. Não confunda com o id do **anúncio** (`GET /v2/listings`), que é um texto com prefixo, como `OPEN_PROPERTY_84499613`. São dois recursos diferentes. |

**Corpo da requisição** (obrigatório)

Content-Type `multipart/form-data` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `type` | string (enum: `photo`, `video`, `floor_plan`, `tour`) | sim |  | Tipo da mídia. Hoje só `photo` aceito; demais retornam 422. |
| `file` | string (binary) | sim |  | Arquivo da mídia (JPEG/PNG, máx 5MB). |
| `caption` | string |  | example="Fachada do edifício" |  |
| `description` | string |  |  |  |
| `order` | integer |  | example=1 |  |
| `featured` | boolean |  | example=true |  |
| `visible` | boolean |  | example=true |  |
| `isVertical` | boolean |  |  |  |



**Respostas**

- **201** — Mídia criada. **A resposta não devolve os metadados que você enviou** — só a confirmação, o identificador e a URL servida. Medido em 09/09/2026.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `MediaUploadedResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `success` | boolean | sim | example=true | Confirmação da operação. Vem `true` no `201`. |
| `idImovelFoto` | integer | sim | example=943817406 | ID da foto. **Número.** É este valor que vai no `{mediaId}` do `PUT` e do `DELETE`. Na busca de imóveis o mesmo id aparece como `photoId`. |
| `url` | string (uri) | sim | example="https://lh3.googleusercontent.com/MuGf2M_jPZZblSi2osTGOATEpDvvcEMsdZi71VtGxGdqN4OIj2lKdhF2pZFeqJ_8jpefFCGmQB0-b2P3c-6F659uHqMceEnHkqG3S_hIMhw038U=s800" | URL servida da imagem. O sufixo (`=s800`) define o tamanho pedido. |


_Exemplo — exemplo:_
```json
{
  "success": true,
  "idImovelFoto": 943817406,
  "url": "https://lh3.googleusercontent.com/MuGf2M_jPZZblSi2osTGOATEpDvvcEMsdZi71VtGxGdqN4OIj2lKdhF2pZFeqJ_8jpefFCGmQB0-b2P3c-6F659uHqMceEnHkqG3S_hIMhw038U=s800"
}
```


---

### `PUT /v2/properties/{id}/media/{mediaId}`
**Atualiza metadados de uma mídia** — operationId `updatePropertyMedia`

_Autenticação: kenloApiKey + kenloUserInfo_

Atualiza os metadados da mídia (`caption`, `description`, `order`,
`featured`, `visible`, `isVertical`). Não permite trocar o arquivo —
para isso, exclua via
[DELETE](/#operation/deletePropertyMedia) e crie nova.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do imóvel no CRM. É **numérico**. Medido em 09/09/2026: um imóvel criado recebeu `77104021`, e `PATCH /v2/properties/77104021` respondeu `200`. Não confunda com o id do **anúncio** (`GET /v2/listings`), que é um texto com prefixo, como `OPEN_PROPERTY_84499613`. São dois recursos diferentes. |
| `mediaId` | path | integer | sim |  | ID da mídia. É **numérico**, e vem no campo `idImovelFoto` da resposta de `POST /v2/properties/{id}/media`. Medido em 09/09/2026: a foto `943817406` aceitou `PUT` (`204`) e `DELETE` (`204`). Na busca de imóveis o mesmo identificador aparece com **outro nome**, `photoId`, dentro do array `photos`. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `caption` | string |  |  |  |
| `description` | string |  |  |  |
| `order` | integer |  |  |  |
| `featured` | boolean |  |  |  |
| `visible` | boolean |  |  |  |
| `isVertical` | boolean |  |  |  |


_Exemplo — exemplo:_
```json
{
  "caption": "Vista da sala de estar",
  "featured": false,
  "order": 3
}
```


**Respostas**

- **204** — Mídia atualizada. **Sem corpo de resposta** — medido em 09/09/2026: o `PUT` devolve `204` e nada mais. Para conferir o resultado, releia as fotos do imóvel em [GET /v2/properties](/#operation/listProperties).
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

---

### `DELETE /v2/properties/{id}/media/{mediaId}`
**Remove uma mídia** — operationId `deletePropertyMedia`

_Autenticação: kenloApiKey + kenloUserInfo_

Remove a mídia do imóvel definitivamente. Idempotente — chamadas em sequência continuam retornando `204`.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do imóvel no CRM. É **numérico**. Medido em 09/09/2026: um imóvel criado recebeu `77104021`, e `PATCH /v2/properties/77104021` respondeu `200`. Não confunda com o id do **anúncio** (`GET /v2/listings`), que é um texto com prefixo, como `OPEN_PROPERTY_84499613`. São dois recursos diferentes. |
| `mediaId` | path | integer | sim |  | ID da mídia. É **numérico**, e vem no campo `idImovelFoto` da resposta de `POST /v2/properties/{id}/media`. Medido em 09/09/2026: a foto `943817406` aceitou `PUT` (`204`) e `DELETE` (`204`). Na busca de imóveis o mesmo identificador aparece com **outro nome**, `photoId`, dentro do array `photos`. |

**Respostas**

- **204** — Mídia removida (sem corpo).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

---

## Listings

Anúncio publicado nos canais. Leitura do índice de canais com endereço
estruturado no vocabulário **RESO** e envelope de paginação unificado.

### `GET /v2/listings`
**Lista anúncios dos canais** — operationId `listListings`

_Autenticação: kenloApiKey + kenloUserInfo_

Lê o índice de anúncios publicados nos canais (Elasticsearch). É o
endpoint indicado para **portais** e para **inteligência de
mercado** — payload otimizado para alta frequência, com endereço
estruturado no vocabulário **RESO** e envelope de paginação
unificado.

Para o registro do imóvel no CRM (escrita, ciclo de vida), use
[GET /v2/properties](/#operation/listProperties).

> **`agencyId` é obrigatório.** Sem ele a chamada é recusada com
> `RequiredFieldError`. A documentação anterior não o listava.

**Ordenação**

- Sem `sort`: a ordem de sempre, pelo identificador do anúncio. Com
  `finalityType`, primeiro pelo preço (menor para o maior).
- Com `sort=updatedAt` ou `sort=createdAt`: pela data pedida, na direção de
  `order` (padrão `desc`, do mais recente para o mais antigo). O `sort`
  vence a ordem por preço.
- Valor desconhecido em `sort` ou `order` é ignorado (vale a ordem padrão).

**Percorrer a carteira inteira**

A paginação por `page` tem limite de profundidade: passou de 5.000 itens
pulados (por volta da página 50 com `pageSize=100`), a chamada responde
`400` (`DeepPaginationError`). Para ir além,
use o cursor: leia `pagination.nextCursor` da resposta e mande na próxima
chamada em `cursor`, com os mesmos filtros e a mesma ordenação, até
`nextCursor` vir `null`.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `agencyId` | query | string | sim |  | Identificador da imobiliária. **Obrigatório.** |
| `page` | query | integer |  | default=1; minimum=1 | Página 1-based. Default `1`. |
| `pageSize` | query | integer |  | default=20; minimum=1; maximum=100 | Tamanho da página. Default `20`, máximo `100`. |
| `cursor` | query | string |  |  | Cursor opaco devolvido em `pagination.nextCursor` na resposta anterior. Ausente = primeira página. Mantenha os mesmos filtros, `sort` e `order` de quando o cursor foi gerado. |
| `sort` | query | string (enum: `updatedAt`, `createdAt`) |  |  | Ordena pela data: `updatedAt` (última atualização do anúncio) ou `createdAt` (cadastro). Também aceita `updateAt` e `createAt`, os nomes que aparecem em `details.location` da resposta. Ausente ou outro valor: ordem padrão. |
| `order` | query | string (enum: `asc`, `desc`) |  | default="desc" | Direção da ordenação por data; só vale junto com `sort`. Outro valor é ignorado. |
| `q` | query | string |  |  | Busca textual livre. |
| `city` | query | string |  |  |  |
| `neighborhood` | query | string |  |  |  |
| `finalityType` | query | string (enum: `venda`, `aluguel`) |  |  |  |
| `salesStart` | query | number |  |  |  |
| `salesEnd` | query | number |  |  |  |
| `rentalStart` | query | number |  |  |  |
| `rentalEnd` | query | number |  |  |  |
| `publishedOnSite` | query | boolean |  |  | Filtra pela presença no site da imobiliária. `true` traz só os anúncios publicados no site; `false`, só os que estão apenas em portais. Ausente traz os dois. |

**Respostas**

- **200** — Lista paginada de anúncios.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `ListingListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<Listing> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "id": "OPEN_PROPERTY_84499613",
      "propertyCode": "AP-100",
      "registrationNumber": "",
      "title": "Apartamento 2 quartos em Moema",
      "purpose": "FOR_RENT",
      "purposes": [
        "FOR_SALE",
        "FOR_RENT"
      ],
      "media": {
        "image": [
          {
            "caption": "",
            "isPrimary": true,
            "url": "https://cdn.example.com/ap-100/1.jpg"
          }
        ],
        "video": [],
        "imageCondo": []
      },
      "details": {
        "usageType": "Residential",
        "propertyType": "Apartamento",
        "description": "Apartamento com varanda gourmet.",
        "bedrooms": 2,
        "bathrooms": 2,
        "floors": 1,
        "buildings": 1,
        "suites": 1,
        "highlightLevel": "NORMAL",
        "pretension": {
          "value": 850000,
          "currency": "BRL"
        },
        "pricing": {
          "rentPrice": {
            "value": 3200,
            "currency": "BRL"
          },
          "rentPeriod": "MONTHLY",
          "salePrice": {
            "value": 850000,
            "currency": "BRL"
          },
          "condoPrice": {
            "value": 900,
            "currency": "BRL"
          },
          "iptuNotPaid": false,
          "iptuList": [
            {
              "installmentAmount": {
                "value": 120,
                "currency": "BRL"
              },
              "installmentQuantity": 10
            }
          ]
        },
        "area": {
          "unit": "square metres",
          "valueTotal": 90,
          "valueUsable": 75.5
        },
        "garage": {
          "type": "Parking Space",
          "value": 1
        },
        "features": [
          "Piscina"
        ],
        "location": {
          "type": "Street",
          "country": {
            "abbreviation": "BR",
            "value": "Brasil"
          },
          "state": {
            "abbreviation": "SP",
            "value": "São Paulo"
          },
          "city": "São Paulo",
          "zone": "Sul",
          "neighborhood": "Moema",
          "fullLocation": {
            "address": "R. Inhambu",
            "streetNumber": "500",
            "complement": "",
            "postalCode": "04520-010",
            "latitude": "-23.6",
            "longitude": "-46.66"
          }
        },
        "createAt": "2026-09-01T12:00:00.000Z",
        "updateAt": "2026-10-20T08:30:00.000Z"
      },
      "brokersCaptured": {
        "name": "",
        "email": "",
        "phone": "",
        "photo": ""
      },
      "owner": [],
      "address": {
        "unparsedAddress": "R. Inhambu, 500, Moema, São Paulo - SP, 04520-010",
        "streetName": "R. Inhambu",
        "streetNumber": "500",
        "neighborhood": "Moema",
        "city": "São Paulo",
        "stateOrProvince": "SP",
        "postalCode": "04520-010",
        "country": "BR",
        "latitude": "-23.6",
        "longitude": "-46.66"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "total": 1342,
    "totalPages": 68,
    "nextCursor": "eyJzZWFyY2hBZnRlciI6WzE3MjY3NjAwMDAwMDAsIk9QRU5fUFJPUEVSVFlfODQ0OTk2MTMiXX0"
  }
}
```


---

### `GET /v2/listings/{id}`
**Obtém um anúncio por id** — operationId `getListing`

_Autenticação: kenloApiKey + kenloUserInfo_

Retorna o detalhe completo do anúncio publicado a partir do ID
canônico. Para buscar pelo par `(agencyId, propertyCode)`, use
[GET /v2/listings/{agencyId}/{propertyCode}](/#operation/getListingByCode).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | string | sim |  | ID do anúncio. **Texto com prefixo**, não número — medido em 09/09/2026: `OPEN_PROPERTY_84499613`, vindo de `GET /v2/listings`. Não é o id do imóvel no CRM, que é numérico. |

**Respostas**

- **200** — Detalhe do anúncio.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `ListingDetailResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `provider` | object | sim |  |  |
| `provider.correlationAudit` | string |  |  | Id de rastreio da requisição. |
| `provider.agencyId` | integer |  |  |  |
| `provider.creci` | string |  |  |  |
| `provider.website` | string |  |  |  |
| `provider.agencyBranch` | string |  |  |  |
| `provider.requestDate` | string (date-time) |  |  |  |
| `provider.name` | string |  |  |  |
| `provider.email` | string |  |  |  |
| `provider.telephone` | string |  |  |  |
| `properties` | array<Listing> | sim | maxItems=1; minItems=1 |  |



---

### `GET /v2/listings/{agencyId}/{propertyCode}`
**Obtém um anúncio por agência + código** — operationId `getListingByCode`

_Autenticação: kenloApiKey + kenloUserInfo_

Path dedicado por **chave de negócio**. Útil quando o sistema
externo conhece o `propertyCode` original mas não o ID canônico.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `agencyId` | path | integer | sim |  |  |
| `propertyCode` | path | string | sim |  |  |

**Respostas**

- **200** — Detalhe do anúncio.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `ListingDetailResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `provider` | object | sim |  |  |
| `provider.correlationAudit` | string |  |  | Id de rastreio da requisição. |
| `provider.agencyId` | integer |  |  |  |
| `provider.creci` | string |  |  |  |
| `provider.website` | string |  |  |  |
| `provider.agencyBranch` | string |  |  |  |
| `provider.requestDate` | string (date-time) |  |  |  |
| `provider.name` | string |  |  |  |
| `provider.email` | string |  |  |  |
| `provider.telephone` | string |  |  |  |
| `properties` | array<Listing> | sim | maxItems=1; minItems=1 |  |



---

## Customers

Clientes — proprietários, leads e corretores. Substitui o
`customers` da v1 sob as convenções v2. Use `?expand=all` no POST para
criar com sub-recursos (substituindo `POST /v1/customers/createall`).

### `POST /v2/customers`
**Cria um cliente** — operationId `createCustomer`

_Autenticação: kenloApiKey + kenloUserInfo_

Cria um cliente. Sem parâmetros, comporta-se como
`POST /v1/customers`. Com `?expand=all`, executa o fluxo completo
(cliente + sub-recursos como endereços, telefones, interesses),
substituindo o antigo `POST /v1/customers/createall`.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `expand` | query | string (enum: `all`) |  |  | Use `all` para criar com sub-recursos. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `CustomerRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Maria Silva" |  |
| `personType` | integer |  | example=1 | 1=PF, 2=PJ |
| `cpf` | string |  | example="111.444.777-35" | CPF válido com 11 dígitos (formatação livre). |
| `cnpj` | string |  |  |  |
| `mediaId` | integer |  | example=1 | ID da mídia/origem do cliente. Obrigatório. |
| `email` | string (email) |  | example="maria@example.com" |  |
| `phone` | string |  | example="+5511999990000" |  |
| `role` | string (enum: `owner`, `client`, `lead`, `broker`) |  | example="client" |  |


_Exemplo — exemplo:_
```json
{
  "name": "Maria Silva",
  "personType": 1,
  "cpf": "111.444.777-35",
  "mediaId": 1,
  "role": "client",
  "email": "maria@example.com",
  "phone": "+5511999990000"
}
```


**Respostas**

- **201** — Cliente criado. **A resposta traz apenas a identificação**, não o cadastro inteiro — e o identificador vem em `clientId`, não em `id`. Para o cadastro completo, chame [GET /v2/customers/{id}](/#operation/getCustomer). O valor de `clientId` é o que você usa como `ownerId` ao criar um imóvel em [POST /v2/properties](/#operation/createProperty).
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `CustomerCreatedResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `clientId` | integer | sim | example=77117211 | Identificador numérico do cliente no CRM. Use este valor como `ownerId` em `POST /v2/properties`. |
| `reference` | string |  | example="280814" | Código de referência do cliente no CRM. |
| `initials` | string |  | example="CP" | Iniciais do nome, geradas pelo CRM. |


_Exemplo — exemplo:_
```json
{
  "clientId": 77117211,
  "reference": "280814",
  "initials": "CP"
}
```


---

### `GET /v2/customers`
**Lista clientes** — operationId `listCustomers`

_Autenticação: kenloApiKey + kenloUserInfo_

Lista clientes da imobiliária com a paginação padrão da v2.

**Sem `q`** a listagem vem do cadastro do CRM e cada item traz `id`, `name`,
`isActive`, `reference` e `agencyId`.

**Com `q`** a busca é textual (nome, telefone ou e-mail, em qualquer combinação —
ex.: `q=maria`, `q=11999990000`, `q=maria@example.com`) e roda no índice de busca
do CRM. Cada item traz `id`, `name`, `isActive`, `phone` e `updatedAt`; `reference`
e `agencyId` não estão nesse índice. O resultado é sempre limitado à imobiliária
da credencial. A resposta tem o **mesmo envelope** `data[]` + `pagination` nos
dois casos.

Os campos de contato e perfil aceitos na escrita (`cpf`, `cnpj`, `email`,
`personType`, `mediaId`, `role`) **ainda não são devolvidos na leitura** — nem
aqui nem em `GET /v2/customers/{id}` — porque o CRM não os expõe nessas
consultas. O filtro `role` é aceito mas ainda não é aplicado pelo CRM.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `page` | query | integer |  | default=1; minimum=1 | Página 1-based. Default `1`. |
| `pageSize` | query | integer |  | default=20; minimum=1; maximum=100 | Tamanho da página. Default `20`, máximo `100`. |
| `sort` | query | string |  |  | Campo de ordenação. |
| `order` | query | string (enum: `asc`, `desc`) |  | default="desc" | Direção de ordenação. |
| `q` | query | string |  |  | Busca textual livre. |
| `role` | query | string (enum: `owner`, `client`, `lead`, `broker`) |  |  |  |

**Respostas**

- **200** — Lista paginada de clientes.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** — `CONSENT_REQUIRED` quando a imobiliária não autorizou o acesso do parceiro aos clientes (regra `customer_data_consent`), ou `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `CustomerListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<CustomerResponse> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "id": "77117221",
      "name": "Maria Silva",
      "isActive": true,
      "reference": "280814",
      "agencyId": "46446"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "total": 42,
    "totalPages": 3
  }
}
```


---

### `GET /v2/customers/{id}`
**Obtém um cliente por id** — operationId `getCustomer`

_Autenticação: kenloApiKey + kenloUserInfo_

Retorna o cadastro resumido de um cliente (`id`, `name`, `isActive`, `reference`,
`agencyId`). Os campos de contato e perfil (`cpf`, `email`, `phone`, `role`, ...)
ainda não são devolvidos na leitura — ver [GET /v2/customers](/#operation/listCustomers).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do cliente no CRM. É **numérico**. Medido em 09/09/2026: `GET /v2/customers/77117221` respondeu `200`. Atenção à assimetria: a **criação** devolve esse número no campo `clientId` (`{"clientId":77117221,...}`), e a **leitura** devolve o mesmo valor no campo `id`, mas como texto (`{"id":"77117221",...}`). Os dois valores são iguais. |
| `expand` | query | string (enum: `all`) |  |  |  |

**Respostas**

- **200** — Detalhe do cliente.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** — `CONSENT_REQUIRED` quando a imobiliária não autorizou o acesso do parceiro aos clientes (regra `customer_data_consent`), ou `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `CustomerResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string | sim | example="77117221" | ID do cliente. Vem como **texto de dígitos** nesta leitura — medido em 09/09/2026: `{"id":"77117221",...}`. É o mesmo valor que a criação devolve em `clientId`, ali como número. |
| `name` | string | sim | example="Maria Silva" |  |
| `isActive` | boolean |  | example=true |  |
| `reference` | string |  | example="280814" | Código de referência do cliente no CRM. Ausente na busca com `q`. |
| `agencyId` | string |  | example="46446" | ID da imobiliária dona do cadastro. Ausente na busca com `q`. |
| `phone` | string |  | example="11999990000" | Telefone principal, só dígitos. Presente apenas na busca com `q`. |
| `updatedAt` | string (date-time) |  |  | Presente apenas na busca com `q`. |



---

### `PUT /v2/customers/{id}`
**Atualiza um cliente** — operationId `updateCustomer`

_Autenticação: kenloApiKey + kenloUserInfo_

Substitui os dados base do cliente. Com `?expand=all`, atualiza
também sub-recursos (substitui `PUT /v1/customers/updateall`).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do cliente no CRM. É **numérico**. Medido em 09/09/2026: `GET /v2/customers/77117221` respondeu `200`. Atenção à assimetria: a **criação** devolve esse número no campo `clientId` (`{"clientId":77117221,...}`), e a **leitura** devolve o mesmo valor no campo `id`, mas como texto (`{"id":"77117221",...}`). Os dois valores são iguais. |
| `expand` | query | string (enum: `all`) |  |  |  |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `CustomerRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Maria Silva" |  |
| `personType` | integer |  | example=1 | 1=PF, 2=PJ |
| `cpf` | string |  | example="111.444.777-35" | CPF válido com 11 dígitos (formatação livre). |
| `cnpj` | string |  |  |  |
| `mediaId` | integer |  | example=1 | ID da mídia/origem do cliente. Obrigatório. |
| `email` | string (email) |  | example="maria@example.com" |  |
| `phone` | string |  | example="+5511999990000" |  |
| `role` | string (enum: `owner`, `client`, `lead`, `broker`) |  | example="client" |  |


_Exemplo — exemplo:_
```json
{
  "name": "Maria S. Souza",
  "email": "maria.souza@example.com"
}
```


**Respostas**

- **200** — Cliente atualizado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `CustomerResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string | sim | example="77117221" | ID do cliente. Vem como **texto de dígitos** nesta leitura — medido em 09/09/2026: `{"id":"77117221",...}`. É o mesmo valor que a criação devolve em `clientId`, ali como número. |
| `name` | string | sim | example="Maria Silva" |  |
| `isActive` | boolean |  | example=true |  |
| `reference` | string |  | example="280814" | Código de referência do cliente no CRM. Ausente na busca com `q`. |
| `agencyId` | string |  | example="46446" | ID da imobiliária dona do cadastro. Ausente na busca com `q`. |
| `phone` | string |  | example="11999990000" | Telefone principal, só dígitos. Presente apenas na busca com `q`. |
| `updatedAt` | string (date-time) |  |  | Presente apenas na busca com `q`. |


_Exemplo — exemplo:_
```json
{
  "id": "77117221",
  "name": "Maria S. Souza"
}
```


---

## Developments

Empreendimentos com torres, unidades, detalhes e combos. Migração de
`enterprises` da v1 com naming unificado (`developmentId/towerId/unitId`).

### `POST /v2/developments`
**Cria um empreendimento** — operationId `createDevelopment`

_Autenticação: kenloApiKey + kenloUserInfo_

Cria um empreendimento. Sub-recursos (torres, unidades, detalhes, combos) são criados em endpoints próprios.

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `DevelopmentRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Edifício Acácia" |  |
| `description` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |
| `statusId` | integer |  | example=1 |  |
| `phaseId` | integer |  | example=2 |  |
| `facadeId` | integer |  |  |  |
| `propertyStandardId` | integer |  |  |  |
| `partnerId` | integer |  |  |  |


_Exemplo — exemplo:_
```json
{
  "name": "Edifício Acácia",
  "address": {
    "unparsedAddress": "R. Acácia, 100, Itaim Bibi, São Paulo - SP, 04532-061"
  },
  "statusId": 1,
  "phaseId": 2
}
```


**Respostas**

- **201** — Empreendimento criado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `DevelopmentRequest & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Edifício Acácia" |  |
| `description` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |
| `statusId` | integer |  | example=1 |  |
| `phaseId` | integer |  | example=2 |  |
| `facadeId` | integer |  |  |  |
| `propertyStandardId` | integer |  |  |  |
| `partnerId` | integer |  |  |  |
| `id` | string | sim | example="d_001" |  |
| `createdAt` | string (date-time) |  |  |  |
| `updatedAt` | string (date-time) |  |  |  |


_Exemplo — exemplo:_
```json
{
  "id": "d_001",
  "name": "Edifício Acácia"
}
```


---

### `GET /v2/developments`
**Lista empreendimentos** — operationId `listDevelopments`

_Autenticação: kenloApiKey + kenloUserInfo_

Lista paginada com filtros por status, fase, cidade e busca textual.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `page` | query | integer |  | default=1; minimum=1 | Página 1-based. Default `1`. |
| `pageSize` | query | integer |  | default=20; minimum=1; maximum=100 | Tamanho da página. Default `20`, máximo `100`. |
| `sort` | query | string |  |  | Campo de ordenação. |
| `order` | query | string (enum: `asc`, `desc`) |  | default="desc" | Direção de ordenação. |
| `q` | query | string |  |  | Busca textual livre. |
| `statusId` | query | integer |  |  |  |
| `phaseId` | query | integer |  |  |  |
| `city` | query | string |  |  |  |

**Respostas**

- **200** — Lista paginada de empreendimentos.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `DevelopmentListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<DevelopmentRequest & object> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |



---

### `GET /v2/developments/{developmentId}`
**Obtém um empreendimento** — operationId `getDevelopment`

_Autenticação: kenloApiKey + kenloUserInfo_

Detalhe completo do empreendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |

**Respostas**

- **200** — Detalhe do empreendimento.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `DevelopmentRequest & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Edifício Acácia" |  |
| `description` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |
| `statusId` | integer |  | example=1 |  |
| `phaseId` | integer |  | example=2 |  |
| `facadeId` | integer |  |  |  |
| `propertyStandardId` | integer |  |  |  |
| `partnerId` | integer |  |  |  |
| `id` | string | sim | example="d_001" |  |
| `createdAt` | string (date-time) |  |  |  |
| `updatedAt` | string (date-time) |  |  |  |



---

### `PUT /v2/developments/{developmentId}`
**Atualiza um empreendimento** — operationId `updateDevelopment`

_Autenticação: kenloApiKey + kenloUserInfo_

Substituição completa dos dados base do empreendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `DevelopmentRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Edifício Acácia" |  |
| `description` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |
| `statusId` | integer |  | example=1 |  |
| `phaseId` | integer |  | example=2 |  |
| `facadeId` | integer |  |  |  |
| `propertyStandardId` | integer |  |  |  |
| `partnerId` | integer |  |  |  |



**Respostas**

- **200** — Empreendimento atualizado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `DevelopmentRequest & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Edifício Acácia" |  |
| `description` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |
| `statusId` | integer |  | example=1 |  |
| `phaseId` | integer |  | example=2 |  |
| `facadeId` | integer |  |  |  |
| `propertyStandardId` | integer |  |  |  |
| `partnerId` | integer |  |  |  |
| `id` | string | sim | example="d_001" |  |
| `createdAt` | string (date-time) |  |  |  |
| `updatedAt` | string (date-time) |  |  |  |



---

### `POST /v2/developments/{developmentId}/towers`
**Cria uma torre** — operationId `createDevelopmentTower`

_Autenticação: kenloApiKey + kenloUserInfo_

Cria uma torre dentro do empreendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `TowerRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Torre A" |  |
| `floorsCount` | integer |  | example=22 |  |
| `unitsPerFloor` | integer |  | example=4 |  |


_Exemplo — exemplo:_
```json
{
  "name": "Torre A",
  "floorsCount": 22,
  "unitsPerFloor": 4
}
```


**Respostas**

- **201** — Torre criada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `TowerRequest & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Torre A" |  |
| `floorsCount` | integer |  | example=22 |  |
| `unitsPerFloor` | integer |  | example=4 |  |
| `id` | string | sim | example="t_001" |  |



---

### `GET /v2/developments/{developmentId}/towers`
**Lista torres** — operationId `listDevelopmentTowers`

_Autenticação: kenloApiKey + kenloUserInfo_

Lista paginada de torres do empreendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |
| `page` | query | integer |  | default=1; minimum=1 | Página 1-based. Default `1`. |
| `pageSize` | query | integer |  | default=20; minimum=1; maximum=100 | Tamanho da página. Default `20`, máximo `100`. |

**Respostas**

- **200** — Lista paginada de torres.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `TowerListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<TowerRequest & object> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |



---

### `GET /v2/developments/{developmentId}/towers/{towerId}`
**Obtém uma torre** — operationId `getDevelopmentTower`

_Autenticação: kenloApiKey + kenloUserInfo_

Detalhe da torre dentro do empreendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |
| `towerId` | path | integer | sim |  | ID da torre. É **numérico** e vem no campo `idEnterprise` da resposta de `GET /v2/developments/{developmentId}/towers` — a torre é um empreendimento filho, com `idParentEnterprise` apontando para o pai. Medido em 09/09/2026: o empreendimento `12379830` tem a torre `12379831`. |

**Respostas**

- **200** — Detalhe da torre.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `TowerRequest & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Torre A" |  |
| `floorsCount` | integer |  | example=22 |  |
| `unitsPerFloor` | integer |  | example=4 |  |
| `id` | string | sim | example="t_001" |  |



---

### `PUT /v2/developments/{developmentId}/towers/{towerId}`
**Atualiza uma torre** — operationId `updateDevelopmentTower`

_Autenticação: kenloApiKey + kenloUserInfo_

Substituição completa da torre.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |
| `towerId` | path | integer | sim |  | ID da torre. É **numérico** e vem no campo `idEnterprise` da resposta de `GET /v2/developments/{developmentId}/towers` — a torre é um empreendimento filho, com `idParentEnterprise` apontando para o pai. Medido em 09/09/2026: o empreendimento `12379830` tem a torre `12379831`. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `TowerRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Torre A" |  |
| `floorsCount` | integer |  | example=22 |  |
| `unitsPerFloor` | integer |  | example=4 |  |



**Respostas**

- **200** — Torre atualizada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `TowerRequest & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Torre A" |  |
| `floorsCount` | integer |  | example=22 |  |
| `unitsPerFloor` | integer |  | example=4 |  |
| `id` | string | sim | example="t_001" |  |



---

### `GET /v2/developments/{developmentId}/details`
**Lista detalhes do empreendimento** — operationId `listDevelopmentDetails`

_Autenticação: kenloApiKey + kenloUserInfo_

Lista os atributos técnicos (detalhes) do empreendimento (vagas, lazer, segurança etc.).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |

**Respostas**

- **200** — Lista de detalhes.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).

**Corpo da resposta 200** (`application/json`) — schema `array<DevelopmentDetail>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].idDetail` | integer | sim | example=12 |  |
| `[].name` | string |  | example="Vagas de garagem" |  |
| `[].variableType` | string (enum: `Boolean`, `Decimal`, `Int32`) |  |  |  |
| `[].value` | boolean \| number |  |  | Valor conforme `variableType` (`Boolean` → boolean, `Decimal` ou `Int32` → number). |
| `[].value — variante 1` | boolean |  |  |  |
| `[].value — variante 2` | number |  |  |  |



---

### `PUT /v2/developments/{developmentId}/details`
**Define detalhes do empreendimento** — operationId `upsertDevelopmentDetails`

_Autenticação: kenloApiKey + kenloUserInfo_

**Upsert** dos detalhes (replacement set). O conjunto enviado
substitui completamente os detalhes anteriores.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `array<DevelopmentDetail>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].idDetail` | integer | sim | example=12 |  |
| `[].name` | string |  | example="Vagas de garagem" |  |
| `[].variableType` | string (enum: `Boolean`, `Decimal`, `Int32`) |  |  |  |
| `[].value` | boolean \| number |  |  | Valor conforme `variableType` (`Boolean` → boolean, `Decimal` ou `Int32` → number). |
| `[].value — variante 1` | boolean |  |  |  |
| `[].value — variante 2` | number |  |  |  |


_Exemplo — exemplo:_
```json
[
  {
    "idDetail": 12,
    "value": true
  },
  {
    "idDetail": 18,
    "value": 4
  }
]
```


**Respostas**

- **200** — Detalhes atualizados.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.

**Corpo da resposta 200** (`application/json`) — schema `array<DevelopmentDetail>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].idDetail` | integer | sim | example=12 |  |
| `[].name` | string |  | example="Vagas de garagem" |  |
| `[].variableType` | string (enum: `Boolean`, `Decimal`, `Int32`) |  |  |  |
| `[].value` | boolean \| number |  |  | Valor conforme `variableType` (`Boolean` → boolean, `Decimal` ou `Int32` → number). |
| `[].value — variante 1` | boolean |  |  |  |
| `[].value — variante 2` | number |  |  |  |



---

### `GET /v2/developments/{developmentId}/combos`
**Lista combos do empreendimento** — operationId `listDevelopmentCombos`

_Autenticação: kenloApiKey + kenloUserInfo_

Lista os combos (conjuntos pré-definidos de unidades) do empreendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |

**Respostas**

- **200** — Lista de combos.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).

**Corpo da resposta 200** (`application/json`) — schema `array<DevelopmentCombo>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].id` | string |  |  |  |
| `[].name` | string |  | example="2 dormitórios, 60-70m²" |  |
| `[].unitsCount` | integer |  |  |  |



---

### `PUT /v2/developments/{developmentId}/combos`
**Define combos do empreendimento** — operationId `setDevelopmentCombos`

_Autenticação: kenloApiKey + kenloUserInfo_

Substituição completa dos combos do empreendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `array<DevelopmentCombo>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].id` | string |  |  |  |
| `[].name` | string |  | example="2 dormitórios, 60-70m²" |  |
| `[].unitsCount` | integer |  |  |  |



**Respostas**

- **200** — Combos atualizados.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).

**Corpo da resposta 200** (`application/json`) — schema `array<DevelopmentCombo>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].id` | string |  |  |  |
| `[].name` | string |  | example="2 dormitórios, 60-70m²" |  |
| `[].unitsCount` | integer |  |  |  |



---

### `POST /v2/developments/{developmentId}/towers/{towerId}/units`
**Cria uma unidade** — operationId `createDevelopmentUnit`

_Autenticação: kenloApiKey + kenloUserInfo_

Cria uma unidade dentro de uma torre.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |
| `towerId` | path | integer | sim |  | ID da torre. É **numérico** e vem no campo `idEnterprise` da resposta de `GET /v2/developments/{developmentId}/towers` — a torre é um empreendimento filho, com `idParentEnterprise` apontando para o pai. Medido em 09/09/2026: o empreendimento `12379830` tem a torre `12379831`. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `UnitRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `numbering` | string | sim | example="1201" |  |
| `floor` | integer |  | example=12 |  |
| `privateArea` | number |  | example=75.5 |  |
| `bedrooms` | integer |  | example=2 |  |
| `suites` | integer |  | example=1 |  |
| `bathrooms` | integer |  | example=2 |  |
| `parkingSpots` | integer |  | example=1 |  |
| `salePrice` | number |  | example=850000 |  |
| `rentalPrice` | number |  |  |  |


_Exemplo — exemplo:_
```json
{
  "numbering": "1201",
  "floor": 12,
  "privateArea": 75.5,
  "bedrooms": 2,
  "suites": 1,
  "parkingSpots": 1,
  "salePrice": 850000
}
```


**Respostas**

- **201** — Unidade criada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.

**Corpo da resposta 201** (`application/json`) — schema `UnitRequest & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `numbering` | string | sim | example="1201" |  |
| `floor` | integer |  | example=12 |  |
| `privateArea` | number |  | example=75.5 |  |
| `bedrooms` | integer |  | example=2 |  |
| `suites` | integer |  | example=1 |  |
| `bathrooms` | integer |  | example=2 |  |
| `parkingSpots` | integer |  | example=1 |  |
| `salePrice` | number |  | example=850000 |  |
| `rentalPrice` | number |  |  |  |
| `id` | string | sim | example="u_001" |  |



---

### `GET /v2/developments/{developmentId}/towers/{towerId}/units`
**Lista unidades** — operationId `listDevelopmentUnits`

_Autenticação: kenloApiKey + kenloUserInfo_

Lista paginada de unidades de uma torre.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |
| `towerId` | path | integer | sim |  | ID da torre. É **numérico** e vem no campo `idEnterprise` da resposta de `GET /v2/developments/{developmentId}/towers` — a torre é um empreendimento filho, com `idParentEnterprise` apontando para o pai. Medido em 09/09/2026: o empreendimento `12379830` tem a torre `12379831`. |
| `page` | query | integer |  | default=1; minimum=1 | Página 1-based. Default `1`. |
| `pageSize` | query | integer |  | default=20; minimum=1; maximum=100 | Tamanho da página. Default `20`, máximo `100`. |

**Respostas**

- **200** — Lista paginada de unidades.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).

**Corpo da resposta 200** (`application/json`) — schema `UnitListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<UnitRequest & object> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |



---

### `PUT /v2/developments/{developmentId}/towers/{towerId}/units/{unitId}`
**Atualiza uma unidade** — operationId `updateDevelopmentUnit`

_Autenticação: kenloApiKey + kenloUserInfo_

Substituição completa de uma unidade.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |
| `towerId` | path | integer | sim |  | ID da torre. É **numérico** e vem no campo `idEnterprise` da resposta de `GET /v2/developments/{developmentId}/towers` — a torre é um empreendimento filho, com `idParentEnterprise` apontando para o pai. Medido em 09/09/2026: o empreendimento `12379830` tem a torre `12379831`. |
| `unitId` | path | string | sim |  |  |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `UnitRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `numbering` | string | sim | example="1201" |  |
| `floor` | integer |  | example=12 |  |
| `privateArea` | number |  | example=75.5 |  |
| `bedrooms` | integer |  | example=2 |  |
| `suites` | integer |  | example=1 |  |
| `bathrooms` | integer |  | example=2 |  |
| `parkingSpots` | integer |  | example=1 |  |
| `salePrice` | number |  | example=850000 |  |
| `rentalPrice` | number |  |  |  |



**Respostas**

- **200** — Unidade atualizada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.

**Corpo da resposta 200** (`application/json`) — schema `UnitRequest & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `numbering` | string | sim | example="1201" |  |
| `floor` | integer |  | example=12 |  |
| `privateArea` | number |  | example=75.5 |  |
| `bedrooms` | integer |  | example=2 |  |
| `suites` | integer |  | example=1 |  |
| `bathrooms` | integer |  | example=2 |  |
| `parkingSpots` | integer |  | example=1 |  |
| `salePrice` | number |  | example=850000 |  |
| `rentalPrice` | number |  |  |  |
| `id` | string | sim | example="u_001" |  |



---

### `DELETE /v2/developments/{developmentId}/towers/{towerId}/units/{unitId}`
**Remove uma unidade** — operationId `deleteDevelopmentUnit`

_Autenticação: kenloApiKey + kenloUserInfo_

Remove uma unidade. Idempotente.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `developmentId` | path | integer | sim |  | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |
| `towerId` | path | integer | sim |  | ID da torre. É **numérico** e vem no campo `idEnterprise` da resposta de `GET /v2/developments/{developmentId}/towers` — a torre é um empreendimento filho, com `idParentEnterprise` apontando para o pai. Medido em 09/09/2026: o empreendimento `12379830` tem a torre `12379831`. |
| `unitId` | path | string | sim |  |  |

**Respostas**

- **204** — Unidade removida (sem corpo).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).

---

## Leads

Atendimentos do funil de leads. Migração de `client-attend` da v1; ações
do funil viram sub-recursos REST (`/stage`, `/transfer`, `/archive`,
`/unarchive`). Exige consentimentos `lead_get_status_consent` (leitura)
e `lead_update_status_consent` (escrita).

### `GET /v2/leads`
**Lista leads/atendimentos** — operationId `listLeads`

_Autenticação: kenloApiKey + kenloUserInfo_

Lista atendimentos do funil de leads da imobiliária. Exige
consentimento `lead_get_status_consent` ativo para o parceiro;
caso contrário, retorna `403 CONSENT_REQUIRED`.

Filtros: etapa (`step`, apelido `stage`), corretores responsáveis
(`brokerIds`, apelido `responsibleUserId`), operação (`operation`),
busca textual (`q`) e situação (`active`: `true` = em atendimento,
`false` = arquivados).

**Filtro por data: só `updatedFrom`.** Use para buscar só o que mudou
desde a última leitura (sincronização incremental). `createdFrom`,
`createdTo`, `updatedTo` e `lastInteractionFrom` **não existem**.

**`updatedFrom` vai ser obrigatório.** Quando a regra for ligada (com aviso
antes), a lista sem `updatedFrom` e sem busca `q` responde `400` com
`updatedFrom: required`, e os quatro filtros acima respondem `400` com
`unsupported_use_updatedFrom`. Ler a base inteira página por página estoura o
tempo nas páginas fundas: leia só o que mudou desde a última leitura.

Se o serviço interno demorar mais de 8 s, a resposta é `504 UPSTREAM_TIMEOUT`
com o cabeçalho `Retry-After` (segundos): espere e tente de novo, em vez de
repetir a mesma página na hora.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `page` | query | integer |  | default=1; minimum=1 | Página 1-based. Default `1`. |
| `pageSize` | query | integer |  | default=20; minimum=1; maximum=100 | Tamanho da página. Default `20`, máximo `100`. |
| `sort` | query | string (enum: `UPDATED_AT_DESC`, `UPDATED_AT_ASC`, `QUALIFICATION`, `PENDENCY`, `CONVERSATION`) | sim |  | Ordenação. **Obrigatório na prática, e sem valor padrão** — medido em 09/09/2026: chamar `GET /v2/leads` sem ordenação devolve `400`, com uma mensagem que vem do serviço interno de leads (`orderBy is a required field`). A validação local não exige, mas a chamada nunca completa sem ele. **`orderBy` é apelido aceito**, com exatamente os mesmos valores: `?sort=UPDATED_AT_DESC` e `?orderBy=UPDATED_AT_DESC` respondem igual (medido). Use o que preferir. **Só estes cinco valores** — qualquer outro é recusado com `invalid_enum`, e o campo apontado no erro é `orderBy` mesmo que você tenha enviado `sort`. Não são nomes de campo: `sort=dtAtualizado` dá `400`. O parâmetro `order` (asc/desc) **não se aplica** a atendimentos: a direção já faz parte do valor. |
| `updatedFrom` | query | string (date-time) |  |  | Devolve só os atendimentos atualizados a partir deste instante (ISO 8601). Use o horário do início da última leitura completa. Vai ser obrigatório (sem busca `q`), com aviso antes. Exige `sort=UPDATED_AT_DESC` (ou nenhuma ordenação); outra ordenação → `400`. Data inválida → `400` com `invalid_date`. Quando a lista chega ao primeiro item mais antigo, a página volta só com os recentes e `pagination.total`/`totalPages` passam a terminar nela: **pare de paginar** quando `page >= totalPages` ou a página vier menor que `pageSize`. Para nunca perder um atendimento, o corte tem **folga de 4 horas**: alguns itens um pouco anteriores a `updatedFrom` podem vir junto. Deduplique por `id`. |
| `q` | query | string |  |  | Busca textual livre. |
| `step` | query | string (enum: `WITHOUT_ATTENDANCE`, `ATTENDING`, `VISIT`, `PROPOSAL`, `GUARANTEE`, `CLOSURE`, `CONCLUDED`) |  |  | Etapa do funil. Valor fora da lista → `400` com `invalid_enum`. |
| `stage` | query | string (enum: `WITHOUT_ATTENDANCE`, `ATTENDING`, `VISIT`, `PROPOSAL`, `GUARANTEE`, `CLOSURE`, `CONCLUDED`) |  |  | Apelido de `step`, com os mesmos valores. Se os dois vierem, `step` vale e `stage` é ignorado. |
| `operation` | query | string (enum: `RENT`, `SALE`, `UNDEFINED`) |  |  |  |
| `brokerIds` | query | array<integer> |  |  | `userId` dos corretores responsáveis — descubra-os em [GET /v2/agents](/#operation/listAgents). Vários ids separados por vírgula: `?brokerIds=7788,7790`. Valor não numérico é descartado; se nenhum sobrar, o filtro não se aplica. |
| `responsibleUserId` | query | integer |  |  | Apelido de `brokerIds` para um único corretor: `?responsibleUserId=7788` equivale a `?brokerIds=7788`. Se os dois vierem, `brokerIds` vale. |
| `active` | query | boolean |  | default=true | `true` (padrão): atendimentos em andamento. `false`: **arquivados** — a lista passa a vir do quadro de arquivados, com os mesmos filtros. Aceita `true`/`false`/`1`/`0`; outro valor é ignorado e vale o padrão. |

**Respostas**

- **200** — Lista paginada de leads.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).
- **504** (`UpstreamTimeout`) — 504 — O serviço interno de leads passou de 8 s. Espere o `Retry-After` (segundos) e tente de novo.
  - header `Retry-After`: Segundos para esperar antes de tentar de novo.

**Corpo da resposta 200** (`application/json`) — schema `LeadListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<Lead> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |
| `correlationId` | string (uuid) |  |  |  |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "id": "lead_77448221",
      "stage": "ATTENDING",
      "operation": "SALE",
      "responsibleUserId": 7788,
      "contact": {
        "id": "c_9012",
        "name": "Maria Souza"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "total": 134,
    "totalPages": 7
  },
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads`
**Cria um lead/atendimento** — operationId `createLead`

_Autenticação: kenloApiKey + kenloUserInfo_

Faz o upsert do cliente no customer-api interno do IMOB
(`GET /search/ids` → senão `POST /`) e cria o atendimento via
`POST /attend-property` na `digital-leads-api`, que já registra o
histórico `ATTEND_CREATED` (e `OBSERVATION_ADDED` quando há `observation`).

O atendimento nasce sempre em `WITHOUT_ATTENDANCE`; para avançar o funil,
use `POST /v2/leads/{id}/stage`. `typePerson` e o corretor (`users[]`) são
derivados do lead/`x-user-info`. Ao precisar criar o cliente, `mediaId` é
obrigatório (no body ou via env `LEADS_MANUAL_MEDIA_ID`).

Exige consentimento `lead_update_status_consent` ativo para o parceiro.

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `client` | object | sim |  | Dados do cliente para upsert. Pelo menos um de `name`/`phone`/`email`/`document`. |
| `client.name` | string |  |  |  |
| `client.phone` | string |  |  |  |
| `client.email` | string (email) |  |  |  |
| `client.document` | string |  |  | CPF/CNPJ. |
| `operationId` | integer | sim |  | 1 = RENT, 2 = SALE, 0 = UNDEFINED. |
| `responsibleUserId` | integer |  |  | Default = userId do x-user-info. |
| `mediaId` | integer |  |  | Default = LEADS_MANUAL_MEDIA_ID. |
| `properties` | array<integer> |  |  |  |
| `enterpriseId` | integer |  |  |  |
| `observation` | string |  |  |  |
| `leadScoring` | string |  |  |  |


_Exemplo — exemplo:_
```json
{
  "client": {
    "name": "Maria Souza",
    "phone": "(11) 99999-8888",
    "email": "maria@example.com",
    "document": "12345678900"
  },
  "operationId": 1,
  "responsibleUserId": 7788,
  "properties": [
    123,
    456
  ],
  "observation": "Cliente confirmou interesse"
}
```


**Respostas**

- **201** — Atendimento criado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **422** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `object`

_Tipo: object_


_Exemplo — exemplo:_
```json
{
  "id": 77448221,
  "clientAttendId": 77448221,
  "clientId": 9012,
  "operationId": 1,
  "step": "WITHOUT_ATTENDANCE",
  "stepId": 0,
  "createdAt": "2026-06-05T10:00:00Z",
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `GET /v2/leads/{id}`
**Obtém um lead por id** — operationId `getLead`

_Autenticação: kenloApiKey + kenloUserInfo_

Detalhe completo do lead/atendimento, incluindo enriquecimentos
best-effort: `lastHistory` (último status), `interestedProperties`
(imóveis de interesse) e `tags` (etiquetas do atendimento, na ordem do
Imob; `[]` quando não há nenhuma). Se o upstream falhar ao buscar esses
dados auxiliares, o campo simplesmente não aparece na resposta.

**Anti-enumeração:** leads de outra agência retornam `404 NOT_FOUND`
(indistinguível de "não existe").

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do atendimento (o lead). É **inteiro positivo**, e corresponde ao campo `clientAttendId` da listagem — não ao `clientId`, que é outro número, do cliente. Medido em 09/09/2026: `GET /v2/leads/321635` responde `200`. Um id em texto é recusado pela própria API com `400` e a razão explícita `must_be_positive_integer`. |

**Respostas**

- **200** — Detalhe do lead.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `Lead`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string | sim | example="lead_77448221" |  |
| `agencyId` | integer |  | example=12345 |  |
| `stage` | string (enum: `WITHOUT_ATTENDANCE`, `ATTENDING`, `VISIT`, `PROPOSAL`, `GUARANTEE`, `CLOSURE`, `CONCLUDED`) |  | example="ATTENDING" |  |
| `operation` | string (enum: `RENT`, `SALE`, `UNDEFINED`) |  | example="SALE" |  |
| `responsibleUserId` | integer |  | example=7788 |  |
| `contact` | object |  |  |  |
| `contact.id` | string |  | example="c_9012" |  |
| `contact.externalId` | string |  | example="kommo:lead:558899" |  |
| `contact.name` | string |  | example="Maria Souza" |  |
| `contact.phone` | string |  | example="+55***0000" |  |
| `contact.email` | string |  | example="m***@example.com" |  |
| `tags` | array<LeadTag> |  |  | Etiquetas do atendimento, na ordem do Imob (`tagOrder`), no mesmo formato na lista e no detalhe. No detalhe ([GET /v2/leads/{id}](/#operation/getLead)) é um enriquecimento best-effort: se a busca falhar, o campo não aparece; `[]` sem etiqueta. `tagId`/`tagOrder` são os mesmos que [PATCH /v2/leads/{id}](/#operation/updateLead) recebe em `tags`. |
| `lastHistory` | object\|null |  |  |  |
| `lastHistory.type` | integer |  |  |  |
| `lastHistory.createdAt` | string (date-time) |  |  |  |
| `interestedProperties` | array<InterestedProperty> |  |  | Imóveis de interesse vinculados ao lead. Enriquecimento **best-effort**: se a busca upstream falhar, este campo não aparece na resposta (o lead é retornado normalmente sem ele). |
| `lastInteractionAt` | string\|null (date-time) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |
| `updatedAt` | string (date-time) |  |  |  |
| `correlationId` | string (uuid) |  |  |  |



---

### `PATCH /v2/leads/{id}`
**Atualiza um lead** — operationId `updateLead`

_Autenticação: kenloApiKey + kenloUserInfo_

Atualiza dados base do lead: etiquetas (`tags`), comentário (`observation`)
e corretores responsáveis (`responsibleBrokerIds`). **Não move funil** — para
mudar de etapa, use [POST /v2/leads/{id}/stage](/#operation/moveLeadStage).

Pelo menos um dos três campos. Tudo é validado **antes** de gravar: pedido
recusado (400, 404 ou 422) não altera nada. Depois, os campos são aplicados na
ordem `tags` → `observation` → `responsibleBrokerIds`; a primeira falha para o
resto sem desfazer o que já foi aplicado (`details.failedAt`, `applied`, `skipped`).

**`responsibleBrokerIds`** é a troca de corretores da tela do Imob, feita em nome
do usuário do `x-user-info` (que **precisa trazer `email`**) e conforme a regra de
atendimento da imobiliária. Vale para o **cliente** do lead na operação do lead:
na regra compartilhada, a lista substitui os corretores dessa operação; na
exclusiva, envie **um** corretor — ele vira o único do cliente.

Erros (motivo em `details`): `400` sem `email` no `x-user-info` ou `observation`
vazia · `404` lead inexistente ou de outra imobiliária · `422`
`broker_not_active_in_agency` (`details.invalidBrokerIds`),
`exclusive_agency_single_broker`, `attend_archived` (reative com
`POST /v2/leads/{id}/unarchive`) ou `operation_mismatch` · `502` falha num
serviço interno, inclusive ao obter o token do usuário.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do atendimento (o lead). É **inteiro positivo**, e corresponde ao campo `clientAttendId` da listagem — não ao `clientId`, que é outro número, do cliente. Medido em 09/09/2026: `GET /v2/leads/321635` responde `200`. Um id em texto é recusado pela própria API com `400` e a razão explícita `must_be_positive_integer`. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `LeadUpdateRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `tags` | array<object> |  |  | Conjunto completo — substitui as etiquetas atuais do lead. |
| `tags[].tagId` | integer | sim |  |  |
| `tags[].tagOrder` | integer | sim |  |  |
| `observation` | string |  | minLength=1; maxLength=4000 | Adiciona um **comentário** ao histórico do lead (não altera a observação do cadastro). Não pode ser vazio. Lead arquivado → 422. |
| `responsibleBrokerIds` | array<integer> |  | minItems=1 | Corretores (userId) do cliente do lead na operação do lead, conforme a regra de atendimento da imobiliária (ver a descrição da operação). Cada id precisa ser usuário ativo da imobiliária, senão 422. Exige `email` no `x-user-info`. |
| `operationId` | integer (enum: `0`, `1`, `2`) |  |  | Opcional: a operação usada é sempre a do próprio lead. Se enviado e diferente dela, a chamada é recusada com 422. |


_Exemplo — exemplo:_
```json
{
  "observation": "Cliente prefere visita à tarde.",
  "responsibleBrokerIds": [
    4421
  ]
}
```


**Respostas**

- **200** — Lead atualizado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `Lead`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string | sim | example="lead_77448221" |  |
| `agencyId` | integer |  | example=12345 |  |
| `stage` | string (enum: `WITHOUT_ATTENDANCE`, `ATTENDING`, `VISIT`, `PROPOSAL`, `GUARANTEE`, `CLOSURE`, `CONCLUDED`) |  | example="ATTENDING" |  |
| `operation` | string (enum: `RENT`, `SALE`, `UNDEFINED`) |  | example="SALE" |  |
| `responsibleUserId` | integer |  | example=7788 |  |
| `contact` | object |  |  |  |
| `contact.id` | string |  | example="c_9012" |  |
| `contact.externalId` | string |  | example="kommo:lead:558899" |  |
| `contact.name` | string |  | example="Maria Souza" |  |
| `contact.phone` | string |  | example="+55***0000" |  |
| `contact.email` | string |  | example="m***@example.com" |  |
| `tags` | array<LeadTag> |  |  | Etiquetas do atendimento, na ordem do Imob (`tagOrder`), no mesmo formato na lista e no detalhe. No detalhe ([GET /v2/leads/{id}](/#operation/getLead)) é um enriquecimento best-effort: se a busca falhar, o campo não aparece; `[]` sem etiqueta. `tagId`/`tagOrder` são os mesmos que [PATCH /v2/leads/{id}](/#operation/updateLead) recebe em `tags`. |
| `lastHistory` | object\|null |  |  |  |
| `lastHistory.type` | integer |  |  |  |
| `lastHistory.createdAt` | string (date-time) |  |  |  |
| `interestedProperties` | array<InterestedProperty> |  |  | Imóveis de interesse vinculados ao lead. Enriquecimento **best-effort**: se a busca upstream falhar, este campo não aparece na resposta (o lead é retornado normalmente sem ele). |
| `lastInteractionAt` | string\|null (date-time) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |
| `updatedAt` | string (date-time) |  |  |  |
| `correlationId` | string (uuid) |  |  |  |



---

### `POST /v2/leads/{id}/stage`
**Move o lead de etapa do funil** — operationId `moveLeadStage`

_Autenticação: kenloApiKey + kenloUserInfo_

Movimenta o lead no funil ou registra um histórico de interação.
`clientAttendHistoryType` é obrigatório (ex.: 2 = mudança de etapa,
15 = comentário, 56 = observação). Quando `clientAttendHistoryType=2`,
`step` é obrigatório. Para `step=VISIT`, `context.attendPropertyId` é
obrigatório; análogo: `PROPOSAL` exige `proposalId`, `GUARANTEE` exige
`guaranteeId`, `CLOSURE` exige `closureId`.
**O atendimento precisa estar ativo** — atendimentos arquivados retornam 422;
reative via `POST /v2/leads/{id}/unarchive` antes de registrar histórico.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do atendimento (o lead). É **inteiro positivo**, e corresponde ao campo `clientAttendId` da listagem — não ao `clientId`, que é outro número, do cliente. Medido em 09/09/2026: `GET /v2/leads/321635` responde `200`. Um id em texto é recusado pela própria API com `400` e a razão explícita `must_be_positive_integer`. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `LeadStageRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `clientAttendHistoryType` | integer | sim | example=2 | Tipo do evento de histórico. Obrigatório. Ex.: 1 = ATTEND_CREATED, 2 = STEP_CHANGED (mudança de etapa), 15 = COMMENT_ADDED, 56 = OBSERVATION_ADDED. Quando `2`, `step` é obrigatório. |
| `step` | string (enum: `WITHOUT_ATTENDANCE`, `ATTENDING`, `VISIT`, `PROPOSAL`, `GUARANTEE`, `CLOSURE`, `CONCLUDED`) |  |  | Etapa do funil (o campo chama-se `step`, não `stage`). Obrigatório quando `clientAttendHistoryType=2`. `VISIT` exige `context.attendPropertyId`; `PROPOSAL`, `context.proposalId`; `GUARANTEE`, `context.guaranteeId`; `CLOSURE`, `context.closureId`. |
| `operationId` | integer (enum: `0`, `1`, `2`) |  |  |  |
| `userId` | integer | sim |  |  |
| `customDescription` | string |  |  |  |
| `context` | object |  |  |  |
| `context.attendPropertyId` | integer\|null |  |  |  |
| `context.proposalId` | integer\|null |  |  |  |
| `context.guaranteeId` | integer\|null |  |  |  |
| `context.closureId` | integer\|null |  |  |  |


_Exemplo — exemplo:_
```json
{
  "clientAttendHistoryType": 2,
  "step": "VISIT",
  "operationId": 1,
  "userId": 7788,
  "context": {
    "attendPropertyId": 83837907
  }
}
```


**Respostas**

- **201** — Histórico criado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `LeadStageResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `historyId` | integer | sim | example=9981023 |  |
| `clientAttendId` | integer | sim | example=13042819 |  |
| `step` | string |  | example="VISIT" |  |
| `stepId` | integer |  | example=2 |  |
| `type` | integer |  | example=2 |  |
| `createdAt` | string (date-time) |  |  |  |
| `correlationId` | string (uuid) |  |  |  |


_Exemplo — exemplo:_
```json
{
  "historyId": 9981023,
  "clientAttendId": 13042819,
  "step": "VISIT",
  "stepId": 2,
  "type": 2,
  "createdAt": "2026-05-25T14:05:00Z"
}
```


---

### `POST /v2/leads/{id}/transfer`
**Transfere o responsável do lead** — operationId `transferLead`

_Autenticação: kenloApiKey + kenloUserInfo_

Transfere o lead para outro responsável dentro da imobiliária.

Os três campos do body são obrigatórios: `toUserId` (destino),
`limitDate` (prazo do atendimento, ISO-8601) e `timeToAttend`
(tempo de atendimento acordado). Campos não declarados são rejeitados.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do atendimento (o lead). É **inteiro positivo**, e corresponde ao campo `clientAttendId` da listagem — não ao `clientId`, que é outro número, do cliente. Medido em 09/09/2026: `GET /v2/leads/321635` responde `200`. Um id em texto é recusado pela própria API com `400` e a razão explícita `must_be_positive_integer`. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `toUserId` | integer | sim | example=8899 |  |
| `limitDate` | string (date-time) | sim | example="2026-05-26T18:00:00Z" |  |
| `timeToAttend` | string | sim | example="24h" |  |



**Respostas**

- **200** — Transferência aplicada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string |  |  |  |
| `toUserId` | integer |  |  |  |
| `timeToAttend` | string |  |  |  |
| `correlationId` | string |  |  |  |



---

### `POST /v2/leads/{id}/archive`
**Arquiva o lead** — operationId `archiveLead`

_Autenticação: kenloApiKey + kenloUserInfo_

Arquiva o lead. `userId` e `agencyId` no body são obrigatórios.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do atendimento (o lead). É **inteiro positivo**, e corresponde ao campo `clientAttendId` da listagem — não ao `clientId`, que é outro número, do cliente. Medido em 09/09/2026: `GET /v2/leads/321635` responde `200`. Um id em texto é recusado pela própria API com `400` e a razão explícita `must_be_positive_integer`. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `archivingReason` | string |  | example="Cliente sem interesse" |  |
| `userId` | integer | sim | example=7788 |  |
| `agencyId` | integer | sim | example=12345 |  |



**Respostas**

- **200** — Lead arquivado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string |  |  |  |
| `archived` | boolean |  | example=true |  |
| `archivingReason` | string |  |  |  |
| `archivedAt` | string (date-time) |  |  |  |
| `correlationId` | string |  |  |  |



---

### `POST /v2/leads/{id}/unarchive`
**Desarquiva o lead** — operationId `unarchiveLead`

_Autenticação: kenloApiKey + kenloUserInfo_

Reverte o arquivamento do lead. Mesmo body do archive.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `id` | path | integer | sim |  | ID do atendimento (o lead). É **inteiro positivo**, e corresponde ao campo `clientAttendId` da listagem — não ao `clientId`, que é outro número, do cliente. Medido em 09/09/2026: `GET /v2/leads/321635` responde `200`. Um id em texto é recusado pela própria API com `400` e a razão explícita `must_be_positive_integer`. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `userId` | integer | sim | example=7788 |  |
| `agencyId` | integer | sim | example=12345 |  |



**Respostas**

- **200** — Lead desarquivado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string |  |  |  |
| `archived` | boolean |  | example=false |  |
| `unarchivedAt` | string (date-time) |  |  |  |
| `correlationId` | string |  |  |  |



---

### `POST /v2/leads/{leadId}/comments`
**Cria um comentário no lead** — operationId `createLeadComment`

_Autenticação: kenloApiKey + kenloUserInfo_

Adiciona um comentário ao atendimento. Requer consent
`lead_update_status_consent`.
**O atendimento precisa estar ativo** — atendimentos arquivados retornam 422;
reative via `POST /v2/leads/{id}/unarchive` antes de registrar.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `comment` | string | sim | maxLength=5000 | Texto do comentário. |
| `operationId` | integer | sim |  | 1=Locação, 2=Venda. |


_Exemplo — exemplo:_
```json
{
  "comment": "Cliente confirmou interesse no imóvel AP-100.",
  "operationId": 1
}
```


**Respostas**

- **201** — Comentário criado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | integer |  |  |  |
| `clientId` | integer |  |  |  |
| `comment` | string |  |  |  |
| `edited` | boolean |  |  |  |
| `userId` | integer |  |  |  |
| `operationId` | integer |  |  |  |
| `createdAt` | string (date-time) |  |  |  |
| `correlationId` | string |  |  |  |


_Exemplo — exemplo:_
```json
{
  "id": 456,
  "clientId": 9012,
  "comment": "Cliente confirmou interesse no imóvel AP-100.",
  "edited": false,
  "userId": 7788,
  "operationId": 1,
  "createdAt": "2026-08-10T15:00:00Z",
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `PATCH /v2/leads/{leadId}/comments/{commentId}`
**Atualiza um comentário do lead** — operationId `updateLeadComment`

_Autenticação: kenloApiKey + kenloUserInfo_

Atualiza o texto de um comentário existente. Marca como `edited=true`.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `commentId` | path | string | sim |  | ID do comentário. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `comment` | string | sim | maxLength=5000 |  |


_Exemplo — exemplo:_
```json
{
  "comment": "Cliente confirmou interesse e agendou visita."
}
```


**Respostas**

- **200** — Comentário atualizado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | integer |  |  |  |
| `clientId` | integer |  |  |  |
| `comment` | string |  |  |  |
| `edited` | boolean |  |  |  |
| `userId` | integer |  |  |  |
| `operationId` | integer |  |  |  |
| `correlationId` | string |  |  |  |


_Exemplo — exemplo:_
```json
{
  "id": 456,
  "clientId": 9012,
  "comment": "Cliente confirmou interesse e agendou visita.",
  "edited": true,
  "userId": 7788,
  "operationId": 1,
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/tasks`
**Cria uma tarefa no lead** — operationId `createLeadTask`

_Autenticação: kenloApiKey + kenloUserInfo_

Cria uma tarefa vinculada ao atendimento.
**O atendimento precisa estar ativo** — atendimentos arquivados retornam 422;
reative via `POST /v2/leads/{id}/unarchive` antes de registrar.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `taskType` | string (enum: `MEETING`, `CUSTOMER_RETURN`, `REMINDER`, `SEND_PROPERTIES`) | sim |  |  |
| `startDate` | string (date-time) | sim |  | Início da tarefa (ISO 8601). |
| `endDate` | string (date-time) | sim |  | Fim da tarefa (ISO 8601). |
| `operationId` | integer | sim |  | 1=Locação, 2=Venda. |
| `description` | string |  |  |  |
| `brokerIds` | array<integer> |  |  | IDs dos corretores vinculados. |
| `finish` | boolean |  |  | Se true, já cria como concluída. |


_Exemplo — exemplo:_
```json
{
  "taskType": "MEETING",
  "startDate": "2026-08-11T10:00:00Z",
  "endDate": "2026-08-11T11:00:00Z",
  "operationId": 1,
  "description": "Reunião com cliente"
}
```


**Respostas**

- **201** — Tarefa criada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `GET /v2/leads/{leadId}/tasks/{taskId}`
**Obtém uma tarefa do lead** — operationId `getLeadTask`

_Autenticação: kenloApiKey + kenloUserInfo_

Retorna os detalhes de uma tarefa específica do atendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `taskId` | path | string | sim |  | ID da tarefa. |

**Respostas**

- **200** — Detalhes da tarefa.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `PATCH /v2/leads/{leadId}/tasks/{taskId}`
**Atualiza uma tarefa do lead** — operationId `updateLeadTask`

_Autenticação: kenloApiKey + kenloUserInfo_

Atualiza os dados de uma tarefa existente.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `taskId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `taskType` | string (enum: `MEETING`, `CUSTOMER_RETURN`, `REMINDER`, `SEND_PROPERTIES`) | sim |  |  |
| `startDate` | string (date-time) | sim |  |  |
| `endDate` | string (date-time) | sim |  |  |
| `operationId` | integer | sim |  |  |
| `description` | string |  |  |  |
| `brokerIds` | array<integer> |  |  |  |
| `finish` | boolean |  |  |  |


_Exemplo — exemplo:_
```json
{
  "taskType": "MEETING",
  "startDate": "2026-08-12T10:00:00Z",
  "endDate": "2026-08-12T11:00:00Z",
  "operationId": 1
}
```


**Respostas**

- **200** — Tarefa atualizada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `DELETE /v2/leads/{leadId}/tasks/{taskId}`
**Cancela uma tarefa do lead** — operationId `cancelLeadTask`

_Autenticação: kenloApiKey + kenloUserInfo_

Cancela (remove) uma tarefa do atendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `taskId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Respostas**

- **200** — Tarefa cancelada.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/tasks/{taskId}/finish`
**Finaliza uma tarefa do lead** — operationId `finishLeadTask`

_Autenticação: kenloApiKey + kenloUserInfo_

Marca uma tarefa como concluída.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `taskId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Respostas**

- **200** — Tarefa finalizada.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/visits`
**Agenda uma visita no lead** — operationId `scheduleLeadVisit`

_Autenticação: kenloApiKey + kenloUserInfo_

Agenda uma visita vinculada ao atendimento, com um ou mais
imóveis de interesse. Cada item em `propertyAttends` representa
um imóvel a ser visitado.

**`attendPropertyId` não é o id do imóvel.** É o id da relação
atendimento-imóvel, criada quando o imóvel é vinculado ao lead.
Obtenha-o em `GET /v2/leads/{leadId}` →
`interestedProperties[].attendPropertyId` (ou no histórico,
`GET /v2/leads/{leadId}/history`). Enviar o id do imóvel resulta
em `404 ATTEND_NOT_FOUND` — a resposta de erro lista os ids
enviados e, quando possível, os `validAttendPropertyIds` do lead.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `dueAt` | string (date-time) | sim |  | Data/hora de início da visita. |
| `endAt` | string (date-time) | sim |  | Data/hora de término da visita. |
| `propertyAttends` | array<object> | sim | minItems=1 | Imóveis a visitar. |
| `propertyAttends[].attendPropertyId` | integer | sim |  | ID da relação atendimento-imóvel (não o ID do imóvel). Obtenha em GET /v2/leads/{leadId} → interestedProperties[].attendPropertyId. |
| `propertyAttends[].startTime` | string | sim |  | Hora de início neste imóvel (ex: 14:00). |
| `operationId` | integer | sim |  |  |
| `description` | string |  |  |  |


_Exemplo — exemplo:_
```json
{
  "dueAt": "2026-08-12T14:00:00Z",
  "endAt": "2026-08-12T16:00:00Z",
  "propertyAttends": [
    {
      "attendPropertyId": 101,
      "startTime": "14:00"
    }
  ],
  "operationId": 1,
  "description": "Visita ao AP-100"
}
```


**Respostas**

- **201** — Visita agendada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `GET /v2/leads/{leadId}/visits/{visitId}`
**Obtém uma visita do lead** — operationId `getLeadVisit`

_Autenticação: kenloApiKey + kenloUserInfo_

Retorna os detalhes de uma visita específica do atendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `visitId` | path | string | sim |  | ID da visita. |

**Respostas**

- **200** — Detalhes da visita.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/visits/{visitId}/reschedule`
**Reagenda uma visita do lead** — operationId `rescheduleLeadVisit`

_Autenticação: kenloApiKey + kenloUserInfo_

Reagenda uma visita existente com novas datas e imóveis.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `visitId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `dueAt` | string (date-time) | sim |  |  |
| `endAt` | string (date-time) | sim |  |  |
| `propertyAttends` | array<object> | sim | minItems=1 |  |
| `propertyAttends[].attendPropertyId` | integer | sim |  | ID da relação atendimento-imóvel (não o ID do imóvel). Obtenha em GET /v2/leads/{leadId} → interestedProperties[].attendPropertyId. |
| `propertyAttends[].startTime` | string | sim |  |  |
| `operationId` | integer | sim |  |  |
| `description` | string |  |  |  |


_Exemplo — exemplo:_
```json
{
  "dueAt": "2026-08-15T10:00:00Z",
  "endAt": "2026-08-15T12:00:00Z",
  "propertyAttends": [
    {
      "attendPropertyId": 101,
      "startTime": "10:00"
    }
  ],
  "operationId": 1
}
```


**Respostas**

- **201** — Visita reagendada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/visits/{visitId}/confirm`
**Confirma uma visita do lead** — operationId `confirmLeadVisit`

_Autenticação: kenloApiKey + kenloUserInfo_

Confirma a realização de uma visita agendada.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `visitId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `dueAt` | string (date-time) | sim |  | Data/hora confirmada da visita. |


_Exemplo — exemplo:_
```json
{
  "dueAt": "2026-08-12T14:00:00Z"
}
```


**Respostas**

- **200** — Visita confirmada.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/visits/{visitId}/end`
**Encerra uma visita do lead** — operationId `endLeadVisit`

_Autenticação: kenloApiKey + kenloUserInfo_

Encerra uma visita com os scores de avaliação dos imóveis visitados.
Cada item em `scores` avalia um imóvel da visita.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `visitId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `scores` | array<object> | sim | minItems=1 | Avaliação de cada imóvel visitado. |
| `scores[].attendPropertyId` | integer | sim |  |  |
| `scores[].visited` | boolean | sim |  | Se o imóvel foi efetivamente visitado. |
| `scores[].preservation` | number | sim |  | Nota de conservação (1-5). |
| `scores[].location` | number | sim |  | Nota de localização (1-5). |
| `scores[].price` | number | sim |  | Nota de preço (1-5). |
| `scores[].score` | number | sim |  | Nota geral (1-5). |
| `scores[].comment` | string | sim |  | Observação sobre o imóvel. |


_Exemplo — exemplo:_
```json
{
  "scores": [
    {
      "attendPropertyId": 101,
      "visited": true,
      "preservation": 4,
      "location": 5,
      "price": 3,
      "score": 4,
      "comment": "Imóvel em bom estado."
    }
  ]
}
```


**Respostas**

- **200** — Visita encerrada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/visits/{visitId}/cancel`
**Cancela uma visita do lead** — operationId `cancelLeadVisit`

_Autenticação: kenloApiKey + kenloUserInfo_

Cancela uma visita agendada.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `visitId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição**

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `comment` | string |  |  | Motivo do cancelamento. |


_Exemplo — exemplo:_
```json
{
  "comment": "Cliente remarcou para a próxima semana."
}
```


**Respostas**

- **200** — Visita cancelada.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `GET /v2/leads/{leadId}/proposals`
**Lista propostas do lead** — operationId `listLeadProposals`

_Autenticação: kenloApiKey + kenloUserInfo_

Lista todas as propostas vinculadas ao atendimento.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |

**Respostas**

- **200** — Lista de propostas.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/proposals`
**Cria uma proposta no lead** — operationId `createLeadProposal`

_Autenticação: kenloApiKey + kenloUserInfo_

Cria uma proposta para um imóvel de interesse do atendimento.

A proposta é criada em nome do usuário do `x-user-info`, que nesta rota precisa
trazer o `email`: sem ele a resposta é `400` com `x-user-info.email` em `details`.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `attendPropertyId` | integer | sim |  | ID da relação atendimento-imóvel. |
| `siteOrigin` | string (enum: `CMS`, `INGAIASITES`, `APP`) | sim |  |  |
| `price` | number | sim |  | Valor da proposta. |
| `expireAt` | string (date-time) | sim |  | Validade da proposta. |
| `operation` | integer (enum: `0`, `1`, `2`) | sim |  | 0=Venda, 1=Locação, 2=Ambos. |
| `notes` | string |  |  |  |
| `sendEmailToOwner` | boolean |  | default=false | Avisa o proprietário por e-mail. Ausente vale `false`. |
| `sendEmailToSuperior` | boolean |  | default=false | Avisa o superior do corretor por e-mail. Ausente vale `false`. |
| `brokers` | array<object> | sim | minItems=1 | Corretores da proposta, ao menos um. Cada item é um objeto com `id` numérico: `[{ "id": 123 }]`. Lista de números (`[123]`) é recusada. |
| `brokers[].id` | integer | sim |  |  |
| `paymentType` | integer (enum: `0`, `1`, `2`, `3`, `4`, `5`, `6`) |  |  | Forma de pagamento. |


_Exemplo — exemplo:_
```json
{
  "attendPropertyId": 101,
  "siteOrigin": "CMS",
  "price": 450000,
  "expireAt": "2026-08-20T23:59:59Z",
  "operation": 0,
  "brokers": [
    {
      "id": 123
    }
  ],
  "sendEmailToOwner": false,
  "sendEmailToSuperior": false,
  "notes": "Proposta inicial"
}
```


**Respostas**

- **201** — Proposta criada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `GET /v2/leads/{leadId}/proposals/{proposalId}`
**Obtém uma proposta do lead** — operationId `getLeadProposal`

_Autenticação: kenloApiKey + kenloUserInfo_

Retorna os detalhes de uma proposta específica.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `proposalId` | path | string | sim |  | ID da proposta. |

**Respostas**

- **200** — Detalhes da proposta.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `PATCH /v2/leads/{leadId}/proposals/{proposalId}`
**Atualiza uma proposta do lead** — operationId `updateLeadProposal`

_Autenticação: kenloApiKey + kenloUserInfo_

Atualização parcial de uma proposta existente.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `proposalId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `minIncome` | number |  |  | Renda mínima exigida. |
| `insuranceValue` | number |  |  | Valor do seguro. |
| `planComissionValue` | number |  |  | Valor da comissão. |
| `brokers` | array<object> |  | minItems=1 |  |
| `brokers[].id` | integer |  |  |  |


_Exemplo — exemplo:_
```json
{
  "minIncome": 5000,
  "brokers": [
    {
      "id": 7788
    }
  ]
}
```


**Respostas**

- **200** — Proposta atualizada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/proposals/{proposalId}/counter`
**Contraproposta** — operationId `counterLeadProposal`

_Autenticação: kenloApiKey + kenloUserInfo_

Envia uma contraproposta para uma proposta existente. O `x-user-info` precisa trazer o `email` do usuário que faz a ação; sem ele a resposta é 400 (`x-user-info.email`).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `proposalId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `price` | number | sim |  |  |
| `expireAt` | string (date-time) | sim |  |  |
| `by` | string (enum: `OWNER`, `TENANT`, `BROKER`, `ALL`) | sim |  | Quem está fazendo a contraproposta. |
| `notes` | string |  |  |  |
| `sendEmailToOwner` | boolean |  | default=false | Avisa o proprietário por e-mail. Quando não for enviado, vale false. |


_Exemplo — exemplo:_
```json
{
  "price": 420000,
  "expireAt": "2026-08-25T23:59:59Z",
  "by": "OWNER",
  "notes": "Contraproposta do proprietário."
}
```


**Respostas**

- **200** — Contraproposta enviada.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/proposals/{proposalId}/accept`
**Aceita uma proposta** — operationId `acceptLeadProposal`

_Autenticação: kenloApiKey + kenloUserInfo_

Aceita uma proposta existente. O `x-user-info` precisa trazer o `email` do usuário que faz a ação; sem ele a resposta é 400 (`x-user-info.email`).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `proposalId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição**

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `sendEmailToOwner` | boolean |  | default=false | Avisa o proprietário por e-mail. Quando não for enviado, vale false. |



**Respostas**

- **200** — Proposta aceita.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/proposals/{proposalId}/refuse`
**Recusa uma proposta** — operationId `refuseLeadProposal`

_Autenticação: kenloApiKey + kenloUserInfo_

Recusa uma proposta existente. O `x-user-info` precisa trazer o `email` do usuário que faz a ação; sem ele a resposta é 400 (`x-user-info.email`).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `proposalId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição**

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `sendEmailToOwner` | boolean |  | default=false | Avisa o proprietário por e-mail. Quando não for enviado, vale false. |
| `reason` | string |  |  |  |



**Respostas**

- **200** — Proposta recusada.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/proposals/{proposalId}/cancel`
**Cancela uma proposta** — operationId `cancelLeadProposal`

_Autenticação: kenloApiKey + kenloUserInfo_

Cancela uma proposta existente. O `x-user-info` precisa trazer o `email` do usuário que faz a ação; sem ele a resposta é 400 (`x-user-info.email`).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `proposalId` | path | string | sim |  |  |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição**

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `sendEmailToOwner` | boolean |  | default=false | Avisa o proprietário por e-mail. Quando não for enviado, vale false. |
| `reason` | string |  |  |  |



**Respostas**

- **200** — Proposta cancelada.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `GET /v2/leads/{leadId}/history`
**Lista histórico do lead** — operationId `listLeadHistory`

_Autenticação: kenloApiKey + kenloUserInfo_

Lista os registros de histórico do atendimento. Filtre por `types`
para restringir os tipos de evento retornados (ex: ATTEND_CREATED,
STEP_CHANGED, CONTACT_WHATSAPP).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `types` | query | string |  |  | Tipos de histórico separados por vírgula (ex: ATTEND_CREATED,STEP_CHANGED). |

**Respostas**

- **200** — Lista de registros de histórico.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

### `POST /v2/leads/{leadId}/history`
**Cria um registro de histórico no lead** — operationId `createLeadHistory`

_Autenticação: kenloApiKey + kenloUserInfo_

Adiciona um registro de histórico ao atendimento (contato realizado,
observação, etc.).
**O atendimento precisa estar ativo** — atendimentos arquivados retornam 422;
reative via `POST /v2/leads/{id}/unarchive` antes de registrar.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `leadId` | path | integer | sim |  | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
| `Idempotency-Key` | header | string |  | maxLength=255 | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `contactType` | string (enum: `CONTACT_WHATSAPP`, `CONTACT_EMAIL`, `COMMENT_ADDED`, `CONTACT_CALL`, `OBSERVATION_ADDED`) | sim |  | Tipo de contato/interação. |
| `operationId` | integer |  |  | 1=Locação, 2=Venda. |
| `customDescription` | string |  |  | Descrição livre do contato/observação. |


_Exemplo — exemplo:_
```json
{
  "contactType": "CONTACT_WHATSAPP",
  "operationId": 1,
  "customDescription": "Contato via WhatsApp para confirmar visita."
}
```


**Respostas**

- **201** — Histórico criado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **404** (`NotFound`) — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **409** (`IdempotencyConflict`) — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **422** (`BusinessRuleViolation`) — 422 — Regra de negócio violada.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "correlationId": "550e8400-e29b-41d4-a716-446655440000"
}
```


---

## Agents

Corretores e usuários da imobiliária. Permite ao parceiro descobrir os
`userId` dos corretores para filtrar leads via `brokerIds` e montar o
header `x-user-info` individual por corretor (`{"agencyId","userId","profileId"}`
em base64). O campo `userInfo` pré-computado não é entregue a parceiros: é uma
credencial e só volta para a própria imobiliária.

### `GET /v2/agents`
**Lista corretores/usuários da imobiliária** — operationId `listAgents`

_Autenticação: kenloApiKey + kenloUserInfo_

Retorna os usuários ativos da imobiliária associada ao partner autenticado.
O campo `userInfo` (header `x-user-info` pré-computado) só é devolvido quando
quem chama é a própria imobiliária; para parceiros ele não vem na resposta.

**Uso típico:** o parceiro chama este endpoint uma vez para descobrir os
`userId` dos corretores e depois filtra leads com `?brokerIds=<userId>` ou
troca o `x-user-info` por corretor.

Requer consentimento `broker_data_consent` (dados do corretor). Sem
resposta da imobiliária, conta como não: `403 CONSENT_REQUIRED`.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `page` | query | integer |  | default=1; minimum=1 | Página 1-based. Default `1`. |
| `pageSize` | query | integer |  | default=50; minimum=1; maximum=200 | Itens por página (máx 200). |
| `search` | query | string |  |  | Busca por nome ou email (LIKE). |
| `active` | query | boolean |  | default=true | Filtrar por status ativo. |

**Respostas**

- **200** — Lista de agentes da imobiliária.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **503** — SQL Server (CRM) indisponível. Retry após `Retry-After`.
  - header `Retry-After`: 

**Corpo da resposta 200** (`application/json`) — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<object> |  |  |  |
| `data[].userId` | integer |  |  | ID do usuário no CRM. |
| `data[].name` | string |  |  | Nome completo. |
| `data[].email` | string (email) |  |  | E-mail do corretor. |
| `data[].profileId` | integer |  |  | ID do perfil (1=Admin, 2=Gerente, 3=Corretor, 4=Assistente, 5=Fotógrafo). |
| `data[].profileName` | string |  |  | Nome legível do perfil. |
| `data[].active` | boolean |  |  |  |
| `data[].userInfo` | string |  |  | Header `x-user-info` pré-computado em base64 para este usuário. Só vem quando quem chama é a própria imobiliária; parceiros não recebem. |
| `pagination` | Pagination |  |  | Envelope de paginação único da v2. |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "userId": 12345,
      "name": "Maria Silva",
      "email": "maria@imobiliaria.com.br",
      "profileId": 3,
      "profileName": "Corretor",
      "active": true
    },
    {
      "userId": 67890,
      "name": "João Admin",
      "email": "joao@imobiliaria.com.br",
      "profileId": 1,
      "profileName": "Administrador",
      "active": true
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 50,
    "total": 12,
    "totalPages": 1
  }
}
```


---

## Iconatus

Integração dedicada ao parceiro Iconatus (Fase 1): recebe transações
(EDI) para o CRM, mantém destaques de bairro do imóvel e expõe o
histórico do imóvel. Os dois últimos são um passthrough do
`realty-api` — o corpo de request/response não é normalizado pela
Kenlo, é o schema definido pela integração Iconatus.

### `POST /v2/iconatus/transactions`
**Processa lote de transações da Iconatus** — operationId `iconatusProcessTransactions`

_Autenticação: kenloApiKey + kenloUserInfo_

Recebe um lote de transações (EDI) da Iconatus e repassa para o
`realty-api`. Itens com `categoria_juridica` vazia são ignorados
sem erro — a resposta reporta quantos foram aceitos e quantos
foram ignorados, o lote inteiro não é rejeitado por um item ruim.

**Limites por chamada:** até 200 transações e até 100 KB de corpo
(acima disso a resposta é 413). A conexão é encerrada em 60
segundos. Envie os lotes em sequência, não em paralelo.

**Gravação:** cada chamada é gravada inteira ou não é gravada.
Um 201 significa gravado; qualquer outro status significa que nada
daquele lote foi gravado e o lote pode ser reenviado.

**Reenvio:** o imóvel é identificado por `codigo_imovel` dentro da
imobiliária. Reenviar o mesmo imóvel atualiza o registro existente,
não cria outro.

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `array<object>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].id_empresa` | integer | sim |  | ID da imobiliária no CRM. |
| `[].codigo_imovel` | string | sim |  | Código do imóvel na Iconatus. |
| `[].data_ultima_transacao` | string | sim |  | Data da última transação (formato definido pela Iconatus). |
| `[].categoria_juridica` | string | sim |  | Categoria jurídica da transação. Vazia ⇒ item ignorado (não conta como erro). |
| `[].nivel_oportunidade` | string | sim |  | Nível de oportunidade da transação. |
| `[].fato` | string | sim |  | Fato/evento reportado. |
| `[].mensagem` | string | sim |  | Mensagem descritiva do fato. |


_Exemplo — exemplo:_
```json
[
  {
    "id_empresa": 18328,
    "codigo_imovel": "AP-100",
    "data_ultima_transacao": "2026-08-20",
    "categoria_juridica": "Pessoa Física",
    "nivel_oportunidade": "Alto",
    "fato": "Visita agendada",
    "mensagem": "Cliente agendou visita para o dia 25/08"
  }
]
```


**Respostas**

- **201** — Lote processado.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **413** — Corpo acima de 100 KB. Nada foi gravado; divida o lote.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 201** (`application/json`) — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `processed` | integer |  |  | Itens efetivamente enviados ao realty-api. |
| `ignored` | integer |  |  | Itens ignorados por categoria_juridica vazia. |


_Exemplo — exemplo:_
```json
{
  "processed": 3,
  "ignored": 1
}
```


---

### `PUT /v2/properties/{reference}/iconatus/neighborhood-highlights`
**Atualiza destaques de bairro (Iconatus)** — operationId `iconatusUpsertNeighborhoodHighlights`

_Autenticação: kenloApiKey + kenloUserInfo_

Upsert dos destaques de bairro de um imóvel. O corpo é o EDI enviado
pela Iconatus e repassado ao `realty-api` sem transformação de
schema — a resposta é o retorno opaco do upstream, não normalizado
pela Kenlo.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `reference` | path | string | sim |  | Código do imóvel na Iconatus (mesmo valor de `codigo_imovel`). |

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

_Tipo: object_


_Exemplo — exemplo:_
```json
{
  "highlights": [
    {
      "type": "school",
      "name": "Colégio Exemplo",
      "distanceMeters": 350
    }
  ]
}
```


**Respostas**

- **200** — Destaques atualizados. Corpo é o retorno opaco do realty-api.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `object`

_Tipo: object_



---

### `GET /v2/properties/history`
**Histórico dos imóveis da imobiliária (Iconatus)** — operationId `iconatusGetAgencyPropertyHistory`

_Autenticação: kenloApiKey + kenloUserInfo_

Histórico de todos os imóveis da imobiliária numa chamada paginada — cada
item traz o `reference` do imóvel a que pertence. `reference` na query
filtra um imóvel específico, equivalente à rota por imóvel.

Existe para integrações que precisavam de 1 chamada por imóvel e
esbarravam no rate limit por parceiro.

**Recorte obrigatório.** Sem `reference`, `changedFrom` é **obrigatório** e a janela
entre `changedFrom` e `changedTo` não pode passar de **90 dias**. Mandando só
`changedFrom`, a janela fecha sozinha no teto de 90 dias — não é preciso mandar as duas.
Com `reference`, a janela é opcional: aquele filtro já é seletivo por si.

O motivo é de custo, não de gosto: o histórico sai do change log do CRM legado
(centenas de milhões de linhas) ordenado por data de alteração. Sem range nessa coluna,
devolver uma página custa ordenar o histórico inteiro da imobiliária — a rota gastava
45–60s e respondia 504 em todas as chamadas.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `reference` | query | string |  |  | Filtro opcional — código do imóvel. Quando enviado, a janela de datas é opcional. |
| `changedFrom` | query | string (date-time) |  |  | Início da janela (inclusivo), ISO 8601. **Obrigatório quando `reference` não vem.** |
| `changedTo` | query | string (date-time) |  |  | Fim da janela (exclusivo), ISO 8601. Omitido, assume `changedFrom` + 90 dias. Exige `changedFrom` e não pode ser anterior a ele. |
| `sort` | query | string (enum: `asc`, `desc`) |  | default="asc" | Direção de `changedAt`. `desc` devolve do mais recente para o mais antigo — é o que responde "mudou algo de ontem para hoje" sem paginar até o fim da lista. Default `asc`, a ordem que a rota sempre teve. |
| `limit` | query | integer |  | default=20; minimum=1; maximum=100 | Itens por página. Máximo 100, default 20. |
| `offset` | query | integer |  | default=0; minimum=0 | Deslocamento para paginação. Default 0. |

**Respostas**

- **200** — Página de histórico da imobiliária. Corpo é o retorno opaco do realty-api.
- **400** — Recorte inválido. O campo que falhou vem em `details`. Motivos: `changedFrom` ausente sem `reference`; `changedTo` sem `changedFrom`; `changedTo` anterior a `changedFrom`; janela maior que 90 dias; data em formato ilegível; `reference` enviado vazio; `sort` fora de `asc`/`desc`.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `object`

_Tipo: object_



---

### `GET /v2/properties/{reference}/history`
**Histórico do imóvel (Iconatus)** — operationId `iconatusGetPropertyHistory`

_Autenticação: kenloApiKey + kenloUserInfo_

Retorna o histórico de um imóvel a partir do `realty-api`. O corpo
é o retorno opaco do upstream — schema definido pela integração
Iconatus, não normalizado pela Kenlo.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `reference` | path | string | sim |  | Código do imóvel na Iconatus. |
| `limit` | query | integer |  | default=20; minimum=1; maximum=100 | Itens por página. Máximo 100, default 20. |
| `offset` | query | integer |  | default=0; minimum=0 | Deslocamento para paginação. Default 0. |

**Respostas**

- **200** — Histórico do imóvel. Corpo é o retorno opaco do realty-api.
- **400** (`ValidationError`) — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **403** (`Forbidden`) — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `object`

_Tipo: object_



---

## Webhooks

Notificações de eventos entregues pela Kenlo ao endpoint HTTP do parceiro.

O dispatcher `kenlo-open-webhook` consome eventos do **GCP Pub/Sub** e os
entrega por HTTP na URL cadastrada para o parceiro (sem cadastro específico,
`POST`).

Headers, autenticação, a assinatura v1 e a política de retry estão na seção
[Webhooks na introdução](/#section/Webhooks); a assinatura v2 e as entregas
repetidas, logo abaixo.

Seu endpoint deve retornar **qualquer código 2xx** para confirmar o
recebimento. A Kenlo só entrega em endereços `https://`.

**Assinatura v2 (com data e hora)**

Além de `x-kenlo-signature` (só o corpo), as entregas assinadas trazem:

| Header | Valor |
|---|---|
| `x-kenlo-timestamp` | Momento do envio, em segundos Unix |
| `x-kenlo-signature-v2` | `HMAC-SHA256(segredo, "{x-kenlo-timestamp}.{corpo cru}")`, em hexadecimal |

Valide a v2 quando ela vier; ela prova origem e integridade **e** impede que uma
entrega capturada seja reaproveitada muito tempo depois.

```js
const texto = `${req.headers['x-kenlo-timestamp']}.${corpoCru}`
const esperado = crypto.createHmac('sha256', segredo).update(texto).digest('hex')
const recebido = req.headers['x-kenlo-signature-v2'] ?? ''
const ok = esperado.length === recebido.length &&
  crypto.timingSafeEqual(Buffer.from(esperado), Buffer.from(recebido))
const recente = Math.abs(Date.now() / 1000 - Number(req.headers['x-kenlo-timestamp'])) < 300
```

Aceite pelo menos **5 minutos** de diferença entre `x-kenlo-timestamp` e o seu relógio:
as novas tentativas imediatas (em segundos) reaproveitam o carimbo do primeiro envio.
Dentro da janela, descarte `x-tracking-id` repetido.

Nas autenticações `bearer` e `basic`, os mesmos headers de assinatura passam a ir junto
com o `Authorization`, calculados com o mesmo segredo, quando a assinatura estiver ligada
para o seu cadastro. Quem não valida não percebe diferença.

**Entregas repetidas e fora de ordem**

- **O mesmo evento pode chegar mais de uma vez**, com o mesmo `x-tracking-id`. Trate o
  recebimento como idempotente: se já processou aquele `x-tracking-id`, responda `2xx`
  e não faça nada.
- **Um evento reenviado pode chegar depois de um mais novo** sobre o mesmo imóvel ou
  lead (por exemplo um `property.deleted` ou `lead.accepted` que falhou e chegou minutos
  depois). `x-kenlo-timestamp` é o momento do **envio** (renovado quando a entrega volta
  da fila de reprocessamento), não o momento do fato, e por isso não serve para ordenar
  eventos. Quando a ordem importa, trate o evento como um aviso e leia o estado atual
  (`GET /v2/properties/{id}`, `GET /v2/leads/{id}`) antes de aplicar.

### `POST (webhook) property.created`
**Imóvel criado** — operationId `webhookPropertyCreated`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando um **novo imóvel** é publicado no canal do parceiro.
O payload é o objeto completo do imóvel conforme os consentimentos
habilitados para a imobiliária.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookPropertyPayload`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | string |  |  | ID da imobiliária no Kenlo. |
| `propertyId` | string |  |  | ID interno do imóvel (opaco). |
| `propertyCode` | string |  |  | Código de negócio do imóvel (ex: AP-100). |
| `eventType` | string (enum: `property.created`, `property.updated`) |  |  |  |
| `changedFields` | array<string> |  |  | Campos alterados — presente somente em `property.updated`. |
| `title` | string |  |  |  |
| `purpose` | string (enum: `SALE`, `RENT`, `FOR_SALE`, `FOR_RENT`) |  |  |  |
| `details` | object |  |  |  |
| `details.propertyType` | string |  | example="APARTMENT" |  |
| `details.description` | string |  |  |  |
| `details.bedrooms` | integer |  |  |  |
| `details.bathrooms` | integer |  |  |  |
| `details.suites` | integer |  |  |  |
| `details.furnished` | boolean |  |  |  |
| `details.balcony` | boolean |  |  |  |
| `details.area` | object |  |  |  |
| `details.area.unit` | string |  | example="m2" |  |
| `details.area.valueTotal` | number |  |  |  |
| `details.area.valueUsable` | number |  |  |  |
| `details.garage` | object |  |  |  |
| `details.garage.type` | string |  | example="COVERED" |  |
| `details.garage.value` | integer |  |  |  |
| `details.pricing` | object |  |  |  |
| `details.pricing.salePrice` | object |  |  |  |
| `details.pricing.salePrice.value` | number |  |  |  |
| `details.pricing.salePrice.currency` | string |  |  |  |
| `details.pricing.rentPrice` | object |  |  |  |
| `details.pricing.rentPrice.value` | number |  |  |  |
| `details.pricing.rentPrice.currency` | string |  |  |  |
| `details.pricing.condoPrice` | object |  |  |  |
| `details.pricing.condoPrice.value` | number |  |  |  |
| `details.pricing.condoPrice.currency` | string |  |  |  |
| `details.pricing.iptuNotPaid` | boolean |  |  |  |
| `details.pricing.iptuList` | array<object> |  |  |  |
| `details.pricing.iptuList[].installmentAmount` | object |  |  |  |
| `details.pricing.iptuList[].installmentAmount.value` | number |  |  |  |
| `details.pricing.iptuList[].installmentAmount.currency` | string |  |  |  |
| `details.pricing.iptuList[].installmentQuantity` | integer |  |  |  |
| `details.location` | object |  |  |  |
| `details.location.city` | string |  |  |  |
| `details.location.neighborhood` | string |  |  |  |
| `details.location.zone` | string |  |  |  |
| `details.location.state` | object |  |  |  |
| `details.location.state.abbreviation` | string |  | example="SP" |  |
| `details.location.state.value` | string |  | example="São Paulo" |  |
| `details.location.country` | object |  |  |  |
| `details.location.country.abbreviation` | string |  | example="BR" |  |
| `details.location.country.value` | string |  | example="Brasil" |  |
| `details.location.fullLocation` | object |  |  | Presente somente com `address_consent`. |
| `details.location.fullLocation.address` | string |  |  |  |
| `details.location.fullLocation.streetNumber` | string |  |  |  |
| `details.location.fullLocation.complement` | string |  |  |  |
| `details.location.fullLocation.postalCode` | string |  | example="04564-005" |  |
| `details.location.fullLocation.latitude` | number |  |  |  |
| `details.location.fullLocation.longitude` | number |  |  |  |
| `details.features` | array<string> |  |  |  |
| `details.createAt` | string (date-time) |  |  |  |
| `details.updateAt` | string (date-time) |  |  |  |
| `media` | object |  |  |  |
| `media.image` | array<object> |  |  |  |
| `media.image[].url` | string (uri) |  |  |  |
| `media.image[].urlWithWatermark` | string (uri) |  |  |  |
| `media.image[].caption` | string |  |  |  |
| `media.image[].isPrimary` | boolean |  |  |  |
| `media.video` | array<object> |  |  |  |
| `media.video[].name` | string |  |  |  |
| `media.video[].url` | string (uri) |  |  |  |
| `media.imageCondo` | array<object> |  |  | Presente somente com `condo_photos_consent`. |
| `media.imageCondo[].url` | string (uri) |  |  |  |
| `media.imageCondo[].caption` | string |  |  |  |
| `brokersCaptured` | object |  |  |  |
| `brokersCaptured.name` | string |  |  |  |
| `brokersCaptured.email` | string (email) |  |  |  |
| `brokersCaptured.phone` | string |  |  |  |
| `owner` | array<object> |  |  | Presente somente com `owner_data_consent`. Vazio caso contrário. |
| `owner[].identification` | string |  |  | CPF ou CNPJ. |
| `owner[].name` | string |  |  |  |
| `owner[].email` | string (email) |  |  |  |
| `owner[].phone` | string |  |  |  |


_Exemplo — exemplo:_
```json
{
  "agencyId": "12345",
  "propertyId": "p_456",
  "propertyCode": "AP-100",
  "eventType": "property.created",
  "title": "Apartamento 3 quartos - Moema",
  "purpose": "SALE",
  "details": {
    "propertyType": "APARTMENT",
    "description": "Apartamento reformado, 3 quartos sendo 1 suíte.",
    "bedrooms": 3,
    "bathrooms": 2,
    "suites": 1,
    "area": {
      "unit": "m2",
      "valueTotal": 95,
      "valueUsable": 87.5
    },
    "garage": {
      "type": "COVERED",
      "value": 1
    },
    "pricing": {
      "salePrice": {
        "value": 850000,
        "currency": "BRL"
      },
      "rentPrice": {
        "value": 0,
        "currency": "BRL"
      },
      "condoPrice": {
        "value": 1200,
        "currency": "BRL"
      },
      "iptuNotPaid": false,
      "iptuList": []
    },
    "location": {
      "city": "São Paulo",
      "neighborhood": "Moema",
      "state": {
        "abbreviation": "SP",
        "value": "São Paulo"
      },
      "country": {
        "abbreviation": "BR",
        "value": "Brasil"
      },
      "fullLocation": {
        "address": "Rua Arizona",
        "streetNumber": "1200",
        "complement": "Apto 82",
        "postalCode": "04564-005"
      }
    },
    "features": [
      "GYM",
      "SWIMMING_POOL",
      "PET_FRIENDLY"
    ],
    "createAt": "2026-07-17T10:00:00.000Z",
    "updateAt": "2026-07-17T10:00:00.000Z"
  },
  "media": {
    "image": [
      {
        "url": "https://media.kenlo.io/photos/abc123.jpg",
        "caption": "Sala de estar",
        "isPrimary": true
      }
    ]
  },
  "brokersCaptured": {
    "name": "João Silva",
    "email": "joao.silva@imobiliaria.com.br",
    "phone": "11999990000"
  },
  "owner": [
    {
      "name": "Maria Proprietária",
      "email": "maria@email.com.br",
      "phone": "11988880000",
      "identification": "123.456.789-00"
    }
  ]
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `PUT (webhook) property.updated`
**Imóvel atualizado** — operationId `webhookPropertyUpdated`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando um imóvel existente é **alterado**. O campo
`changedFields` lista os nomes dos campos que mudaram — use para
aplicar atualização incremental sem precisar re-processar o objeto
inteiro.

**Método HTTP enviado pela Kenlo:** `PUT`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookPropertyPayload & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | string |  |  | ID da imobiliária no Kenlo. |
| `propertyId` | string |  |  | ID interno do imóvel (opaco). |
| `propertyCode` | string |  |  | Código de negócio do imóvel (ex: AP-100). |
| `eventType` | string (enum: `property.created`, `property.updated`) |  |  |  |
| `changedFields` | array<string> |  |  | Campos alterados — presente somente em `property.updated`. |
| `title` | string |  |  |  |
| `purpose` | string (enum: `SALE`, `RENT`, `FOR_SALE`, `FOR_RENT`) |  |  |  |
| `details` | object |  |  |  |
| `details.propertyType` | string |  | example="APARTMENT" |  |
| `details.description` | string |  |  |  |
| `details.bedrooms` | integer |  |  |  |
| `details.bathrooms` | integer |  |  |  |
| `details.suites` | integer |  |  |  |
| `details.furnished` | boolean |  |  |  |
| `details.balcony` | boolean |  |  |  |
| `details.area` | object |  |  |  |
| `details.area.unit` | string |  | example="m2" |  |
| `details.area.valueTotal` | number |  |  |  |
| `details.area.valueUsable` | number |  |  |  |
| `details.garage` | object |  |  |  |
| `details.garage.type` | string |  | example="COVERED" |  |
| `details.garage.value` | integer |  |  |  |
| `details.pricing` | object |  |  |  |
| `details.pricing.salePrice` | object |  |  |  |
| `details.pricing.salePrice.value` | number |  |  |  |
| `details.pricing.salePrice.currency` | string |  |  |  |
| `details.pricing.rentPrice` | object |  |  |  |
| `details.pricing.rentPrice.value` | number |  |  |  |
| `details.pricing.rentPrice.currency` | string |  |  |  |
| `details.pricing.condoPrice` | object |  |  |  |
| `details.pricing.condoPrice.value` | number |  |  |  |
| `details.pricing.condoPrice.currency` | string |  |  |  |
| `details.pricing.iptuNotPaid` | boolean |  |  |  |
| `details.pricing.iptuList` | array<object> |  |  |  |
| `details.pricing.iptuList[].installmentAmount` | object |  |  |  |
| `details.pricing.iptuList[].installmentAmount.value` | number |  |  |  |
| `details.pricing.iptuList[].installmentAmount.currency` | string |  |  |  |
| `details.pricing.iptuList[].installmentQuantity` | integer |  |  |  |
| `details.location` | object |  |  |  |
| `details.location.city` | string |  |  |  |
| `details.location.neighborhood` | string |  |  |  |
| `details.location.zone` | string |  |  |  |
| `details.location.state` | object |  |  |  |
| `details.location.state.abbreviation` | string |  | example="SP" |  |
| `details.location.state.value` | string |  | example="São Paulo" |  |
| `details.location.country` | object |  |  |  |
| `details.location.country.abbreviation` | string |  | example="BR" |  |
| `details.location.country.value` | string |  | example="Brasil" |  |
| `details.location.fullLocation` | object |  |  | Presente somente com `address_consent`. |
| `details.location.fullLocation.address` | string |  |  |  |
| `details.location.fullLocation.streetNumber` | string |  |  |  |
| `details.location.fullLocation.complement` | string |  |  |  |
| `details.location.fullLocation.postalCode` | string |  | example="04564-005" |  |
| `details.location.fullLocation.latitude` | number |  |  |  |
| `details.location.fullLocation.longitude` | number |  |  |  |
| `details.features` | array<string> |  |  |  |
| `details.createAt` | string (date-time) |  |  |  |
| `details.updateAt` | string (date-time) |  |  |  |
| `media` | object |  |  |  |
| `media.image` | array<object> |  |  |  |
| `media.image[].url` | string (uri) |  |  |  |
| `media.image[].urlWithWatermark` | string (uri) |  |  |  |
| `media.image[].caption` | string |  |  |  |
| `media.image[].isPrimary` | boolean |  |  |  |
| `media.video` | array<object> |  |  |  |
| `media.video[].name` | string |  |  |  |
| `media.video[].url` | string (uri) |  |  |  |
| `media.imageCondo` | array<object> |  |  | Presente somente com `condo_photos_consent`. |
| `media.imageCondo[].url` | string (uri) |  |  |  |
| `media.imageCondo[].caption` | string |  |  |  |
| `brokersCaptured` | object |  |  |  |
| `brokersCaptured.name` | string |  |  |  |
| `brokersCaptured.email` | string (email) |  |  |  |
| `brokersCaptured.phone` | string |  |  |  |
| `owner` | array<object> |  |  | Presente somente com `owner_data_consent`. Vazio caso contrário. |
| `owner[].identification` | string |  |  | CPF ou CNPJ. |
| `owner[].name` | string |  |  |  |
| `owner[].email` | string (email) |  |  |  |
| `owner[].phone` | string |  |  |  |
| `changedFields` | array<string> |  | example=["details.pricing.salePrice", "details.description"] | Campos do imóvel que foram alterados neste evento. |


_Exemplo — exemplo:_
```json
{
  "agencyId": "12345",
  "propertyId": "p_456",
  "propertyCode": "AP-100",
  "eventType": "property.updated",
  "changedFields": [
    "details.pricing.salePrice",
    "details.description"
  ],
  "details": {
    "pricing": {
      "salePrice": {
        "value": 820000,
        "currency": "BRL"
      }
    }
  },
  "title": "Apartamento 3 quartos - Moema",
  "purpose": "SALE"
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `DELETE (webhook) property.deleted`
**Imóvel removido** — operationId `webhookPropertyDeleted`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando um imóvel é **removido do canal**. O payload é mínimo
— apenas `propertyId` e `agencyId` — pois o imóvel pode não estar mais
disponível no índice no momento da entrega.

**Método HTTP enviado pela Kenlo:** `DELETE`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `propertyId` | string | sim | example="p_456" |  |
| `agencyId` | string | sim | example="12345" |  |
| `eventType` | string | sim | example="property.deleted" |  |


_Exemplo — exemplo:_
```json
{
  "propertyId": "p_456",
  "agencyId": "12345",
  "eventType": "property.deleted"
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.created`
**Lead criado** — operationId `webhookLeadCreated`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando um **novo atendimento** é gerado para a imobiliária.
Exige o consentimento `lead_get_status_consent` habilitado.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientId": 78901,
  "clientAttendId": 441122,
  "clientName": "Pedro Fernandes",
  "clientEmail": "pedro@email.com.br",
  "clientActive": true,
  "operationId": 3,
  "stepId": 1,
  "hasBot": false,
  "hasQualification": false,
  "leadScoring": null,
  "originMedia": "portal-kenlo",
  "active": true,
  "archivingReason": null,
  "clientPhones": [
    {
      "phone": "11977776666",
      "phoneType": 1,
      "pendingMessages": 0
    }
  ],
  "finished": false,
  "brokers": [],
  "observation": null,
  "isArchiving": false,
  "isBrokerTransfer": false,
  "isPremium": false,
  "noBotReason": null,
  "qualificationOriginId": null,
  "externalChatUrl": null,
  "createdAt": "2026-07-17T14:32:00.000Z"
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.move`
**Lead moveu de etapa** — operationId `webhookLeadMove`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando um lead avança ou regride de **etapa no funil**
(ex.: `CONTACT → VISIT → PROPOSAL`). O payload é o estado completo
do atendimento após a movimentação.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientAttendId": 441122,
  "clientName": "Pedro Fernandes",
  "clientEmail": "pedro@email.com.br",
  "operationId": 3,
  "stepId": 2,
  "active": true,
  "finished": false,
  "createdAt": "2026-07-17T14:32:00.000Z"
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.transfer`
**Lead transferido** — operationId `webhookLeadTransfer`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando um lead é **transferido de um corretor para outro**.
O campo `brokers` do payload reflete a nova atribuição.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientAttendId": 441122,
  "clientName": "Pedro Fernandes",
  "isBrokerTransfer": true,
  "brokers": [
    {
      "brokerId": 9901,
      "brokerName": "Ana Costa"
    }
  ],
  "active": true,
  "createdAt": "2026-07-17T14:32:00.000Z"
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.archive`
**Lead arquivado** — operationId `webhookLeadArchive`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando um lead é **arquivado**. O campo `archivingReason`
indica o motivo selecionado pelo corretor.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientAttendId": 441122,
  "clientName": "Pedro Fernandes",
  "active": false,
  "isArchiving": true,
  "archivingReason": "Não tem interesse no momento",
  "createdAt": "2026-07-17T14:32:00.000Z"
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.unarchive`
**Lead desarquivado** — operationId `webhookLeadUnarchive`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando um lead **retorna ao funil** após ter sido arquivado.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientAttendId": 441122,
  "clientName": "Pedro Fernandes",
  "active": true,
  "isArchiving": false,
  "archivingReason": null,
  "createdAt": "2026-07-17T14:32:00.000Z"
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.accepted`
**Lead aceito** — operationId `webhookLeadAccepted`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando um corretor **aceita formalmente o atendimento**
— confirmação de responsabilidade pelo lead.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientAttendId": 441122,
  "clientName": "Pedro Fernandes",
  "clientEmail": "pedro@email.com.br",
  "active": true,
  "finished": false,
  "brokers": [
    {
      "brokerId": 9901,
      "brokerName": "Ana Costa"
    }
  ],
  "createdAt": "2026-07-17T14:32:00.000Z"
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.visit.schedule`
**Visita agendada** — operationId `webhookLeadVisitSchedule`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando uma **visita é agendada** para um imóvel do atendimento.

`scheduledDate` é a data/hora combinada da visita. `propertyId` diz qual imóvel
será visitado — em atendimento de empreendimento vem `enterpriseId` no lugar.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |
| `propertyId` | integer |  |  | Imóvel da visita. Omitido em atendimento de empreendimento. |
| `enterpriseId` | integer |  |  | Empreendimento da visita, quando não há imóvel específico. |
| `attendPropertyId` | integer |  |  | ID interno da relação atendimento–imóvel. Útil para correlacionar eventos da mesma visita. |
| `scheduledDate` | string (date-time) |  |  | Data/hora combinada da visita, no fuso America/Sao_Paulo. Omitido quando não há agendamento registrado. |
| `action` | integer |  |  | Código da ação no CRM: 22 agendada, 23 realizada, 24 remarcada, 25 cancelada, 26 a confirmar. |
| `updatedStep` | integer |  |  | Etapa do funil após a ação. |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientAttendId": 441122,
  "clientName": "Pedro Fernandes",
  "propertyId": 778899,
  "attendPropertyId": 1670167,
  "scheduledDate": "2026-09-25T14:00:00-03:00",
  "action": 22,
  "updatedStep": 2,
  "createdAt": "2026-07-17T14:32:00.000Z"
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.visit.reschedule`
**Visita remarcada** — operationId `webhookLeadVisitReschedule`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando uma visita já agendada é **remarcada**. `scheduledDate` traz a
**nova** data; a anterior não é reenviada.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |
| `propertyId` | integer |  |  | Imóvel da visita. Omitido em atendimento de empreendimento. |
| `enterpriseId` | integer |  |  | Empreendimento da visita, quando não há imóvel específico. |
| `attendPropertyId` | integer |  |  | ID interno da relação atendimento–imóvel. Útil para correlacionar eventos da mesma visita. |
| `scheduledDate` | string (date-time) |  |  | Data/hora combinada da visita, no fuso America/Sao_Paulo. Omitido quando não há agendamento registrado. |
| `action` | integer |  |  | Código da ação no CRM: 22 agendada, 23 realizada, 24 remarcada, 25 cancelada, 26 a confirmar. |
| `updatedStep` | integer |  |  | Etapa do funil após a ação. |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientAttendId": 441122,
  "propertyId": 778899,
  "attendPropertyId": 1670167,
  "scheduledDate": "2026-09-27T10:30:00-03:00",
  "action": 24,
  "updatedStep": 2
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.visit.confirm`
**Visita a confirmar** — operationId `webhookLeadVisitConfirm`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando a visita entra no estado **a confirmar** — a data está próxima
e o atendimento aguarda a confirmação do cliente.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |
| `propertyId` | integer |  |  | Imóvel da visita. Omitido em atendimento de empreendimento. |
| `enterpriseId` | integer |  |  | Empreendimento da visita, quando não há imóvel específico. |
| `attendPropertyId` | integer |  |  | ID interno da relação atendimento–imóvel. Útil para correlacionar eventos da mesma visita. |
| `scheduledDate` | string (date-time) |  |  | Data/hora combinada da visita, no fuso America/Sao_Paulo. Omitido quando não há agendamento registrado. |
| `action` | integer |  |  | Código da ação no CRM: 22 agendada, 23 realizada, 24 remarcada, 25 cancelada, 26 a confirmar. |
| `updatedStep` | integer |  |  | Etapa do funil após a ação. |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientAttendId": 441122,
  "propertyId": 778899,
  "attendPropertyId": 1670167,
  "scheduledDate": "2026-09-25T14:00:00-03:00",
  "action": 26,
  "updatedStep": 2
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.visit.end`
**Visita realizada** — operationId `webhookLeadVisitEnd`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando a visita é marcada como **realizada**.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |
| `propertyId` | integer |  |  | Imóvel da visita. Omitido em atendimento de empreendimento. |
| `enterpriseId` | integer |  |  | Empreendimento da visita, quando não há imóvel específico. |
| `attendPropertyId` | integer |  |  | ID interno da relação atendimento–imóvel. Útil para correlacionar eventos da mesma visita. |
| `scheduledDate` | string (date-time) |  |  | Data/hora combinada da visita, no fuso America/Sao_Paulo. Omitido quando não há agendamento registrado. |
| `action` | integer |  |  | Código da ação no CRM: 22 agendada, 23 realizada, 24 remarcada, 25 cancelada, 26 a confirmar. |
| `updatedStep` | integer |  |  | Etapa do funil após a ação. |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientAttendId": 441122,
  "propertyId": 778899,
  "attendPropertyId": 1670167,
  "scheduledDate": "2026-09-25T14:00:00-03:00",
  "action": 23,
  "updatedStep": 2
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

### `POST (webhook) lead.visit.cancel`
**Visita cancelada** — operationId `webhookLeadVisitCancel`

_Autenticação: kenloApiKey + kenloUserInfo_

Disparado quando a visita é **cancelada**. `scheduledDate` traz a data que fora
combinada, quando ainda existe registro dela — o campo é omitido se não houver.

**Método HTTP enviado pela Kenlo:** `POST`

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `WebhookLeadPayload & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |
| `propertyId` | integer |  |  | Imóvel da visita. Omitido em atendimento de empreendimento. |
| `enterpriseId` | integer |  |  | Empreendimento da visita, quando não há imóvel específico. |
| `attendPropertyId` | integer |  |  | ID interno da relação atendimento–imóvel. Útil para correlacionar eventos da mesma visita. |
| `scheduledDate` | string (date-time) |  |  | Data/hora combinada da visita, no fuso America/Sao_Paulo. Omitido quando não há agendamento registrado. |
| `action` | integer |  |  | Código da ação no CRM: 22 agendada, 23 realizada, 24 remarcada, 25 cancelada, 26 a confirmar. |
| `updatedStep` | integer |  |  | Etapa do funil após a ação. |


_Exemplo — exemplo:_
```json
{
  "agencyId": 12345,
  "clientAttendId": 441122,
  "propertyId": 778899,
  "attendPropertyId": 1670167,
  "action": 25,
  "updatedStep": 1
}
```


**Respostas**

- **200** — Evento recebido com sucesso. Qualquer código 2xx é aceito.

---

## Partner usage

Mundo-K: o que o parceiro fez para a imobiliária (placa instalada, crédito aprovado,
apólice emitida...) e, para a imobiliária, o valor de cada parceiro mês a mês.

### `GET /v2/partner/usage-events/types`
**Catálogo de eventos de uso** — operationId `listPartnerUsageEventTypes`

_Autenticação: kenloApiKey + kenloUserInfo_

Os tipos de evento de uso que a Kenlo aceita, com o nome para a tela e a categoria.
O catálogo é dado, não código: um tipo novo aparece aqui sem nova versão da API.
Para pedir um tipo que ainda não existe, fale com a Kenlo. Só chave de parceiro
(a chave da própria imobiliária recebe 403 `PARTNER_ONLY`).

**Respostas**

- **200** — Catálogo.

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "items": [
    {
      "type": "placa.instalada",
      "label": "Placa instalada",
      "category": "placas"
    },
    {
      "type": "credito.aprovado",
      "label": "Credito aprovado",
      "category": "credito"
    }
  ]
}
```


---

### `POST /v2/partner/usage-events`
**Registrar o que o parceiro fez para a imobiliária** — operationId `recordPartnerUsageEvents`

_Autenticação: kenloApiKey + kenloUserInfo_

O parceiro conta à imobiliária o que fez por ela além de mandar leads: placa instalada,
crédito aprovado, apólice emitida, fotos entregues, vistoria feita. A imobiliária vê esses
eventos, mês a mês, ao lado dos leads que o parceiro trouxe.

- A imobiliária é a do `x-user-info`; o parceiro é o da chave. Nada disso vem do corpo.
- Até 100 eventos por chamada. Cada evento é validado sozinho: os válidos são gravados e
  cada recusa volta em `rejected` com a posição e o motivo.
- `externalId` é o seu id para o fato. Mandar o mesmo `externalId` de novo **não duplica**
  (conta em `duplicates`).
- **Sem dado pessoal**: só referências que a imobiliária já tem (código do imóvel, id do
  lead). Qualquer outro campo é descartado. Um id que contenha um CPF ou CNPJ válido
  (com ou sem separadores) é recusado.
- `occurredAt` até 90 dias atrás, nunca no futuro. `quantity` de 1 a 1.000.
- Limite por imobiliária: até 500 eventos e 5.000 unidades recebidos por dia (UTC). O que
  passar do limite volta em `rejected`.
- A chave da própria imobiliária recebe 403 `PARTNER_ONLY`.
- Chave de teste: grava só na imobiliária de demonstração. Nas imobiliárias reais, só
  depois da homologação.

**Corpo da requisição** (obrigatório)

Content-Type `application/json` — schema `object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `events` | array<object> | sim | maxItems=100; minItems=1 |  |
| `events[].type` | string | sim |  | Um tipo do catálogo (GET /v2/partner/usage-events/types). |
| `events[].occurredAt` | string (date-time) | sim |  |  |
| `events[].externalId` | string | sim | maxLength=120; pattern="^[A-Za-z0-9._:-]+$" |  |
| `events[].propertyCode` | string |  | maxLength=60 | Código do imóvel na imobiliária, quando o fato é sobre um imóvel. |
| `events[].leadId` | string |  | maxLength=100 | Id do atendimento, quando o fato é sobre um lead. |
| `events[].quantity` | integer |  | default=1; minimum=1; maximum=1000 |  |


_Exemplo — exemplo:_
```json
{
  "events": [
    {
      "type": "placa.instalada",
      "occurredAt": "2026-10-30T10:00:00Z",
      "externalId": "sign-001",
      "propertyCode": "AP0001"
    },
    {
      "type": "credito.aprovado",
      "occurredAt": "2026-10-31T15:20:00Z",
      "externalId": "loan-77",
      "leadId": "123456"
    }
  ]
}
```


**Respostas**

- **200** — Resultado por evento.
- **400** — Corpo inválido (sem `events`, vazio ou com mais de 100).
- **403** — Chave sem a rota, imobiliária não vinculada, ou chave da própria imobiliária (`PARTNER_ONLY`).

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "received": 2,
  "saved": 2,
  "duplicates": 0,
  "rejected": []
}
```


---

### `GET /v2/partner/usage-events`
**Consultar os eventos de uso que você registrou** — operationId `listPartnerUsageEvents`

_Autenticação: kenloApiKey + kenloUserInfo_

Os eventos que este parceiro registrou para a imobiliária do `x-user-info`, do mais novo
para o mais antigo. Janela por mês (`from`/`to` no formato `YYYY-MM`, padrão o mês atual,
até 12 meses).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `from` | query | string |  | pattern="^\\d{4}-\\d{2}$" |  |
| `to` | query | string |  | pattern="^\\d{4}-\\d{2}$" |  |
| `page` | query | integer |  | default=1; minimum=1 |  |
| `pageSize` | query | integer |  | default=50; minimum=1; maximum=100 |  |

**Respostas**

- **200** — Página de eventos.
- **400** — Janela inválida.

**Corpo da resposta 200** (`application/json`) — schema `any`

_Tipo: any_


_Exemplo — exemplo:_
```json
{
  "window": {
    "from": "2026-11",
    "to": "2026-11"
  },
  "items": [
    {
      "type": "placa.instalada",
      "occurredAt": "2026-11-01T10:00:00.000Z",
      "externalId": "sign-001",
      "propertyCode": "AP0001",
      "leadId": null,
      "quantity": 1,
      "receivedAt": "2026-11-01T10:00:02.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 50,
    "total": 1,
    "totalPages": 1
  }
}
```


---

## Reports

Datasets analíticos D-1 (D menos 1 dia útil) por imobiliária: imóveis,
clientes, visitas, propostas, fechamentos e transferências de leads.

**Paginação por cursor estável**: o `dataAsOf` é a data de carga D-1,
recarregada diariamente. O cursor codifica a posição e o `dataAsOf` da
página que o gerou. Se o dataset for recarregado enquanto você pagina
(novo D-1), o cursor fica inválido — o servidor responde `409 CursorExpired`
e você deve reiniciar sem cursor.

**Quota**: 200 requisições por dia por parceiro por dataset. Resets à
meia-noite no fuso America/Sao_Paulo. `429` quando excedido, com `Retry-After`
em segundos até o próximo reset.

**Gating**: `403` quando o parceiro não tem consentimento da imobiliária para
este dataset. `reports:read` é o escopo exigido na API Key.

### `GET /v2/reports/properties`
**Dataset de imóveis (D-1)** — operationId `listReportsProperties`

_Autenticação: kenloApiKey_

Retorna o snapshot D-1 do cadastro de imóveis da imobiliária autenticada,
paginado por cursor.

**Dados disponíveis**: identificadores, filial, status, atributos físicos
(dormitórios, suítes, banheiros, garagens), flags comerciais (anunciar,
destaque, aceita financiamento, permuta, locação, venda), áreas, preços,
tipo de imóvel, finalidade, endereço, empreendimento, condomínio,
mercado e listas de captadores.

> O campo `id_imobiliaria` **não está na resposta** — ele é a chave de
> segurança inferida do token, não um campo retornável.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `updatedAfter` | query | string |  |  | Filtra registros atualizados a partir desta data/hora. Dois formatos aceitos: - `YYYY-MM-DD` — data sem hora (interpreta como início do dia em UTC) - ISO-8601 com sufixo `Z` explícito — ex: `2026-10-01T00:00:00Z` Qualquer outro formato (fuso diferente de `Z`, hora sem timezone) é rejeitado com `400 VALIDATION_ERROR`. Janelas muito largas que gerariam uma query excessivamente cara também retornam `400` — reduza o período ou o `pageSize`. |
| `cursor` | query | string |  |  | Cursor opaco (base64url) devolvido em `pagination.cursor` da página anterior. Ausente = início do dataset para a data `dataAsOf` atual. O cursor codifica a posição **e** o `dataAsOf` da carga que o gerou. Se o dataset for recarregado com um novo D-1 enquanto você pagina, o `dataAsOf` muda e o cursor fica inválido — o servidor responde `409 CursorExpired`. Reinicie a paginação sem cursor. Cursor malformado retorna `400 VALIDATION_ERROR`. |
| `pageSize` | query | integer |  | default=100; minimum=1; maximum=1000 | Itens por página. Intervalo `[1, 1000]`. Default `100`. |

**Respostas**

- **200** — Página do dataset de imóveis.
- **400** (`ReportsValidationError`) — 400 — Parâmetro inválido. Possíveis causas: - `pageSize` fora do intervalo `[1, 1000]` - `cursor` malformado (base64url inválido ou estrutura corrompida) - `updatedAfter` em formato não suportado (precisa ser `YYYY-MM-DD` ou ISO-8601 com `Z`) - Janela de tempo muito larga — reduza o período com `updatedAfter` ou diminua `pageSize`
- **403** (`ReportsForbidden`) — 403 — O parceiro autenticado não tem consentimento da imobiliária para acessar este dataset. Configure o consentimento no Marketplace Kenlo. - `CONSENT_REQUIRED`: o pedido não tem imobiliária vinculada. - `CONSENT_DENIED`: a imobiliária não respondeu "sim" para `report_data_consent` para este parceiro (`details[].rule`). Com o relatório liberado, colunas pessoais cujo consentimento foi negado (`lead_contact_pii_consent`, `broker_data_consent`, `address_consent`) simplesmente não vêm na resposta.
- **409** (`ReportsCursorExpired`) — 409 — O cursor está obsoleto porque o dataset foi recarregado com um novo D-1 desde que a paginação foi iniciada (R3: carga diária invalida cursores). O `dataAsOf` codificado no cursor difere do `dataAsOf` atual do dataset. Reinicie a paginação **sem cursor** para receber os dados do novo D-1.
- **429** (`ReportsQuotaExceeded`) — 429 — Quota diária de 200 requisições por parceiro por dataset excedida. Resets à meia-noite no fuso America/Sao_Paulo. O header `Retry-After` informa quantos segundos faltam para o próximo reset.
  - header `Retry-After`: Segundos até o reset da quota (meia-noite America/Sao_Paulo).
- **503** (`ReportsSourceUnavailable`) — 503 — O BigQuery (fonte dos datasets D-1) está temporariamente indisponível (`ReportSourceUnavailable`), ou o consentimento da imobiliária não pôde ser lido (`ConsentUnavailable`; nada é entregue sem ele). Tente novamente após o intervalo indicado no header `Retry-After`.
  - header `Retry-After`: Segundos sugeridos antes de nova tentativa.

**Corpo da resposta 200** (`application/json`) — schema `ReportsPageEnvelope & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<any> | sim |  | Registros da página. |
| `pagination` | ReportsCursorPagination | sim |  | Envelope de paginação por cursor dos endpoints /v2/reports. |
| `dataAsOf` | string | sim | example="2026-10-16" | Data do snapshot D-1 no formato `YYYY-MM-DD`. Todos os registros desta resposta são do snapshot recarregado neste dia. **Promessa do cursor estável**: enquanto `dataAsOf` não mudar entre páginas, o cursor permanece válido e a paginação é consistente — você percorre o mesmo snapshot do começo ao fim. Quando a carga diária atualiza o `dataAsOf`, qualquer cursor gerado antes expira imediatamente (`409 CursorExpired`). |
| `data` | array<ReportsPropertiesRow> |  |  |  |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "idImovel": 77104021,
      "idListagem": "OPEN_PROPERTY_84499613",
      "txImovelStatus": "Disponível",
      "idImovelStatus": 1,
      "dtCadastro": "2025-01-15",
      "dtAtualizacao": "2026-10-16T10:30:00Z",
      "inDorm": 3,
      "inSuites": 1,
      "inBanheiros": 2,
      "inGaragens": 1,
      "flAnunciar": true,
      "dlPrecoVenda": 850000,
      "txTipo": "Apartamento",
      "txEstado": "SP",
      "txCidade": "São Paulo",
      "txBairro": "Moema",
      "cep": "04564-005"
    }
  ],
  "pagination": {
    "cursor": "eyJhc09mIjoiMjAyNi0xMC0xNiIsInBvcyI6WyIyMDI2LTEwLTE2VDEwOjMwOjAwWiIsIjEyMzQiXX0",
    "hasMore": true,
    "total": 12500
  },
  "dataAsOf": "2026-10-16"
}
```


---

### `GET /v2/reports/customers`
**Dataset de clientes (D-1)** — operationId `listReportsCustomers`

_Autenticação: kenloApiKey_

Retorna o snapshot D-1 do cadastro de clientes da imobiliária autenticada,
paginado por cursor.

**Dados disponíveis**: identificador, datas de cadastro/atualização/último
atendimento, nome (`txNome`), status ativo, referência, usuário/equipe/filial
de cadastro, mídia de origem, e-mails e telefones.

> `emails` e `telefones` são arrays de string e número, respectivamente —
> campos STRUCT do BigQuery, achatados na resposta. Presente apenas quando o
> parceiro tem consentimento de dados pessoais para esta imobiliária (LGPD §5).

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `updatedAfter` | query | string |  |  | Filtra registros atualizados a partir desta data/hora. Dois formatos aceitos: - `YYYY-MM-DD` — data sem hora (interpreta como início do dia em UTC) - ISO-8601 com sufixo `Z` explícito — ex: `2026-10-01T00:00:00Z` Qualquer outro formato (fuso diferente de `Z`, hora sem timezone) é rejeitado com `400 VALIDATION_ERROR`. Janelas muito largas que gerariam uma query excessivamente cara também retornam `400` — reduza o período ou o `pageSize`. |
| `cursor` | query | string |  |  | Cursor opaco (base64url) devolvido em `pagination.cursor` da página anterior. Ausente = início do dataset para a data `dataAsOf` atual. O cursor codifica a posição **e** o `dataAsOf` da carga que o gerou. Se o dataset for recarregado com um novo D-1 enquanto você pagina, o `dataAsOf` muda e o cursor fica inválido — o servidor responde `409 CursorExpired`. Reinicie a paginação sem cursor. Cursor malformado retorna `400 VALIDATION_ERROR`. |
| `pageSize` | query | integer |  | default=100; minimum=1; maximum=1000 | Itens por página. Intervalo `[1, 1000]`. Default `100`. |

**Respostas**

- **200** — Página do dataset de clientes.
- **400** (`ReportsValidationError`) — 400 — Parâmetro inválido. Possíveis causas: - `pageSize` fora do intervalo `[1, 1000]` - `cursor` malformado (base64url inválido ou estrutura corrompida) - `updatedAfter` em formato não suportado (precisa ser `YYYY-MM-DD` ou ISO-8601 com `Z`) - Janela de tempo muito larga — reduza o período com `updatedAfter` ou diminua `pageSize`
- **403** (`ReportsForbidden`) — 403 — O parceiro autenticado não tem consentimento da imobiliária para acessar este dataset. Configure o consentimento no Marketplace Kenlo. - `CONSENT_REQUIRED`: o pedido não tem imobiliária vinculada. - `CONSENT_DENIED`: a imobiliária não respondeu "sim" para `report_data_consent` para este parceiro (`details[].rule`). Com o relatório liberado, colunas pessoais cujo consentimento foi negado (`lead_contact_pii_consent`, `broker_data_consent`, `address_consent`) simplesmente não vêm na resposta.
- **409** (`ReportsCursorExpired`) — 409 — O cursor está obsoleto porque o dataset foi recarregado com um novo D-1 desde que a paginação foi iniciada (R3: carga diária invalida cursores). O `dataAsOf` codificado no cursor difere do `dataAsOf` atual do dataset. Reinicie a paginação **sem cursor** para receber os dados do novo D-1.
- **429** (`ReportsQuotaExceeded`) — 429 — Quota diária de 200 requisições por parceiro por dataset excedida. Resets à meia-noite no fuso America/Sao_Paulo. O header `Retry-After` informa quantos segundos faltam para o próximo reset.
  - header `Retry-After`: Segundos até o reset da quota (meia-noite America/Sao_Paulo).
- **503** (`ReportsSourceUnavailable`) — 503 — O BigQuery (fonte dos datasets D-1) está temporariamente indisponível (`ReportSourceUnavailable`), ou o consentimento da imobiliária não pôde ser lido (`ConsentUnavailable`; nada é entregue sem ele). Tente novamente após o intervalo indicado no header `Retry-After`.
  - header `Retry-After`: Segundos sugeridos antes de nova tentativa.

**Corpo da resposta 200** (`application/json`) — schema `ReportsPageEnvelope & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<any> | sim |  | Registros da página. |
| `pagination` | ReportsCursorPagination | sim |  | Envelope de paginação por cursor dos endpoints /v2/reports. |
| `dataAsOf` | string | sim | example="2026-10-16" | Data do snapshot D-1 no formato `YYYY-MM-DD`. Todos os registros desta resposta são do snapshot recarregado neste dia. **Promessa do cursor estável**: enquanto `dataAsOf` não mudar entre páginas, o cursor permanece válido e a paginação é consistente — você percorre o mesmo snapshot do começo ao fim. Quando a carga diária atualiza o `dataAsOf`, qualquer cursor gerado antes expira imediatamente (`409 CursorExpired`). |
| `data` | array<ReportsCustomersRow> |  |  |  |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "idCliente": 45678901,
      "dtCadastro": "2025-03-10",
      "dtAtualizado": "2026-10-15T09:00:00Z",
      "txNome": "Ana Souza",
      "flAtivo": true,
      "txMidia": "Google Ads",
      "emails": [
        "ana@email.com"
      ],
      "telefones": [
        11987654321
      ]
    }
  ],
  "pagination": {
    "cursor": "eyJhc09mIjoiMjAyNi0xMC0xNiIsInBvcyI6WyIyMDI2LTEwLTE1VDA5OjAwOjAwWiIsIjU2NzgiXX0",
    "hasMore": false,
    "total": 3210
  },
  "dataAsOf": "2026-10-16"
}
```


---

### `GET /v2/reports/visits`
**Dataset de visitas (D-1)** — operationId `listReportsVisits`

_Autenticação: kenloApiKey_

Retorna o snapshot D-1 do registro de visitas da imobiliária autenticada,
paginado por cursor.

**Dados disponíveis**: imóvel e cliente visitados, tipo de imóvel, operação,
grupo/tipo/nome de mídia, status, corretor e equipe responsáveis, filial,
datas do evento, flag de visita realizada, interesse, parecer do corretor,
notas de avaliação (conservação, localização, valor), roteiro, endereço e
finalidade/mercado.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `updatedAfter` | query | string |  |  | Filtra registros atualizados a partir desta data/hora. Dois formatos aceitos: - `YYYY-MM-DD` — data sem hora (interpreta como início do dia em UTC) - ISO-8601 com sufixo `Z` explícito — ex: `2026-10-01T00:00:00Z` Qualquer outro formato (fuso diferente de `Z`, hora sem timezone) é rejeitado com `400 VALIDATION_ERROR`. Janelas muito largas que gerariam uma query excessivamente cara também retornam `400` — reduza o período ou o `pageSize`. |
| `cursor` | query | string |  |  | Cursor opaco (base64url) devolvido em `pagination.cursor` da página anterior. Ausente = início do dataset para a data `dataAsOf` atual. O cursor codifica a posição **e** o `dataAsOf` da carga que o gerou. Se o dataset for recarregado com um novo D-1 enquanto você pagina, o `dataAsOf` muda e o cursor fica inválido — o servidor responde `409 CursorExpired`. Reinicie a paginação sem cursor. Cursor malformado retorna `400 VALIDATION_ERROR`. |
| `pageSize` | query | integer |  | default=100; minimum=1; maximum=1000 | Itens por página. Intervalo `[1, 1000]`. Default `100`. |

**Respostas**

- **200** — Página do dataset de visitas.
- **400** (`ReportsValidationError`) — 400 — Parâmetro inválido. Possíveis causas: - `pageSize` fora do intervalo `[1, 1000]` - `cursor` malformado (base64url inválido ou estrutura corrompida) - `updatedAfter` em formato não suportado (precisa ser `YYYY-MM-DD` ou ISO-8601 com `Z`) - Janela de tempo muito larga — reduza o período com `updatedAfter` ou diminua `pageSize`
- **403** (`ReportsForbidden`) — 403 — O parceiro autenticado não tem consentimento da imobiliária para acessar este dataset. Configure o consentimento no Marketplace Kenlo. - `CONSENT_REQUIRED`: o pedido não tem imobiliária vinculada. - `CONSENT_DENIED`: a imobiliária não respondeu "sim" para `report_data_consent` para este parceiro (`details[].rule`). Com o relatório liberado, colunas pessoais cujo consentimento foi negado (`lead_contact_pii_consent`, `broker_data_consent`, `address_consent`) simplesmente não vêm na resposta.
- **409** (`ReportsCursorExpired`) — 409 — O cursor está obsoleto porque o dataset foi recarregado com um novo D-1 desde que a paginação foi iniciada (R3: carga diária invalida cursores). O `dataAsOf` codificado no cursor difere do `dataAsOf` atual do dataset. Reinicie a paginação **sem cursor** para receber os dados do novo D-1.
- **429** (`ReportsQuotaExceeded`) — 429 — Quota diária de 200 requisições por parceiro por dataset excedida. Resets à meia-noite no fuso America/Sao_Paulo. O header `Retry-After` informa quantos segundos faltam para o próximo reset.
  - header `Retry-After`: Segundos até o reset da quota (meia-noite America/Sao_Paulo).
- **503** (`ReportsSourceUnavailable`) — 503 — O BigQuery (fonte dos datasets D-1) está temporariamente indisponível (`ReportSourceUnavailable`), ou o consentimento da imobiliária não pôde ser lido (`ConsentUnavailable`; nada é entregue sem ele). Tente novamente após o intervalo indicado no header `Retry-After`.
  - header `Retry-After`: Segundos sugeridos antes de nova tentativa.

**Corpo da resposta 200** (`application/json`) — schema `ReportsPageEnvelope & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<any> | sim |  | Registros da página. |
| `pagination` | ReportsCursorPagination | sim |  | Envelope de paginação por cursor dos endpoints /v2/reports. |
| `dataAsOf` | string | sim | example="2026-10-16" | Data do snapshot D-1 no formato `YYYY-MM-DD`. Todos os registros desta resposta são do snapshot recarregado neste dia. **Promessa do cursor estável**: enquanto `dataAsOf` não mudar entre páginas, o cursor permanece válido e a paginação é consistente — você percorre o mesmo snapshot do começo ao fim. Quando a carga diária atualiza o `dataAsOf`, qualquer cursor gerado antes expira imediatamente (`409 CursorExpired`). |
| `data` | array<ReportsVisitsRow> |  |  |  |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "idImovel": 77104021,
      "idCliente": 45678901,
      "tipoImovel": "Apartamento",
      "operacao": "Venda",
      "grupoMidia": "Online",
      "status": "Realizada",
      "corretor": "Maria Silva",
      "dhCadastroVisita": "2026-10-14T14:00:00Z",
      "dtEvento": "2026-10-15",
      "flVisitado": true
    }
  ],
  "pagination": {
    "cursor": null,
    "hasMore": false,
    "total": 890
  },
  "dataAsOf": "2026-10-16"
}
```


---

### `GET /v2/reports/proposals`
**Dataset de propostas (D-1)** — operationId `listReportsProposals`

_Autenticação: kenloApiKey_

Retorna o snapshot D-1 do registro de propostas da imobiliária autenticada,
paginado por cursor.

**Dados disponíveis**: identificadores da proposta e do imóvel, cliente,
operação, tipo de imóvel, grupo/tipo/nome de mídia, valor, status,
condições, datas, corretor e equipe responsáveis, filial, endereço,
finalidade, mercado e corretor captador.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `updatedAfter` | query | string |  |  | Filtra registros atualizados a partir desta data/hora. Dois formatos aceitos: - `YYYY-MM-DD` — data sem hora (interpreta como início do dia em UTC) - ISO-8601 com sufixo `Z` explícito — ex: `2026-10-01T00:00:00Z` Qualquer outro formato (fuso diferente de `Z`, hora sem timezone) é rejeitado com `400 VALIDATION_ERROR`. Janelas muito largas que gerariam uma query excessivamente cara também retornam `400` — reduza o período ou o `pageSize`. |
| `cursor` | query | string |  |  | Cursor opaco (base64url) devolvido em `pagination.cursor` da página anterior. Ausente = início do dataset para a data `dataAsOf` atual. O cursor codifica a posição **e** o `dataAsOf` da carga que o gerou. Se o dataset for recarregado com um novo D-1 enquanto você pagina, o `dataAsOf` muda e o cursor fica inválido — o servidor responde `409 CursorExpired`. Reinicie a paginação sem cursor. Cursor malformado retorna `400 VALIDATION_ERROR`. |
| `pageSize` | query | integer |  | default=100; minimum=1; maximum=1000 | Itens por página. Intervalo `[1, 1000]`. Default `100`. |

**Respostas**

- **200** — Página do dataset de propostas.
- **400** (`ReportsValidationError`) — 400 — Parâmetro inválido. Possíveis causas: - `pageSize` fora do intervalo `[1, 1000]` - `cursor` malformado (base64url inválido ou estrutura corrompida) - `updatedAfter` em formato não suportado (precisa ser `YYYY-MM-DD` ou ISO-8601 com `Z`) - Janela de tempo muito larga — reduza o período com `updatedAfter` ou diminua `pageSize`
- **403** (`ReportsForbidden`) — 403 — O parceiro autenticado não tem consentimento da imobiliária para acessar este dataset. Configure o consentimento no Marketplace Kenlo. - `CONSENT_REQUIRED`: o pedido não tem imobiliária vinculada. - `CONSENT_DENIED`: a imobiliária não respondeu "sim" para `report_data_consent` para este parceiro (`details[].rule`). Com o relatório liberado, colunas pessoais cujo consentimento foi negado (`lead_contact_pii_consent`, `broker_data_consent`, `address_consent`) simplesmente não vêm na resposta.
- **409** (`ReportsCursorExpired`) — 409 — O cursor está obsoleto porque o dataset foi recarregado com um novo D-1 desde que a paginação foi iniciada (R3: carga diária invalida cursores). O `dataAsOf` codificado no cursor difere do `dataAsOf` atual do dataset. Reinicie a paginação **sem cursor** para receber os dados do novo D-1.
- **429** (`ReportsQuotaExceeded`) — 429 — Quota diária de 200 requisições por parceiro por dataset excedida. Resets à meia-noite no fuso America/Sao_Paulo. O header `Retry-After` informa quantos segundos faltam para o próximo reset.
  - header `Retry-After`: Segundos até o reset da quota (meia-noite America/Sao_Paulo).
- **503** (`ReportsSourceUnavailable`) — 503 — O BigQuery (fonte dos datasets D-1) está temporariamente indisponível (`ReportSourceUnavailable`), ou o consentimento da imobiliária não pôde ser lido (`ConsentUnavailable`; nada é entregue sem ele). Tente novamente após o intervalo indicado no header `Retry-After`.
  - header `Retry-After`: Segundos sugeridos antes de nova tentativa.

**Corpo da resposta 200** (`application/json`) — schema `ReportsPageEnvelope & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<any> | sim |  | Registros da página. |
| `pagination` | ReportsCursorPagination | sim |  | Envelope de paginação por cursor dos endpoints /v2/reports. |
| `dataAsOf` | string | sim | example="2026-10-16" | Data do snapshot D-1 no formato `YYYY-MM-DD`. Todos os registros desta resposta são do snapshot recarregado neste dia. **Promessa do cursor estável**: enquanto `dataAsOf` não mudar entre páginas, o cursor permanece válido e a paginação é consistente — você percorre o mesmo snapshot do começo ao fim. Quando a carga diária atualiza o `dataAsOf`, qualquer cursor gerado antes expira imediatamente (`409 CursorExpired`). |
| `data` | array<ReportsProposalsRow> |  |  |  |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "idImovelProposta": 98765432,
      "refProposta": "P-2026-001",
      "idImovel": 77104021,
      "idCliente": 45678901,
      "operacao": "Venda",
      "valor": 820000,
      "status": "Em análise",
      "dtEvento": "2026-10-10",
      "dtAtualizacao": "2026-10-15T08:00:00Z",
      "corretor": "João Admin"
    }
  ],
  "pagination": {
    "cursor": null,
    "hasMore": false,
    "total": 450
  },
  "dataAsOf": "2026-10-16"
}
```


---

### `GET /v2/reports/closings`
**Dataset de fechamentos (D-1)** — operationId `listReportsClosings`

_Autenticação: kenloApiKey_

Retorna o snapshot D-1 do registro de fechamentos (negociações concluídas)
da imobiliária autenticada, paginado por cursor.

**Dados disponíveis**: referência da negociação, operação, tipo de
fechamento, data do evento, valor global (VG), comissão e percentual,
flag de financiamento e valor financiado, parceria, corretor e equipe
responsáveis pelo fechamento, filial, identificador e atributos do imóvel
(tipo, referência, endereço), finalidade, mercado, mídia e valor anunciado.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `updatedAfter` | query | string |  |  | Filtra registros atualizados a partir desta data/hora. Dois formatos aceitos: - `YYYY-MM-DD` — data sem hora (interpreta como início do dia em UTC) - ISO-8601 com sufixo `Z` explícito — ex: `2026-10-01T00:00:00Z` Qualquer outro formato (fuso diferente de `Z`, hora sem timezone) é rejeitado com `400 VALIDATION_ERROR`. Janelas muito largas que gerariam uma query excessivamente cara também retornam `400` — reduza o período ou o `pageSize`. |
| `cursor` | query | string |  |  | Cursor opaco (base64url) devolvido em `pagination.cursor` da página anterior. Ausente = início do dataset para a data `dataAsOf` atual. O cursor codifica a posição **e** o `dataAsOf` da carga que o gerou. Se o dataset for recarregado com um novo D-1 enquanto você pagina, o `dataAsOf` muda e o cursor fica inválido — o servidor responde `409 CursorExpired`. Reinicie a paginação sem cursor. Cursor malformado retorna `400 VALIDATION_ERROR`. |
| `pageSize` | query | integer |  | default=100; minimum=1; maximum=1000 | Itens por página. Intervalo `[1, 1000]`. Default `100`. |

**Respostas**

- **200** — Página do dataset de fechamentos.
- **400** (`ReportsValidationError`) — 400 — Parâmetro inválido. Possíveis causas: - `pageSize` fora do intervalo `[1, 1000]` - `cursor` malformado (base64url inválido ou estrutura corrompida) - `updatedAfter` em formato não suportado (precisa ser `YYYY-MM-DD` ou ISO-8601 com `Z`) - Janela de tempo muito larga — reduza o período com `updatedAfter` ou diminua `pageSize`
- **403** (`ReportsForbidden`) — 403 — O parceiro autenticado não tem consentimento da imobiliária para acessar este dataset. Configure o consentimento no Marketplace Kenlo. - `CONSENT_REQUIRED`: o pedido não tem imobiliária vinculada. - `CONSENT_DENIED`: a imobiliária não respondeu "sim" para `report_data_consent` para este parceiro (`details[].rule`). Com o relatório liberado, colunas pessoais cujo consentimento foi negado (`lead_contact_pii_consent`, `broker_data_consent`, `address_consent`) simplesmente não vêm na resposta.
- **409** (`ReportsCursorExpired`) — 409 — O cursor está obsoleto porque o dataset foi recarregado com um novo D-1 desde que a paginação foi iniciada (R3: carga diária invalida cursores). O `dataAsOf` codificado no cursor difere do `dataAsOf` atual do dataset. Reinicie a paginação **sem cursor** para receber os dados do novo D-1.
- **429** (`ReportsQuotaExceeded`) — 429 — Quota diária de 200 requisições por parceiro por dataset excedida. Resets à meia-noite no fuso America/Sao_Paulo. O header `Retry-After` informa quantos segundos faltam para o próximo reset.
  - header `Retry-After`: Segundos até o reset da quota (meia-noite America/Sao_Paulo).
- **503** (`ReportsSourceUnavailable`) — 503 — O BigQuery (fonte dos datasets D-1) está temporariamente indisponível (`ReportSourceUnavailable`), ou o consentimento da imobiliária não pôde ser lido (`ConsentUnavailable`; nada é entregue sem ele). Tente novamente após o intervalo indicado no header `Retry-After`.
  - header `Retry-After`: Segundos sugeridos antes de nova tentativa.

**Corpo da resposta 200** (`application/json`) — schema `ReportsPageEnvelope & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<any> | sim |  | Registros da página. |
| `pagination` | ReportsCursorPagination | sim |  | Envelope de paginação por cursor dos endpoints /v2/reports. |
| `dataAsOf` | string | sim | example="2026-10-16" | Data do snapshot D-1 no formato `YYYY-MM-DD`. Todos os registros desta resposta são do snapshot recarregado neste dia. **Promessa do cursor estável**: enquanto `dataAsOf` não mudar entre páginas, o cursor permanece válido e a paginação é consistente — você percorre o mesmo snapshot do começo ao fim. Quando a carga diária atualiza o `dataAsOf`, qualquer cursor gerado antes expira imediatamente (`409 CursorExpired`). |
| `data` | array<ReportsClosingsRow> |  |  |  |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "cdRefNegociacao": "NEG-2026-0042",
      "operacao": "Venda",
      "tipo": "Fechamento Direto",
      "dtEvento": "2026-10-12",
      "vg": 850000,
      "comissao": 42500,
      "percentComissao": 5,
      "flFinanciado": false,
      "corretorFechamento": "Maria Silva",
      "idImovel": 77104021,
      "txTipo": "Apartamento",
      "txEstado": "SP",
      "txCidade": "São Paulo"
    }
  ],
  "pagination": {
    "cursor": null,
    "hasMore": false,
    "total": 120
  },
  "dataAsOf": "2026-10-16"
}
```


---

### `GET /v2/reports/lead-transfers`
**Dataset de transferências de leads (D-1)** — operationId `listReportsLeadTransfers`

_Autenticação: kenloApiKey_

Retorna o snapshot D-1 da distribuição de leads da imobiliária autenticada:
uma linha por lead recebido, com o corretor para quem foi transferido,
paginado por cursor. Equivale ao relatório do IMOB em
Atendimentos > Transferência manual > Relatório.

**Dados disponíveis**: id do lead, operação, data do evento, status
(Transferido, Pendente, Recusado), filial, id do cliente, mídia de origem,
corretor e equipe, imóvel de interesse (id, referência, tipo, valores),
localização (UF/cidade), mercado e, quando o lead passou pela roleta, a
regra aplicada (`idRotationHistory`, `ruleConfigId`, `chosenRuleTitle`,
`userName`, `dtHistorico`). Lead sem `idRotationHistory` não passou pela roleta.

**Sem dados pessoais do cliente**: nome, e-mail e telefone saem só por
`GET /v2/reports/customers`, cruzando por `idCliente`.

**`updatedAfter` é obrigatório** neste dataset (filtra por `dtEvento`).
Sem ele a rota responde 400. Janela recomendada: até 90 dias por varredura.
O `statusLead` pode mudar depois do `dtEvento` (Pendente → Transferido);
para capturar essas mudanças, releia os últimos 7 dias a cada sincronização.

**Parâmetros**

| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|---|
| `updatedAfter` | query | string |  |  | Filtra registros atualizados a partir desta data/hora. Dois formatos aceitos: - `YYYY-MM-DD` — data sem hora (interpreta como início do dia em UTC) - ISO-8601 com sufixo `Z` explícito — ex: `2026-10-01T00:00:00Z` Qualquer outro formato (fuso diferente de `Z`, hora sem timezone) é rejeitado com `400 VALIDATION_ERROR`. Janelas muito largas que gerariam uma query excessivamente cara também retornam `400` — reduza o período ou o `pageSize`. |
| `cursor` | query | string |  |  | Cursor opaco (base64url) devolvido em `pagination.cursor` da página anterior. Ausente = início do dataset para a data `dataAsOf` atual. O cursor codifica a posição **e** o `dataAsOf` da carga que o gerou. Se o dataset for recarregado com um novo D-1 enquanto você pagina, o `dataAsOf` muda e o cursor fica inválido — o servidor responde `409 CursorExpired`. Reinicie a paginação sem cursor. Cursor malformado retorna `400 VALIDATION_ERROR`. |
| `pageSize` | query | integer |  | default=100; minimum=1; maximum=1000 | Itens por página. Intervalo `[1, 1000]`. Default `100`. |

**Respostas**

- **200** — Página do dataset de transferências de leads.
- **400** (`ReportsValidationError`) — 400 — Parâmetro inválido. Possíveis causas: - `pageSize` fora do intervalo `[1, 1000]` - `cursor` malformado (base64url inválido ou estrutura corrompida) - `updatedAfter` em formato não suportado (precisa ser `YYYY-MM-DD` ou ISO-8601 com `Z`) - Janela de tempo muito larga — reduza o período com `updatedAfter` ou diminua `pageSize`
- **403** (`ReportsForbidden`) — 403 — O parceiro autenticado não tem consentimento da imobiliária para acessar este dataset. Configure o consentimento no Marketplace Kenlo. - `CONSENT_REQUIRED`: o pedido não tem imobiliária vinculada. - `CONSENT_DENIED`: a imobiliária não respondeu "sim" para `report_data_consent` para este parceiro (`details[].rule`). Com o relatório liberado, colunas pessoais cujo consentimento foi negado (`lead_contact_pii_consent`, `broker_data_consent`, `address_consent`) simplesmente não vêm na resposta.
- **409** (`ReportsCursorExpired`) — 409 — O cursor está obsoleto porque o dataset foi recarregado com um novo D-1 desde que a paginação foi iniciada (R3: carga diária invalida cursores). O `dataAsOf` codificado no cursor difere do `dataAsOf` atual do dataset. Reinicie a paginação **sem cursor** para receber os dados do novo D-1.
- **429** (`ReportsQuotaExceeded`) — 429 — Quota diária de 200 requisições por parceiro por dataset excedida. Resets à meia-noite no fuso America/Sao_Paulo. O header `Retry-After` informa quantos segundos faltam para o próximo reset.
  - header `Retry-After`: Segundos até o reset da quota (meia-noite America/Sao_Paulo).
- **503** (`ReportsSourceUnavailable`) — 503 — O BigQuery (fonte dos datasets D-1) está temporariamente indisponível (`ReportSourceUnavailable`), ou o consentimento da imobiliária não pôde ser lido (`ConsentUnavailable`; nada é entregue sem ele). Tente novamente após o intervalo indicado no header `Retry-After`.
  - header `Retry-After`: Segundos sugeridos antes de nova tentativa.

**Corpo da resposta 200** (`application/json`) — schema `ReportsPageEnvelope & object`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<any> | sim |  | Registros da página. |
| `pagination` | ReportsCursorPagination | sim |  | Envelope de paginação por cursor dos endpoints /v2/reports. |
| `dataAsOf` | string | sim | example="2026-10-16" | Data do snapshot D-1 no formato `YYYY-MM-DD`. Todos os registros desta resposta são do snapshot recarregado neste dia. **Promessa do cursor estável**: enquanto `dataAsOf` não mudar entre páginas, o cursor permanece válido e a paginação é consistente — você percorre o mesmo snapshot do começo ao fim. Quando a carga diária atualiza o `dataAsOf`, qualquer cursor gerado antes expira imediatamente (`409 CursorExpired`). |
| `data` | array<ReportsLeadTransfersRow> |  |  |  |


_Exemplo — exemplo:_
```json
{
  "data": [
    {
      "idLeadOrigem": "6a6a28bf8aa21186082eae05",
      "operacao": "VENDA",
      "dtEvento": "2026-10-14T13:22:23Z",
      "statusLead": "Transferido",
      "idCliente": 100468164,
      "txMidia": "ZAP",
      "corretor": "Carina Martins",
      "idImovel": 83886807,
      "txReferencia": "CA0001",
      "idRotationHistory": null
    }
  ],
  "pagination": {
    "cursor": null,
    "hasMore": false,
    "total": 42
  },
  "dataAsOf": "2026-10-21"
}
```


---

## Developments Catalog

### `GET /v2/developments/catalog/sales-systems`
**Listar sistemas de venda** — operationId `listCatalogSalesSystems`

_Autenticação: kenloApiKey + kenloUserInfo_

Retorna o catálogo de sistemas de venda disponíveis.
Use o campo `id` como `config.idSaleSystem` ao criar ou atualizar empreendimentos.

**Respostas**

- **200** — Lista de sistemas de venda.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<SalesSystemCatalogItem>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].id` | string | sim | example="1" | ID do sistema de venda |
| `[].name` | string | sim | example="Sistema A" | Nome do sistema de venda |



---

### `GET /v2/developments/catalog/unit-types`
**Listar tipos de unidade** — operationId `listCatalogUnitTypes`

_Autenticação: kenloApiKey + kenloUserInfo_

Retorna o catálogo de tipos de unidade disponíveis.
Use o campo `id` como `idUnitType` ao criar unidades de empreendimento.

**Respostas**

- **200** — Lista de tipos de unidade.
- **401** (`Unauthorized`) — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **429** (`RateLimited`) — 429 — Limite de requisições excedido.
  - header `Retry-After`: Segundos para tentar novamente.
- **502** (`UpstreamError`) — 502 — Falha em serviço interno (CRM, leads, listings, media).

**Corpo da resposta 200** (`application/json`) — schema `array<UnitTypeCatalogItem>`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].id` | integer | sim | example=1 | ID do tipo de unidade |
| `[].unityType` | string | sim | example="Apartamento" | Nome do tipo de unidade |
| `[].itsVertical` | boolean | sim | example=true | Indica se o tipo é vertical (edifício) |



---

## Schemas (components.schemas)

### `ReportsCursorPagination`

Envelope de paginação por cursor dos endpoints /v2/reports.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `cursor` | string\|null | sim |  | Cursor para a próxima página. `null` quando `hasMore=false`. Opaco (base64url) — não interprete nem construa manualmente. |
| `hasMore` | boolean | sim |  | Há mais páginas após esta. |
| `total` | integer | sim | example=12500 | Total de registros no dataset para a janela consultada. |

### `ReportsPageEnvelope`

Envelope de resposta dos endpoints /v2/reports. O campo `data` é
tipado por dataset — ver cada operação.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<any> | sim |  | Registros da página. |
| `pagination` | ReportsCursorPagination | sim |  | Envelope de paginação por cursor dos endpoints /v2/reports. |
| `dataAsOf` | string | sim | example="2026-10-16" | Data do snapshot D-1 no formato `YYYY-MM-DD`. Todos os registros desta resposta são do snapshot recarregado neste dia. **Promessa do cursor estável**: enquanto `dataAsOf` não mudar entre páginas, o cursor permanece válido e a paginação é consistente — você percorre o mesmo snapshot do começo ao fim. Quando a carga diária atualiza o `dataAsOf`, qualquer cursor gerado antes expira imediatamente (`409 CursorExpired`). |

### `ReportsPropertiesRow`

Linha do dataset de imóveis (`kenlo-analytics.imob.imoveis`).
Campos BigQuery em snake_case convertidos para camelCase.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `idImovel` | integer |  |  | ID do imóvel no CRM. |
| `idListagem` | string\|null |  |  | ID do anúncio no canal (OPEN_PROPERTY_...). |
| `idImobiliariaFilial` | integer\|null |  |  | ID da filial. |
| `nomeFilial` | string\|null |  |  | Nome da filial. |
| `txImovelStatus` | string\|null |  |  | Status textual do imóvel. |
| `idImovelStatus` | integer\|null |  |  | ID do status do imóvel. |
| `dtCadastro` | string\|null (date) |  |  | Data de cadastro. |
| `dtAtualizacao` | string\|null (date-time) |  |  | Data/hora da última atualização. |
| `dtAtivacao` | string\|null (date) |  |  | Data de ativação para anúncio. |
| `inDorm` | integer\|null |  |  | Número de dormitórios. |
| `inSuites` | integer\|null |  |  | Número de suítes. |
| `inBanheiros` | integer\|null |  |  | Número de banheiros. |
| `inGaragens` | integer\|null |  |  | Número de vagas de garagem. |
| `inGaragensTotais` | integer\|null |  |  | Total de vagas (cobertas + descobertas). |
| `flPiscina` | boolean\|null |  |  | Possui piscina. |
| `flChurrasqueira` | boolean\|null |  |  | Possui churrasqueira. |
| `flSacada` | boolean\|null |  |  | Possui sacada. |
| `flExclusividade` | boolean\|null |  |  | Imóvel em exclusividade. |
| `flAnunciar` | boolean\|null |  |  | Flag de publicação nos canais. |
| `flDestaque` | boolean\|null |  |  | Imóvel em destaque. |
| `flSuperDestaque` | boolean\|null |  |  | Imóvel em super destaque. |
| `flAceitaFinanciamento` | boolean\|null |  |  | Aceita financiamento. |
| `flPermuta` | boolean\|null |  |  | Aceita permuta. |
| `flSite` | boolean\|null |  |  | Publicado no site. |
| `flLocacao` | boolean\|null |  |  | Disponível para locação. |
| `flVenda` | boolean\|null |  |  | Disponível para venda. |
| `dlAreaTotal` | number\|null |  |  | Área total em m². |
| `dlAreaUtilConstruida` | number\|null |  |  | Área útil construída em m². |
| `dlAreaFinal` | number\|null |  |  | Área final em m². |
| `m2Construida` | number\|null |  |  | Área construída em m². |
| `dlPrecoVenda` | number\|null |  |  | Preço de venda. |
| `dlPrecoLocacao` | number\|null |  |  | Preço de locação. |
| `txTipo` | string\|null |  |  | Tipo do imóvel (texto). |
| `tpImovelAgrupamento` | string\|null |  |  | Agrupamento do tipo de imóvel. |
| `idFinalidade` | integer\|null |  |  | ID da finalidade (venda/locação). |
| `finalidade` | string\|null |  |  | Finalidade (texto). |
| `txImovelOcupacao` | string\|null |  |  | Ocupação do imóvel. |
| `txEstado` | string\|null |  |  | UF. |
| `txCidade` | string\|null |  |  | Cidade. |
| `txBairro` | string\|null |  |  | Bairro. |
| `cep` | string\|null |  |  | CEP. |
| `logradouro` | string\|null |  |  | Logradouro. |
| `inNumero` | string\|null |  |  | Número. |
| `txComplemento` | string\|null |  |  | Complemento. |
| `txReferencia` | string\|null |  |  | Referência do imóvel (ex: AP-100). |
| `idEmpreendimento` | integer\|null |  |  | ID do empreendimento. |
| `empreendimento` | string\|null |  |  | Nome do empreendimento. |
| `idCondominio` | integer\|null |  |  | ID do condomínio. |
| `condominioFechado` | boolean\|null |  |  | Condomínio fechado. |
| `mercado` | string\|null |  |  | Mercado do imóvel. |
| `captadores` | string\|null |  |  | Captadores (texto concatenado). |
| `equipesCaptadores` | string\|null |  |  | Equipes dos captadores. |
| `nomeFilialCaptadores` | string\|null |  |  | Filial dos captadores. |

### `ReportsCustomersRow`

Linha do dataset de clientes (`kenlo-analytics.imob.clientes`).
`emails` e `telefones` são arrays achatados de campos STRUCT do BigQuery.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `idCliente` | integer\|null |  |  | ID do cliente no CRM. |
| `dtCadastro` | string\|null (date) |  |  | Data de cadastro. |
| `dtAtualizado` | string\|null (date-time) |  |  | Data/hora da última atualização. |
| `dtUltimoAtendimento` | string\|null (date-time) |  |  | Data/hora do último atendimento. |
| `txNome` | string\|null |  |  | Nome do cliente. |
| `flAtivo` | boolean\|null |  |  | Cliente ativo. |
| `txReferencia` | string\|null |  |  | Código de referência do cliente. |
| `nmUsuarioCadastro` | string\|null |  |  | Usuário que cadastrou. |
| `nmEquipeCadastro` | string\|null |  |  | Equipe que cadastrou. |
| `nmFilialCadastro` | string\|null |  |  | Filial de cadastro. |
| `estadoFilialCadastro` | string\|null |  |  | Estado da filial de cadastro. |
| `cidadeFilialCadastro` | string\|null |  |  | Cidade da filial de cadastro. |
| `txMidia` | string\|null |  |  | Mídia de origem do cliente. |
| `emails` | array<string> |  |  | E-mails do cliente. Array achatado do campo STRUCT `emails` do BigQuery. Pode ser vazio se nenhum e-mail estiver cadastrado. |
| `telefones` | array<number> |  |  | Telefones do cliente (numérico). Array achatado do campo STRUCT `telefones` do BigQuery. Pode ser vazio se nenhum telefone estiver cadastrado. |

### `ReportsVisitsRow`

Linha do dataset de visitas (`kenlo-analytics.imob.visitas`).

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `idImovel` | integer\|null |  |  | ID do imóvel visitado. |
| `idCliente` | integer\|null |  |  | ID do cliente. |
| `tipoImovel` | string\|null |  |  | Tipo do imóvel. |
| `operacao` | string\|null |  |  | Operação (Venda/Locação). |
| `grupoMidia` | string\|null |  |  | Grupo de mídia. |
| `tipoMidia` | string\|null |  |  | Tipo de mídia. |
| `txMidia` | string\|null |  |  | Nome da mídia. |
| `status` | string\|null |  |  | Status da visita. |
| `corretor` | string\|null |  |  | Corretor responsável. |
| `equipe` | string\|null |  |  | Equipe responsável. |
| `nomeFilial` | string\|null |  |  | Filial responsável. |
| `dhCadastroVisita` | string\|null (date-time) |  |  | Data/hora de cadastro da visita. |
| `dtEvento` | string\|null (date) |  |  | Data do evento. |
| `dtHrEvento` | string\|null (date-time) |  |  | Data/hora do evento. |
| `flVisitado` | boolean\|null |  |  | Visita realizada. |
| `interesse` | string\|null |  |  | Interesse do cliente. |
| `parecerCorretor` | string\|null |  |  | Parecer do corretor. |
| `notaConservacao` | number\|null |  |  | Nota de conservação (0-10). |
| `notaLocalizacao` | number\|null |  |  | Nota de localização (0-10). |
| `notaValor` | number\|null |  |  | Nota de valor (0-10). |
| `idRoteiro` | integer\|null |  |  | ID do roteiro de visitas. |
| `txEstado` | string\|null |  |  | UF do imóvel. |
| `txCidade` | string\|null |  |  | Cidade do imóvel. |
| `txBairro` | string\|null |  |  | Bairro do imóvel. |
| `finalidade` | string\|null |  |  | Finalidade. |
| `mercado` | string\|null |  |  | Mercado. |

### `ReportsProposalsRow`

Linha do dataset de propostas (`kenlo-analytics.imob.propostas`).

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `idImovelProposta` | integer\|null |  |  | ID da proposta. |
| `refProposta` | string\|null |  |  | Referência da proposta. |
| `idImovel` | integer\|null |  |  | ID do imóvel. |
| `idCliente` | integer\|null |  |  | ID do cliente. |
| `operacao` | string\|null |  |  | Operação (Venda/Locação). |
| `tipoImovel` | string\|null |  |  | Tipo do imóvel. |
| `grupoMidia` | string\|null |  |  | Grupo de mídia. |
| `tipoMidia` | string\|null |  |  | Tipo de mídia. |
| `txMidia` | string\|null |  |  | Nome da mídia. |
| `valor` | number\|null |  |  | Valor da proposta. |
| `status` | string\|null |  |  | Status da proposta. |
| `txPropostaStatus` | string\|null |  |  | Status textual da proposta. |
| `txCondicoes` | string\|null |  |  | Condições de pagamento. |
| `dtEvento` | string\|null (date) |  |  | Data do evento. |
| `dtHrEvento` | string\|null (date-time) |  |  | Data/hora do evento. |
| `dtAtualizacao` | string\|null (date-time) |  |  | Data/hora da última atualização. |
| `dtExpiracao` | string\|null (date-time) |  |  | Data/hora de expiração da proposta. |
| `corretor` | string\|null |  |  | Corretor responsável. |
| `equipe` | string\|null |  |  | Equipe responsável. |
| `nomeFilial` | string\|null |  |  | Filial responsável. |
| `txEstado` | string\|null |  |  | UF do imóvel. |
| `txCidade` | string\|null |  |  | Cidade do imóvel. |
| `txBairro` | string\|null |  |  | Bairro do imóvel. |
| `finalidade` | string\|null |  |  | Finalidade. |
| `mercado` | string\|null |  |  | Mercado. |
| `corretorCaptador` | string\|null |  |  | Corretor captador. |

### `ReportsClosingsRow`

Linha do dataset de fechamentos (`kenlo-analytics.imob.fechamentos`).

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `cdRefNegociacao` | string\|null |  |  | Código de referência da negociação. |
| `operacao` | string\|null |  |  | Operação (Venda/Locação). |
| `tipo` | string\|null |  |  | Tipo de fechamento. |
| `dtEvento` | string\|null (date) |  |  | Data do fechamento. |
| `vg` | number\|null |  |  | Valor global (VG). |
| `comissao` | number\|null |  |  | Valor da comissão. |
| `percentComissao` | number\|null |  |  | Percentual de comissão. |
| `flFinanciado` | boolean\|null |  |  | Imóvel financiado. |
| `vlFinanciado` | number\|null |  |  | Valor financiado. |
| `parceria` | string\|null |  |  | Parceria (se houver). |
| `corretorFechamento` | string\|null |  |  | Corretor do fechamento. |
| `equipe` | string\|null |  |  | Equipe. |
| `nomeFilialCorretor` | string\|null |  |  | Filial do corretor. |
| `idImovel` | integer\|null |  |  | ID do imóvel. |
| `txTipo` | string\|null |  |  | Tipo do imóvel. |
| `txReferencia` | string\|null |  |  | Código de referência do imóvel. |
| `txEstado` | string\|null |  |  | UF. |
| `txCidade` | string\|null |  |  | Cidade. |
| `txBairro` | string\|null |  |  | Bairro. |
| `cep` | string\|null |  |  | CEP. |
| `finalidade` | string\|null |  |  | Finalidade. |
| `mercado` | string\|null |  |  | Mercado. |
| `txMidia` | string\|null |  |  | Mídia de origem. |
| `grupoMidia` | string\|null |  |  | Grupo de mídia. |
| `tipoMidia` | string\|null |  |  | Tipo de mídia. |
| `valorAnunciado` | number\|null |  |  | Valor anunciado do imóvel. |

### `ReportsLeadTransfersRow`

Linha do dataset de transferências de leads (`kenlo-analytics.imob.transferencias_leads`).

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `idLeadOrigem` | string\|null |  |  | ID do lead. |
| `operacao` | string\|null |  |  | Operação (VENDA, LOCACAO, VENDA/LOCACAO, INDEFINIDA). |
| `dtEvento` | string\|null (date-time) |  |  | Data/hora em que o lead foi recebido. |
| `statusLead` | string\|null |  |  | Status da transferência (Transferido, Pendente, Recusado). |
| `idImobiliariaFilial` | integer\|null |  |  | ID da filial. |
| `idCliente` | integer\|null |  |  | ID do cliente (cruza com /v2/reports/customers). |
| `txMidia` | string\|null |  |  | Mídia de origem. |
| `grupoMidia` | string\|null |  |  | Grupo de mídia. |
| `tipoMidia` | string\|null |  |  | Tipo de mídia. |
| `corretor` | string\|null |  |  | Corretor que recebeu o lead. |
| `equipeCorretor` | string\|null |  |  | Equipe do corretor. |
| `idImovel` | integer\|null |  |  | ID do imóvel de interesse. |
| `txReferencia` | string\|null |  |  | Referência do imóvel de interesse. |
| `finalidade` | string\|null |  |  | Finalidade. |
| `txTipo` | string\|null |  |  | Tipo do imóvel. |
| `txImovelOcupacao` | string\|null |  |  | Ocupação do imóvel. |
| `vg` | number\|null |  |  | Valor do imóvel na operação do lead. |
| `valorVenda` | number\|null |  |  | Valor de venda. |
| `valorLocacao` | number\|null |  |  | Valor de locação. |
| `flAceitaFinanciamento` | boolean\|null |  |  | Imóvel aceita financiamento. |
| `txEstado` | string\|null |  |  | UF do imóvel. |
| `txCidade` | string\|null |  |  | Cidade do imóvel. |
| `mercado` | string\|null |  |  | Mercado (Primário/Secundário). |
| `idRotationHistory` | string\|null |  |  | ID do registro da roleta; nulo quando o lead não passou pela roleta. |
| `ruleConfigId` | string\|null |  |  | ID da configuração de regra da roleta. |
| `chosenRuleTitle` | string\|null |  |  | Nome da regra de roleta aplicada. |
| `userName` | string\|null |  |  | Usuário da imobiliária registrado na roleta. |
| `dtHistorico` | string\|null (date-time) |  |  | Data/hora do registro na roleta. |

### `PropertyChangeFeedPage`

Envelope da v2 (`{ data, pagination, watermarkAt }`), montado por
`changeFeedResponseToEnvelope` (src/application/helpers/v2/property-changes-mappers.ts).
A paginação é por cursor: `pagination.nextCursor` em vez de `page`/`pageSize`.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<PropertyChangeItem> | sim |  |  |
| `pagination` | object | sim |  |  |
| `pagination.nextCursor` | string\|null | sim |  | Cursor para a próxima página; `null` quando `hasMore=false`. |
| `pagination.hasMore` | boolean | sim |  | Há mais páginas após esta. |
| `watermarkAt` | string (date-time) | sim |  | Fronteira de frescor (UTC). |

### `PropertyChangeItem`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `op` | string (enum: `upsert`, `delete`) | sim |  | Tipo da mudança. |
| `propertyId` | string | sim |  | Id do imóvel (property_cid). |
| `agencyId` | string | sim |  | Id da imobiliária. |
| `changedAt` | string (date-time) | sim |  | Momento da mudança (UTC). |
| `resource` | object\|null |  |  | Projeção pública do imóvel no upsert; `null` no delete (tombstone). |

### `SalesSystemCatalogItem`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string | sim | example="1" | ID do sistema de venda |
| `name` | string | sim | example="Sistema A" | Nome do sistema de venda |

### `UnitTypeCatalogItem`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | integer | sim | example=1 | ID do tipo de unidade |
| `unityType` | string | sim | example="Apartamento" | Nome do tipo de unidade |
| `itsVertical` | boolean | sim | example=true | Indica se o tipo é vertical (edifício) |

### `WebhookPropertyPayload`

Payload enviado nos eventos `property.created` e `property.updated`.
Os campos de `owner`, `media.imageCondo` e `details.location.fullLocation`
só estão presentes quando os consentimentos correspondentes estão habilitados.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | string |  |  | ID da imobiliária no Kenlo. |
| `propertyId` | string |  |  | ID interno do imóvel (opaco). |
| `propertyCode` | string |  |  | Código de negócio do imóvel (ex: AP-100). |
| `eventType` | string (enum: `property.created`, `property.updated`) |  |  |  |
| `changedFields` | array<string> |  |  | Campos alterados — presente somente em `property.updated`. |
| `title` | string |  |  |  |
| `purpose` | string (enum: `SALE`, `RENT`, `FOR_SALE`, `FOR_RENT`) |  |  |  |
| `details` | object |  |  |  |
| `details.propertyType` | string |  | example="APARTMENT" |  |
| `details.description` | string |  |  |  |
| `details.bedrooms` | integer |  |  |  |
| `details.bathrooms` | integer |  |  |  |
| `details.suites` | integer |  |  |  |
| `details.furnished` | boolean |  |  |  |
| `details.balcony` | boolean |  |  |  |
| `details.area` | object |  |  |  |
| `details.area.unit` | string |  | example="m2" |  |
| `details.area.valueTotal` | number |  |  |  |
| `details.area.valueUsable` | number |  |  |  |
| `details.garage` | object |  |  |  |
| `details.garage.type` | string |  | example="COVERED" |  |
| `details.garage.value` | integer |  |  |  |
| `details.pricing` | object |  |  |  |
| `details.pricing.salePrice` | object |  |  |  |
| `details.pricing.rentPrice` | object |  |  |  |
| `details.pricing.condoPrice` | object |  |  |  |
| `details.pricing.iptuNotPaid` | boolean |  |  |  |
| `details.pricing.iptuList` | array<object> |  |  |  |
| `details.location` | object |  |  |  |
| `details.location.city` | string |  |  |  |
| `details.location.neighborhood` | string |  |  |  |
| `details.location.zone` | string |  |  |  |
| `details.location.state` | object |  |  |  |
| `details.location.country` | object |  |  |  |
| `details.location.fullLocation` | object |  |  | Presente somente com `address_consent`. |
| `details.features` | array<string> |  |  |  |
| `details.createAt` | string (date-time) |  |  |  |
| `details.updateAt` | string (date-time) |  |  |  |
| `media` | object |  |  |  |
| `media.image` | array<object> |  |  |  |
| `media.image[].url` | string (uri) |  |  |  |
| `media.image[].urlWithWatermark` | string (uri) |  |  |  |
| `media.image[].caption` | string |  |  |  |
| `media.image[].isPrimary` | boolean |  |  |  |
| `media.video` | array<object> |  |  |  |
| `media.video[].name` | string |  |  |  |
| `media.video[].url` | string (uri) |  |  |  |
| `media.imageCondo` | array<object> |  |  | Presente somente com `condo_photos_consent`. |
| `media.imageCondo[].url` | string (uri) |  |  |  |
| `media.imageCondo[].caption` | string |  |  |  |
| `brokersCaptured` | object |  |  |  |
| `brokersCaptured.name` | string |  |  |  |
| `brokersCaptured.email` | string (email) |  |  |  |
| `brokersCaptured.phone` | string |  |  |  |
| `owner` | array<object> |  |  | Presente somente com `owner_data_consent`. Vazio caso contrário. |
| `owner[].identification` | string |  |  | CPF ou CNPJ. |
| `owner[].name` | string |  |  |  |
| `owner[].email` | string (email) |  |  |  |
| `owner[].phone` | string |  |  |  |

### `WebhookLeadPayload`

Payload enviado nos eventos de lead (`lead.created`, `lead.move`,
`lead.transfer`, `lead.archive`, `lead.unarchive`).
Exige consentimento `lead_get_status_consent`.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |

### `WebhookLeadVisitPayload`

Payload dos eventos de visita (`lead.visit.schedule`, `.reschedule`, `.confirm`,
`.end`, `.cancel`). É o `WebhookLeadPayload` do atendimento **mais** os campos que
dizem de qual visita se trata.

Sem eles o evento não é acionável: não há como descobrir a visita depois, porque
a consulta de atendimento não devolve nem a data nem o imóvel.

Campos que não se aplicam são **omitidos do JSON**, não enviados como `null` —
atendimento de empreendimento, por exemplo, traz `enterpriseId` e nenhum
`propertyId`.

Exige consentimento `lead_get_status_consent`. Sem `lead_contact_consent`, os
campos de contato (`clientEmail`, `clientPhones`, `observation`) são removidos,
como nos demais eventos de lead; os campos de visita não são afetados.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `agencyId` | integer |  |  | ID da imobiliária. |
| `clientId` | integer |  |  | ID do cliente (lead). |
| `clientAttendId` | integer |  |  | ID do atendimento. |
| `clientName` | string |  |  |  |
| `clientEmail` | string\|null (email) |  |  |  |
| `clientActive` | boolean |  |  |  |
| `operationId` | integer |  |  | ID da operação (venda/locação). |
| `stepId` | integer |  |  | Etapa atual no funil. |
| `hasBot` | boolean |  |  |  |
| `hasQualification` | boolean |  |  |  |
| `leadScoring` | number\|null |  |  |  |
| `originMedia` | string |  |  | Origem do lead (ex: portal-kenlo). |
| `active` | boolean |  |  |  |
| `archivingReason` | string\|null |  |  |  |
| `clientPhones` | array<object> |  |  |  |
| `clientPhones[].phone` | string |  |  |  |
| `clientPhones[].phoneType` | integer |  |  |  |
| `clientPhones[].pendingMessages` | integer |  |  |  |
| `finished` | boolean |  |  |  |
| `brokers` | array<object> |  |  | Corretores atribuídos ao atendimento. |
| `observation` | string\|null |  |  |  |
| `isArchiving` | boolean |  |  |  |
| `isBrokerTransfer` | boolean |  |  |  |
| `isPremium` | boolean |  |  |  |
| `noBotReason` | string\|null |  |  |  |
| `qualificationOriginId` | integer\|null |  |  |  |
| `externalChatUrl` | string\|null (uri) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |
| `propertyId` | integer |  |  | Imóvel da visita. Omitido em atendimento de empreendimento. |
| `enterpriseId` | integer |  |  | Empreendimento da visita, quando não há imóvel específico. |
| `attendPropertyId` | integer |  |  | ID interno da relação atendimento–imóvel. Útil para correlacionar eventos da mesma visita. |
| `scheduledDate` | string (date-time) |  |  | Data/hora combinada da visita, no fuso America/Sao_Paulo. Omitido quando não há agendamento registrado. |
| `action` | integer |  |  | Código da ação no CRM: 22 agendada, 23 realizada, 24 remarcada, 25 cancelada, 26 a confirmar. |
| `updatedStep` | integer |  |  | Etapa do funil após a ação. |

### `Pagination`

Envelope de paginação único da v2.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `page` | integer | sim | example=1 |  |
| `pageSize` | integer | sim | example=20 |  |
| `total` | integer |  | example=135 |  |
| `totalPages` | integer |  | example=7 |  |
| `nextCursor` | string\|null |  |  | Cursor da próxima página, quando o endpoint pagina por cursor (ex.: `GET /v2/listings`). `null` na última página. Ausente nos endpoints que não usam cursor. |

### `ErrorResponse`

Envelope de erro único da v2.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `code` | string | sim | example="VALIDATION_ERROR" |  |
| `message` | string | sim | example="pageSize must be <= 100" |  |
| `details` | array<object> |  |  | Erros por campo, quando o serviço de origem informa a lista. |
| `correlationId` | string (uuid) |  |  | Eco do `x-tracking-id`. Na v2 o campo se chama **sempre `correlationId`**; `correlationAudit` é nome da v1 e não é emitido aqui. Informe-o ao suporte. |

### `HealthResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `status` | string | sim | example="ok" |  |
| `version` | string | sim | example="v2" |  |

### `Address`

Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em
Listings e Properties. Para **escrever** um endereço use `AddressWrite`.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `unparsedAddress` | string | sim | example="Av. Paulista, 1000, Bela Vista, São Paulo - SP, 01310-100" |  |
| `streetName` | string |  | example="Av. Paulista" |  |
| `streetNumber` | string |  | example="1000" |  |
| `unitNumber` | string |  | example="142" |  |
| `neighborhood` | string |  | example="Bela Vista" |  |
| `city` | string |  | example="São Paulo" |  |
| `stateOrProvince` | string |  | example="SP" |  |
| `postalCode` | string |  | example="01310-100" |  |
| `country` | string |  | example="BR" |  |
| `latitude` | string |  | example="-23.561" |  |
| `longitude` | string |  | example="-46.656" |  |

### `TypePurposeComboList`

Combinações de tipo com finalidade que o CRM aceita. **O formato é diferente dos
outros catálogos**: são dois identificadores, sem rótulo. Para os nomes, cruze com
[types](/#operation/getPropertyCatalogTypes) e
[purposes](/#operation/getPropertyCatalogPurposes).

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].typeId` | integer | sim | example=2 |  |
| `[].purposeId` | integer | sim | example=1 |  |

### `CatalogItemList`

Lista de opções de um catálogo. `value` é o identificador que vai no corpo do
imóvel; `label` é o nome legível.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `[].value` | integer | sim | example=2 |  |
| `[].label` | string | sim | example="Apartamento" |  |

### `AddressWrite`

Endereço aceito na **escrita** de imóvel. Duas formas, escolha uma:

**a) Por texto** (a API resolve os identificadores para você):
`street`, `number`, `neighborhood`, `city`, `state`, `postalCode`, `country`.

**b) Por identificador** (se você já os tem, é o caminho mais rápido e não
cria cadastro novo): `streetId`, `number`, `commercialNeighborhoodId`.

Enviar `unparsedAddress` aqui é recusado com `400` — ele é campo de leitura.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `street` | string |  | example="Rua Exemplo" | Nome do logradouro. Obrigatório na forma (a). |
| `number` | string | sim | maxLength=20; example="114" | Número. **Sempre obrigatório**, nas duas formas. |
| `complement` | string |  | maxLength=100; example="Apto 42" |  |
| `neighborhood` | string |  | example="Centro" | Obrigatório na forma (a). |
| `city` | string |  | example="Americana" | Obrigatório na forma (a). |
| `state` | string |  | example="SP" | Obrigatório na forma (a). |
| `postalCode` | string |  | example="13473570" | Obrigatório na forma (a). |
| `country` | string |  | example="Brasil" | **Use o nome do país, não a sigla.** `"Brasil"` funciona; `"BR"` é recusado. Os países aceitos são um conjunto fechado — não é possível cadastrar país novo pela API. Obrigatório na forma (a). |
| `streetId` | integer |  | example=10 | Identificador do logradouro. Obrigatório na forma (b). |
| `commercialNeighborhoodId` | integer |  | example=7 | Identificador do bairro comercial. Obrigatório na forma (b). |
| `latitude` | number |  | example=-22.7392 |  |
| `longitude` | number |  | example=-47.3312 |  |
| `referencePoint` | string |  | maxLength=200 |  |

### `PropertyRequest`

Corpo aceito em `POST /v2/properties` e `PUT /v2/properties/{id}`.

Os cinco campos obrigatórios abaixo são exigidos pelo CRM. Todos os
identificadores saem dos catálogos em `/v2/properties/catalog/*`, e **os catálogos
são resolvidos por imobiliária** — consulte por agência, não guarde uma lista só.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `typeId` | integer | sim | example=2 | Tipo do imóvel. Consulte `GET /v2/properties/catalog/types`. |
| `purposeId` | integer | sim | example=1 | Finalidade, que é o **uso** do imóvel (Residencial, Comercial, Industrial, Rural, Temporada, Corporativa). Consulte `GET /v2/properties/catalog/purposes`, ou `.../catalog/usages` para a mesma lista recortada ao que a imobiliária usa. Venda e locação não entram aqui: vêm de `price.saleValue` e `price.rentalValue`. **Nem toda combinação tipo × finalidade é aceita** — os pares válidos estão em `GET /v2/properties/catalog/type-purposes`. |
| `ownerId` | integer | sim | example=12345 | Identificador **numérico** do proprietário no CRM. Crie o cliente em `POST /v2/customers` e use o `id` devolvido. Não existe criar proprietário junto com o imóvel. |
| `address` | AddressWrite | sim |  | Endereço aceito na **escrita** de imóvel. Duas formas, escolha uma: **a) Por texto** (a API resolve os identificadores para você): `street`, `number`, `neighborhood`, `city`, `state`, `postalCode`, `country`. **b) Por identificador** (se você já os tem, é o caminho mais rápido e não cria cadastro novo): `streetId`, `number`, `commercialNeighborhoodId`. Enviar `unparsedAddress` aqui é recusado com `400` — ele é campo de leitura. |
| `price` | object | sim |  | **Obrigatório**, mesmo que vazio (`{}`). Os campos internos são todos opcionais. |
| `price.saleValue` | number |  | example=850000 |  |
| `price.rentalValue` | number |  | example=3200 |  |
| `price.condoFee` | number |  | example=900 |  |
| `price.iptuValue` | number |  | example=120 |  |
| `price.iptuPaymentConditionId` | integer |  |  | Consulte `GET /v2/properties/catalog/iptu-payment-conditions`. |
| `alternativeReference` | string |  | maxLength=15; example="AP-100" | Referência auxiliar do imóvel no CRM, texto livre de até 15 caracteres. É o campo para guardar o código do imóvel no seu sistema. Não existe `propertyCode` na escrita: a criação descarta essa chave e o `PUT` a recusa com `400`. |
| `title` | string |  | maxLength=200; example="Apartamento 2 quartos em Moema" |  |
| `description` | string |  | maxLength=5000 | Obrigatória quando o imóvel for publicado no site. |
| `statusId` | integer |  | example=1 | Situação do imóvel. Consulte `GET /v2/properties/catalog/statuses`. Na criação só valem 1 (Ativo), 5 (Ficha) e 9 (Provisório); na troca, só as transições da tabela daquele catálogo. |
| `area` | object |  |  |  |
| `area.totalArea` | number |  | example=90 |  |
| `area.usableArea` | number |  | example=75.5 |  |
| `area.commonArea` | number |  |  |  |
| `detail` | object |  |  | Contagem de cômodos e vagas. Abaixo estão os mais usados; no `POST` e no `PUT` o bloco aceita também os outros cômodos do CRM (por exemplo `powderRooms`, `livingRooms`, `kitchens`, `serviceAreas`, `balconies` e `closets`). No `PATCH` só os sete campos abaixo são aceitos. |
| `detail.bedrooms` | integer |  | example=2 |  |
| `detail.suites` | integer |  | example=1 |  |
| `detail.bathrooms` | integer |  | example=2 |  |
| `detail.garages` | integer |  | example=1 |  |
| `detail.uncoveredGarages` | integer |  |  | Vagas descobertas. |
| `detail.parkingTypeId` | integer |  |  |  |
| `detail.parkingCharacteristicId` | integer |  |  |  |
| `subtypeId` | integer |  |  | Subtipo do imóvel no CRM. Esta API não tem catálogo de subtipos; envie só se já tiver o valor. |
| `categoryId` | integer |  |  | Categoria do imóvel no CRM. Esta API não tem catálogo de categorias; envie só se já tiver o valor. |
| `propertyStandardId` | integer |  |  | Consulte `GET /v2/properties/catalog/property-standards`. |
| `locationStandardId` | integer |  |  | Consulte `GET /v2/properties/catalog/location-standards`. |
| `faceId` | integer |  |  | Consulte `GET /v2/properties/catalog/faces`. |
| `positionId` | integer |  |  | Consulte `GET /v2/properties/catalog/positions`. |
| `commissions` | array<object> |  |  | Comissões de corretores da imobiliária. É aqui que se grava o **captador** (`commissionTypeId` 1); o usuário do `x-user-info` não vira captador. No `PUT` a lista vai inteira. Não aceito no `PATCH`. |
| `commissions[].userId` | integer | sim | example=559566 | `userId` do corretor em `GET /v2/agents`. |
| `commissions[].commissionTypeId` | integer | sim | example=1 | Consulte `GET /v2/properties/catalog/commission-types`. 1 = Captador. |
| `commissions[].sale` | boolean | sim |  | Vale para venda. |
| `commissions[].rental` | boolean | sim |  | Vale para locação. |
| `commissions[].percentage` | number |  | minimum=0; maximum=100 |  |
| `commissions[].mediaId` | integer |  |  |  |
| `commissions[].publicationDate` | string |  |  |  |
| `thirdPartyCommissions` | array<object> |  |  | Comissões de pessoas de fora da imobiliária (por exemplo um captador externo). No `PUT` a lista vai inteira. |
| `thirdPartyCommissions[].name` | string | sim | maxLength=64 |  |
| `thirdPartyCommissions[].phone` | string |  | maxLength=20 |  |
| `thirdPartyCommissions[].cpf` | string |  | maxLength=20 |  |
| `thirdPartyCommissions[].commissionTypeId` | integer | sim |  | Consulte `GET /v2/properties/catalog/commission-types`. |
| `thirdPartyCommissions[].sale` | boolean | sim |  |  |
| `thirdPartyCommissions[].rental` | boolean | sim |  |  |
| `thirdPartyCommissions[].percentage` | number |  | minimum=0; maximum=100 |  |
| `thirdPartyCommissions[].mediaId` | integer |  |  |  |
| `thirdPartyCommissions[].publicationDate` | string |  |  |  |
| `publication` | object |  |  | Onde o imóvel é publicado. Para aparecer no site, o imóvel precisa estar Ativo, com `advertise` e `publishOnSite` em `true` e `description` preenchida. |
| `publication.advertise` | boolean |  |  | Anunciar o imóvel. Com `false` a publicação no site é desligada. |
| `publication.publishOnSite` | boolean |  |  | Publicar no site da imobiliária. Exige `description`. |
| `publication.publishOnNetwork` | boolean |  |  |  |
| `publication.publishOnPartners` | boolean |  |  |  |
| `publication.publishOnImob` | boolean |  |  |  |
| `publication.publishPrintMedia` | boolean |  |  |  |
| `publication.useCustomSiteTitle` | boolean |  |  |  |
| `publication.automaticTitle` | boolean |  |  |  |
| `publication.videoLink` | string |  | maxLength=160 | Link do YouTube. |
| `publication.virtualTourLink` | string |  | maxLength=200 |  |
| `publication.printMediaDescription` | string |  | maxLength=3000 |  |
| `publication.siteValueDisplayId` | integer |  |  |  |

### `PropertyPatchRequest`

Atualização **parcial**: envie só o que muda. Aceita menos campos que
`PropertyRequest`: padrão do imóvel, padrão de localização, face, posição e os
cômodos fora dos sete de `detail` só mudam pelo `PUT`.

**É por aqui que se tira um imóvel de circulação:** `{ "statusId": 7 }` (Cancelado)
ou `{ "statusId": 2 }` (Suspenso). Não existe a situação "Inativo". As transições
permitidas estão em `GET /v2/properties/catalog/statuses`. Comissões e publicação
só mudam pelo `PUT`.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `statusId` | integer |  |  | Situação do imóvel. Consulte `GET /v2/properties/catalog/statuses`. **Não copie valores de outra documentação** — leia o catálogo. |
| `typeId` | integer |  |  |  |
| `subtypeId` | integer |  |  |  |
| `categoryId` | integer |  |  |  |
| `purposeId` | integer |  |  | Finalidade. Consulte `GET /v2/properties/catalog/purposes`. |
| `ownerId` | integer |  |  | Proprietário (id numérico do cliente no CRM). |
| `title` | string |  | maxLength=200 |  |
| `description` | string |  | maxLength=5000 |  |
| `alternativeReference` | string |  | maxLength=15 |  |
| `address` | AddressWrite |  |  | Endereço aceito na **escrita** de imóvel. Duas formas, escolha uma: **a) Por texto** (a API resolve os identificadores para você): `street`, `number`, `neighborhood`, `city`, `state`, `postalCode`, `country`. **b) Por identificador** (se você já os tem, é o caminho mais rápido e não cria cadastro novo): `streetId`, `number`, `commercialNeighborhoodId`. Enviar `unparsedAddress` aqui é recusado com `400` — ele é campo de leitura. |
| `price` | object |  |  |  |
| `price.saleValue` | number |  |  |  |
| `price.rentalValue` | number |  |  |  |
| `price.condoFee` | number |  |  |  |
| `price.iptuValue` | number |  |  |  |
| `price.iptuPaymentConditionId` | integer |  |  |  |
| `area` | object |  |  |  |
| `area.totalArea` | number |  |  |  |
| `area.usableArea` | number |  |  |  |
| `area.commonArea` | number |  |  |  |
| `detail` | object |  |  | Só estes sete campos. Os outros cômodos mudam pelo `PUT`. |
| `detail.bedrooms` | integer |  |  |  |
| `detail.suites` | integer |  |  |  |
| `detail.bathrooms` | integer |  |  |  |
| `detail.garages` | integer |  |  |  |
| `detail.uncoveredGarages` | integer |  |  |  |
| `detail.parkingTypeId` | integer |  |  |  |
| `detail.parkingCharacteristicId` | integer |  |  |  |

### `PropertyCreatedResponse`

O que `POST /v2/properties` devolve. **Não é o cadastro inteiro**: a criação
identifica o imóvel e informa o que foi ignorado.

**Não existe leitura de imóvel por id.** Medido em 09/09/2026:
`GET /v2/properties/{id}` responde `405` — o caminho existe só para `PUT`,
`PATCH` e `DELETE`. Para reler o que foi criado, use a busca
[GET /v2/properties](/#operation/listProperties) filtrando por `property_reference`
com o `reference` devolvido aqui, cerca de 30 segundos depois da criação, ou o anúncio
em [GET /v2/listings](/#operation/listListings).

Medido em staging em 05/09/2026. `id` é **número**, não texto.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | integer | sim | example=77104019 | Identificador do imóvel no CRM. |
| `reference` | string |  | example="AP58454" | Código de referência gerado pelo CRM (a "referência" que o corretor vê). |
| `statusId` | integer |  | example=1 | Situação com que o imóvel nasceu. Ver [statuses](/#operation/getPropertyCatalogStatuses). |
| `createdAt` | string (date-time) |  | example="2026-09-05T15:17:04.567Z" |  |
| `warnings` | array<string> |  | example=[] | Avisos do CRM que não impedem a criação. Hoje cobrem: imóvel que nasceu **Provisório** porque a regra da imobiliária obriga, publicação no site sem as fotos mínimas, a réplica para o site e a publicação nos portais. **Não lista chaves ignoradas**: uma chave que o CRM não conhece é descartada sem aviso. Leia sempre: um `201` com aviso pode significar que o imóvel não nasceu como você pediu. |

### `PropertyResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | integer | sim | example=77104021 | ID do imóvel no CRM. **Número**, não texto. Medido em 09/09/2026. O id do anúncio (`GET /v2/listings`) é outro e é texto com prefixo. |
| `propertyCode` | string |  | example="AP-100" |  |
| `title` | string |  | example="Apartamento 2 quartos em Moema" |  |
| `description` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |
| `typeId` | integer |  | example=2 |  |
| `purposeId` | integer |  | example=1 |  |
| `statusId` | integer |  | example=1 |  |
| `ownerId` | integer |  | example=12345 |  |
| `price` | object |  |  |  |
| `price.saleValue` | number |  | example=850000 |  |
| `price.rentalValue` | number |  |  |  |
| `price.condoFee` | number |  |  |  |
| `price.iptuValue` | number |  |  |  |
| `area` | object |  |  |  |
| `area.totalArea` | number |  |  |  |
| `area.usableArea` | number |  | example=75.5 |  |
| `area.commonArea` | number |  |  |  |
| `detail` | object |  |  |  |
| `detail.bedrooms` | integer |  | example=2 |  |
| `detail.suites` | integer |  | example=1 |  |
| `detail.bathrooms` | integer |  | example=2 |  |
| `detail.garages` | integer |  | example=1 |  |
| `createdAt` | string (date-time) |  |  |  |
| `updatedAt` | string (date-time) |  |  |  |

### `PropertyListResponse`

Resposta de `GET /v2/properties`. `data` tem **um único item**, `{ total, hits }`; os
imóveis da página estão em `data[0].hits`.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<object> | sim |  |  |
| `data[].total` | integer |  |  | Total de imóveis da busca. |
| `data[].hits` | array<PropertyListHit> |  |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |

### `PropertyListHit`

Um imóvel da busca, com os campos do índice de busca do CRM em camelCase. Abaixo estão
os que pedem cuidado na leitura; os outros seguem o nome do índice.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | any |  | example=77104018 | Identificador do imóvel no CRM. |
| `propertyReference` | string |  | example="AP58454" | Referência do imóvel no CRM. É o valor do filtro `property_reference`. |
| `statusId` | integer |  | example=1 |  |
| `updatedDate` | string |  |  | Data de atualização do registro no CRM (a mesma de `updatedAfter`/`updatedBefore`). |
| `area` | object |  |  | Áreas em m², montadas a partir do índice do CRM, onde o campo `area_useful` guarda a **área total** e `area_built` a área útil/construída. Leia estas, e não `areaUseful`/`areaBuilt`. |
| `area.totalArea` | number |  | example=90 | Área total. No índice do CRM: `area_useful`. |
| `area.usableArea` | number |  | example=75.5 | Área útil/construída. No índice do CRM: `area_built`. |
| `areaUseful` | number |  |  | Campo cru do índice do CRM. Apesar do nome, é a **área total**. Use `area.totalArea`. |
| `areaBuilt` | number |  |  | Campo cru do índice do CRM: área útil/construída. Use `area.usableArea`. |

### `Listing`

Anúncio como a `/v2/listings` o devolve. A forma vem do código
(`PropertyTransformerService` + endereço RESO), conferida em 27/10/2026.

**Consentimentos.** Só três coisas podem faltar num item: `details.pricing`
e `details.pretension` (somem juntos quando a imobiliária não autorizou
preço), e `details.pricing.rentPeriod` (quando o período é desconhecido).
Os outros consentimentos não removem chaves: esvaziam valores (`''` ou `[]`).

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string | sim | example="OPEN_PROPERTY_84499613" | ID do anúncio. **Texto com prefixo**, não número — medido em 09/09/2026: `OPEN_PROPERTY_84499613`. Diferente do id do imóvel no CRM, que é numérico. |
| `propertyCode` | string | sim | example="AP-100" |  |
| `registrationNumber` | string | sim |  | Matrícula do imóvel. `''` sem o consentimento de matrícula. |
| `title` | string | sim |  |  |
| `purpose` | string (enum: `FOR_SALE`, `FOR_RENT`) | sim |  | Pretensão colapsada, mantida por compatibilidade. Um imóvel de venda E locação vem como `FOR_RENT` — use `purposes`. |
| `purposes` | array<string> | sim |  | Todas as pretensões do anúncio (`FOR_SALE`, `FOR_RENT`). |
| `media` | object | sim |  |  |
| `media.image` | array<object> | sim |  |  |
| `media.image[].caption` | string |  |  |  |
| `media.image[].isPrimary` | boolean |  |  | Foto de capa. Sempre exatamente uma quando há fotos. |
| `media.image[].url` | string (uri) |  |  |  |
| `media.video` | array<object> | sim |  |  |
| `media.video[].name` | string |  |  |  |
| `media.video[].url` | string (uri) |  |  |  |
| `media.imageCondo` | array<object> | sim |  | Fotos do condomínio. `[]` sem o consentimento de fotos do condomínio. |
| `media.imageCondo[].caption` | string |  |  |  |
| `media.imageCondo[].url` | string (uri) |  |  |  |
| `details` | object | sim |  |  |
| `details.usageType` | string |  | example="Residential" |  |
| `details.propertyType` | string |  | example="Apartamento" |  |
| `details.description` | string |  |  |  |
| `details.bedrooms` | integer |  |  |  |
| `details.bathrooms` | integer |  |  |  |
| `details.floors` | integer |  |  |  |
| `details.buildings` | integer |  |  |  |
| `details.suites` | integer |  |  |  |
| `details.highlightLevel` | string |  | example="NORMAL" | Tier de destaque do anúncio (`NORMAL`, `PREMIUM`, `SUPER_PREMIUM`, `PREMIERE_1`, `TRIPLE`…). |
| `details.pretension` | object |  |  | Valor principal (venda, senão aluguel). Ausente sem o consentimento de preço. |
| `details.pretension.value` | number |  |  |  |
| `details.pretension.currency` | string |  | example="BRL" |  |
| `details.pricing` | object |  |  | Ausente sem o consentimento de preço. |
| `details.pricing.rentPrice` | object | sim |  |  |
| `details.pricing.rentPeriod` | string (enum: `DAILY`, `MONTHLY`, `YEARLY`, `MONTHLY_DAILY`, `YEARLY_DAILY`) |  | example="DAILY" | Periodicidade de `rentPrice`: diária, mensal, anual, ou mensal e diária / anual e diária (temporada). **Ausente quando o período não é conhecido** — não assuma mensal. Exiba "/dia" para `DAILY`. |
| `details.pricing.salePrice` | object | sim |  |  |
| `details.pricing.condoPrice` | object | sim |  |  |
| `details.pricing.iptuNotPaid` | boolean | sim |  |  |
| `details.pricing.iptuList` | array<object> | sim |  |  |
| `details.area` | object |  |  |  |
| `details.area.unit` | string |  | example="square metres" |  |
| `details.area.valueTotal` | number |  |  |  |
| `details.area.valueUsable` | number |  |  |  |
| `details.garage` | object |  |  | Vagas de garagem. `value` é o total (cobertas + descobertas). |
| `details.garage.type` | string |  | example="Parking Space" |  |
| `details.garage.value` | integer |  |  | Total de vagas (cobertas + descobertas). |
| `details.garage.covered` | integer |  |  | Vagas cobertas. Ausente em anúncio indexado antes da quebra. |
| `details.garage.uncovered` | integer |  |  | Vagas descobertas. Ausente em anúncio indexado antes da quebra. |
| `details.features` | array<string> |  |  |  |
| `details.location` | object |  |  | Endereço no formato legado. Sem o consentimento de endereço, os campos de `fullLocation` vêm `''` (cidade, estado, bairro e zona ficam). |
| `details.location.type` | string |  | example="Street" |  |
| `details.location.country` | object |  |  |  |
| `details.location.state` | object |  |  |  |
| `details.location.city` | string |  |  |  |
| `details.location.zone` | string |  |  |  |
| `details.location.neighborhood` | string |  |  |  |
| `details.location.fullLocation` | object |  |  |  |
| `details.createAt` | string\|null (date-time) |  |  |  |
| `details.updateAt` | string\|null (date-time) |  |  |  |
| `brokersCaptured` | object | sim |  | Corretor captador. Objeto, não lista. Campos `''` sem o consentimento de dados do corretor. |
| `brokersCaptured.name` | string |  |  |  |
| `brokersCaptured.email` | string |  |  |  |
| `brokersCaptured.phone` | string |  |  |  |
| `brokersCaptured.photo` | string |  |  |  |
| `owner` | array<object> | sim |  | Proprietários. `[]` sem o consentimento de dados do proprietário. |
| `owner[].identification` | string\|number |  |  |  |
| `owner[].name` | string |  |  |  |
| `owner[].email` | string |  |  |  |
| `owner[].phone` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |

### `ListingDetailResponse`

Resposta de `GET /v2/listings/{id}` e `GET /v2/listings/{agencyId}/{propertyCode}`.
O anúncio vem dentro de `properties` (sempre com um item), junto do bloco `provider`.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `provider` | object | sim |  |  |
| `provider.correlationAudit` | string |  |  | Id de rastreio da requisição. |
| `provider.agencyId` | integer |  |  |  |
| `provider.creci` | string |  |  |  |
| `provider.website` | string |  |  |  |
| `provider.agencyBranch` | string |  |  |  |
| `provider.requestDate` | string (date-time) |  |  |  |
| `provider.name` | string |  |  |  |
| `provider.email` | string |  |  |  |
| `provider.telephone` | string |  |  |  |
| `properties` | array<Listing> | sim | maxItems=1; minItems=1 |  |

### `ListingListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<Listing> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |

### `MediaUploadedResponse`

O que `POST /v2/properties/{id}/media` devolve. Forma **medida** em 09/09/2026,
subindo um JPEG real em staging.

Três coisas surpreendem e estão escritas aqui de propósito:

1. O identificador vem em **`idImovelFoto`** — nome herdado da v1, não `id`.
2. **Nada do que você enviou volta.** `caption`, `description`, `order`,
   `featured`, `visible` e `isVertical` são aceitos na escrita e **não** aparecem
   na resposta.
3. A URL é servida pelo Google (`lh3.googleusercontent.com`), com o tamanho no
   fim (`=s800`). Não é domínio da Kenlo.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `success` | boolean | sim | example=true | Confirmação da operação. Vem `true` no `201`. |
| `idImovelFoto` | integer | sim | example=943817406 | ID da foto. **Número.** É este valor que vai no `{mediaId}` do `PUT` e do `DELETE`. Na busca de imóveis o mesmo id aparece como `photoId`. |
| `url` | string (uri) | sim | example="https://lh3.googleusercontent.com/MuGf2M_jPZZblSi2osTGOATEpDvvcEMsdZi71VtGxGdqN4OIj2lKdhF2pZFeqJ_8jpefFCGmQB0-b2P3c-6F659uHqMceEnHkqG3S_hIMhw038U=s800" | URL servida da imagem. O sufixo (`=s800`) define o tamanho pedido. |

### `CustomerRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Maria Silva" |  |
| `personType` | integer |  | example=1 | 1=PF, 2=PJ |
| `cpf` | string |  | example="111.444.777-35" | CPF válido com 11 dígitos (formatação livre). |
| `cnpj` | string |  |  |  |
| `mediaId` | integer |  | example=1 | ID da mídia/origem do cliente. Obrigatório. |
| `email` | string (email) |  | example="maria@example.com" |  |
| `phone` | string |  | example="+5511999990000" |  |
| `role` | string (enum: `owner`, `client`, `lead`, `broker`) |  | example="client" |  |

### `CustomerResponse`

O que a **leitura** de cliente devolve hoje (lista, busca com `q` e detalhe por id).
É um cadastro resumido: os campos aceitos na escrita (`CustomerRequest` — `cpf`,
`cnpj`, `email`, `personType`, `mediaId`, `role`) ainda não são devolvidos na
leitura porque o CRM não os expõe nessas consultas (IMOB-1350). Nenhum campo fora
desta lista sai da API.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string | sim | example="77117221" | ID do cliente. Vem como **texto de dígitos** nesta leitura — medido em 09/09/2026: `{"id":"77117221",...}`. É o mesmo valor que a criação devolve em `clientId`, ali como número. |
| `name` | string | sim | example="Maria Silva" |  |
| `isActive` | boolean |  | example=true |  |
| `reference` | string |  | example="280814" | Código de referência do cliente no CRM. Ausente na busca com `q`. |
| `agencyId` | string |  | example="46446" | ID da imobiliária dona do cadastro. Ausente na busca com `q`. |
| `phone` | string |  | example="11999990000" | Telefone principal, só dígitos. Presente apenas na busca com `q`. |
| `updatedAt` | string (date-time) |  |  | Presente apenas na busca com `q`. |

### `CustomerCreatedResponse`

O que `POST /v2/customers` devolve. Difere do cadastro de leitura de propósito:
a criação identifica o cliente, não o descreve.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `clientId` | integer | sim | example=77117211 | Identificador numérico do cliente no CRM. Use este valor como `ownerId` em `POST /v2/properties`. |
| `reference` | string |  | example="280814" | Código de referência do cliente no CRM. |
| `initials` | string |  | example="CP" | Iniciais do nome, geradas pelo CRM. |

### `CustomerListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<CustomerResponse> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |

### `DevelopmentRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Edifício Acácia" |  |
| `description` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |
| `statusId` | integer |  | example=1 |  |
| `phaseId` | integer |  | example=2 |  |
| `facadeId` | integer |  |  |  |
| `propertyStandardId` | integer |  |  |  |
| `partnerId` | integer |  |  |  |

### `DevelopmentResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Edifício Acácia" |  |
| `description` | string |  |  |  |
| `address` | Address |  |  | Endereço estruturado no vocabulário **RESO**. **Somente leitura** — devolvido em Listings e Properties. Para **escrever** um endereço use `AddressWrite`. |
| `statusId` | integer |  | example=1 |  |
| `phaseId` | integer |  | example=2 |  |
| `facadeId` | integer |  |  |  |
| `propertyStandardId` | integer |  |  |  |
| `partnerId` | integer |  |  |  |
| `id` | string | sim | example="d_001" |  |
| `createdAt` | string (date-time) |  |  |  |
| `updatedAt` | string (date-time) |  |  |  |

### `DevelopmentListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<DevelopmentRequest & object> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |

### `DevelopmentDetail`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `idDetail` | integer | sim | example=12 |  |
| `name` | string |  | example="Vagas de garagem" |  |
| `variableType` | string (enum: `Boolean`, `Decimal`, `Int32`) |  |  |  |
| `value` | boolean \| number |  |  | Valor conforme `variableType` (`Boolean` → boolean, `Decimal` ou `Int32` → number). |
| `value — variante 1` | boolean |  |  |  |
| `value — variante 2` | number |  |  |  |

### `DevelopmentCombo`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string |  |  |  |
| `name` | string |  | example="2 dormitórios, 60-70m²" |  |
| `unitsCount` | integer |  |  |  |

### `TowerRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Torre A" |  |
| `floorsCount` | integer |  | example=22 |  |
| `unitsPerFloor` | integer |  | example=4 |  |

### `TowerResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `name` | string | sim | example="Torre A" |  |
| `floorsCount` | integer |  | example=22 |  |
| `unitsPerFloor` | integer |  | example=4 |  |
| `id` | string | sim | example="t_001" |  |

### `TowerListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<TowerRequest & object> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |

### `UnitRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `numbering` | string | sim | example="1201" |  |
| `floor` | integer |  | example=12 |  |
| `privateArea` | number |  | example=75.5 |  |
| `bedrooms` | integer |  | example=2 |  |
| `suites` | integer |  | example=1 |  |
| `bathrooms` | integer |  | example=2 |  |
| `parkingSpots` | integer |  | example=1 |  |
| `salePrice` | number |  | example=850000 |  |
| `rentalPrice` | number |  |  |  |

### `UnitResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `numbering` | string | sim | example="1201" |  |
| `floor` | integer |  | example=12 |  |
| `privateArea` | number |  | example=75.5 |  |
| `bedrooms` | integer |  | example=2 |  |
| `suites` | integer |  | example=1 |  |
| `bathrooms` | integer |  | example=2 |  |
| `parkingSpots` | integer |  | example=1 |  |
| `salePrice` | number |  | example=850000 |  |
| `rentalPrice` | number |  |  |  |
| `id` | string | sim | example="u_001" |  |

### `UnitListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<UnitRequest & object> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |

### `Lead`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `id` | string | sim | example="lead_77448221" |  |
| `agencyId` | integer |  | example=12345 |  |
| `stage` | string (enum: `WITHOUT_ATTENDANCE`, `ATTENDING`, `VISIT`, `PROPOSAL`, `GUARANTEE`, `CLOSURE`, `CONCLUDED`) |  | example="ATTENDING" |  |
| `operation` | string (enum: `RENT`, `SALE`, `UNDEFINED`) |  | example="SALE" |  |
| `responsibleUserId` | integer |  | example=7788 |  |
| `contact` | object |  |  |  |
| `contact.id` | string |  | example="c_9012" |  |
| `contact.externalId` | string |  | example="kommo:lead:558899" |  |
| `contact.name` | string |  | example="Maria Souza" |  |
| `contact.phone` | string |  | example="+55***0000" |  |
| `contact.email` | string |  | example="m***@example.com" |  |
| `tags` | array<LeadTag> |  |  | Etiquetas do atendimento, na ordem do Imob (`tagOrder`), no mesmo formato na lista e no detalhe. No detalhe ([GET /v2/leads/{id}](/#operation/getLead)) é um enriquecimento best-effort: se a busca falhar, o campo não aparece; `[]` sem etiqueta. `tagId`/`tagOrder` são os mesmos que [PATCH /v2/leads/{id}](/#operation/updateLead) recebe em `tags`. |
| `lastHistory` | object\|null |  |  |  |
| `lastHistory.type` | integer |  |  |  |
| `lastHistory.createdAt` | string (date-time) |  |  |  |
| `interestedProperties` | array<InterestedProperty> |  |  | Imóveis de interesse vinculados ao lead. Enriquecimento **best-effort**: se a busca upstream falhar, este campo não aparece na resposta (o lead é retornado normalmente sem ele). |
| `lastInteractionAt` | string\|null (date-time) |  |  |  |
| `createdAt` | string (date-time) |  |  |  |
| `updatedAt` | string (date-time) |  |  |  |
| `correlationId` | string (uuid) |  |  |  |

### `LeadTag`

Etiqueta aplicada a um atendimento, com as cores que o Imob usa para exibi-la.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `tagId` | integer |  | example=5 |  |
| `clientAttendId` | integer |  | example=77448221 | Id do atendimento (o mesmo `id` do lead). |
| `tagOrder` | integer |  | example=0 | Posição da etiqueta no atendimento (0 = primeira). |
| `title` | string |  | example="WhatsApp" |  |
| `color10` | string |  | example="#E8F5E9" |  |
| `color30` | string |  | example="#C8E6C9" |  |
| `color50` | string |  | example="#81C784" |  |
| `color100` | string |  | example="#2E7D32" |  |

### `InterestedProperty`

Imóvel de interesse vinculado a um lead/atendimento. Representa a relação
entre o atendimento e um imóvel que o cliente demonstrou interesse.
Campos adicionais podem aparecer conforme a fonte upstream.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `attendPropertyId` | integer |  | example=101 | ID único da relação atendimento-imóvel. |
| `propertyId` | integer |  | example=200 | ID do imóvel no CRM. |
| `propertyType` | string |  | example="Apartamento" | Tipo do imóvel (ex: Apartamento, Casa, Terreno). |
| `propertySalePrice` | number\|null |  | example=500000 | Preço de venda do imóvel. |
| `propertyRentPrice` | number\|null |  |  | Preço de locação do imóvel. |
| `propertyCode` | string\|null |  | example="AP-100" | Código do imóvel na imobiliária. |
| `propertyAddress` | string\|null |  | example="Rua das Flores, 123" | Endereço do imóvel. |
| `platform` | string\|null |  | example="site" | Plataforma de onde veio o lead que abriu este imóvel no atendimento: `site`, `meta`, `google_ads`, `whatsapp_ads` ou `whatsapp_site`. Nulo quando o lead não trouxe dados de campanha. |
| `utmSource` | string\|null |  | example="google" | Valor de `utm_source` do link que trouxe o lead. Nulo quando não veio. |
| `utmMedium` | string\|null |  | example="cpc" | Valor de `utm_medium` do link que trouxe o lead. Nulo quando não veio. |
| `utmCampaign` | string\|null |  | example="aluguel-curitiba" | Valor de `utm_campaign` do link que trouxe o lead. Nulo quando não veio. |
| `campaignName` | string\|null |  |  | Nome da campanha informado pela plataforma de anúncios (Meta ou Google), quando houver. |
| `paid` | boolean\|null |  |  | `true` quando a origem é mídia paga, `false` quando é orgânica e nulo quando não se sabe. |
| `originPrecision` | string\|null |  | example="plataforma" | Até onde a origem é conhecida: `campanha` (a campanha é conhecida), `plataforma` (só a plataforma ou a UTM), `catalogo` ou `desconhecida`. Nulo quando o lead não trouxe dados de campanha. |

### `LeadListResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `data` | array<Lead> | sim |  |  |
| `pagination` | Pagination | sim |  | Envelope de paginação único da v2. |
| `correlationId` | string (uuid) |  |  |  |

### `LeadUpdateRequest`

Pelo menos um de `tags`, `observation` ou `responsibleBrokerIds`. Campos fora desta lista são ignorados — `clientId`, por exemplo: o cliente é sempre o do lead do path.

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `tags` | array<object> |  |  | Conjunto completo — substitui as etiquetas atuais do lead. |
| `tags[].tagId` | integer | sim |  |  |
| `tags[].tagOrder` | integer | sim |  |  |
| `observation` | string |  | minLength=1; maxLength=4000 | Adiciona um **comentário** ao histórico do lead (não altera a observação do cadastro). Não pode ser vazio. Lead arquivado → 422. |
| `responsibleBrokerIds` | array<integer> |  | minItems=1 | Corretores (userId) do cliente do lead na operação do lead, conforme a regra de atendimento da imobiliária (ver a descrição da operação). Cada id precisa ser usuário ativo da imobiliária, senão 422. Exige `email` no `x-user-info`. |
| `operationId` | integer (enum: `0`, `1`, `2`) |  |  | Opcional: a operação usada é sempre a do próprio lead. Se enviado e diferente dela, a chamada é recusada com 422. |

### `LeadStageRequest`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `clientAttendHistoryType` | integer | sim | example=2 | Tipo do evento de histórico. Obrigatório. Ex.: 1 = ATTEND_CREATED, 2 = STEP_CHANGED (mudança de etapa), 15 = COMMENT_ADDED, 56 = OBSERVATION_ADDED. Quando `2`, `step` é obrigatório. |
| `step` | string (enum: `WITHOUT_ATTENDANCE`, `ATTENDING`, `VISIT`, `PROPOSAL`, `GUARANTEE`, `CLOSURE`, `CONCLUDED`) |  |  | Etapa do funil (o campo chama-se `step`, não `stage`). Obrigatório quando `clientAttendHistoryType=2`. `VISIT` exige `context.attendPropertyId`; `PROPOSAL`, `context.proposalId`; `GUARANTEE`, `context.guaranteeId`; `CLOSURE`, `context.closureId`. |
| `operationId` | integer (enum: `0`, `1`, `2`) |  |  |  |
| `userId` | integer | sim |  |  |
| `customDescription` | string |  |  |  |
| `context` | object |  |  |  |
| `context.attendPropertyId` | integer\|null |  |  |  |
| `context.proposalId` | integer\|null |  |  |  |
| `context.guaranteeId` | integer\|null |  |  |  |
| `context.closureId` | integer\|null |  |  |  |

### `LeadStageResponse`

| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |
|---|---|---|---|---|
| `historyId` | integer | sim | example=9981023 |  |
| `clientAttendId` | integer | sim | example=13042819 |  |
| `step` | string |  | example="VISIT" |  |
| `stepId` | integer |  | example=2 |  |
| `type` | integer |  | example=2 |  |
| `createdAt` | string (date-time) |  |  |  |
| `correlationId` | string (uuid) |  |  |  |

## Respostas reutilizáveis (components.responses)

- **`ReportsValidationError`** — 400 — Parâmetro inválido. Possíveis causas: - `pageSize` fora do intervalo `[1, 1000]` - `cursor` malformado (base64url inválido ou estrutura corrompida) - `updatedAfter` em formato não suportado (precisa ser `YYYY-MM-DD` ou ISO-8601 com `Z`) - Janela de tempo muito larga — reduza o período com `updatedAfter` ou diminua `pageSize`
- **`ReportsForbidden`** — 403 — O parceiro autenticado não tem consentimento da imobiliária para acessar este dataset. Configure o consentimento no Marketplace Kenlo. - `CONSENT_REQUIRED`: o pedido não tem imobiliária vinculada. - `CONSENT_DENIED`: a imobiliária não respondeu "sim" para `report_data_consent` para este parceiro (`details[].rule`). Com o relatório liberado, colunas pessoais cujo consentimento foi negado (`lead_contact_pii_consent`, `broker_data_consent`, `address_consent`) simplesmente não vêm na resposta.
- **`ReportsCursorExpired`** — 409 — O cursor está obsoleto porque o dataset foi recarregado com um novo D-1 desde que a paginação foi iniciada (R3: carga diária invalida cursores). O `dataAsOf` codificado no cursor difere do `dataAsOf` atual do dataset. Reinicie a paginação **sem cursor** para receber os dados do novo D-1.
- **`ReportsQuotaExceeded`** — 429 — Quota diária de 200 requisições por parceiro por dataset excedida. Resets à meia-noite no fuso America/Sao_Paulo. O header `Retry-After` informa quantos segundos faltam para o próximo reset.
- **`ReportsSourceUnavailable`** — 503 — O BigQuery (fonte dos datasets D-1) está temporariamente indisponível (`ReportSourceUnavailable`), ou o consentimento da imobiliária não pôde ser lido (`ConsentUnavailable`; nada é entregue sem ele). Tente novamente após o intervalo indicado no header `Retry-After`.
- **`ValidationError`** — 400 — Validação falhou (campo obrigatório, tipo, enum, etc.).
- **`Unauthorized`** — 401 — `X-API-Key` ou `x-user-info` ausente/inválido.
- **`Forbidden`** — 403 — `FORBIDDEN_AGENCY` quando `x-user-info` não autoriza a imobiliária, ou `CONSENT_REQUIRED` quando o consentimento LGPD está ausente.
- **`NotFound`** — 404 — Recurso inexistente OU pertencente a outra agência (indistinguível, anti-enumeração).
- **`IdempotencyConflict`** — 409 — Mesma `Idempotency-Key` usada com payload divergente.
- **`BusinessRuleViolation`** — 422 — Regra de negócio violada.
- **`RateLimited`** — 429 — Limite de requisições excedido.
- **`InternalError`** — 500 — Falha interna do servidor.
- **`UpstreamTimeout`** — 504 — O serviço interno de leads passou de 8 s. Espere o `Retry-After` (segundos) e tente de novo.
- **`UpstreamError`** — 502 — Falha em serviço interno (CRM, leads, listings, media).

## Parâmetros reutilizáveis (components.parameters)

| Nome | Em | Tipo | Descrição |
|---|---|---|---|
| `updatedAfter` | query | string | Filtra registros atualizados a partir desta data/hora. Dois formatos aceitos: - `YYYY-MM-DD` — data sem hora (interpreta como início do dia em UTC) - ISO-8601 com sufixo `Z` explícito — ex: `2026-10-01T00:00:00Z` Qualquer outro formato (fuso diferente de `Z`, hora sem timezone) é rejeitado com `400 VALIDATION_ERROR`. Janelas muito largas que gerariam uma query excessivamente cara também retornam `400` — reduza o período ou o `pageSize`. |
| `cursor` | query | string | Cursor opaco (base64url) devolvido em `pagination.cursor` da página anterior. Ausente = início do dataset para a data `dataAsOf` atual. O cursor codifica a posição **e** o `dataAsOf` da carga que o gerou. Se o dataset for recarregado com um novo D-1 enquanto você pagina, o `dataAsOf` muda e o cursor fica inválido — o servidor responde `409 CursorExpired`. Reinicie a paginação sem cursor. Cursor malformado retorna `400 VALIDATION_ERROR`. |
| `pageSize` | query | integer | Itens por página. Intervalo `[1, 1000]`. Default `100`. |
| `page` | query | integer | Página 1-based. Default `1`. |
| `pageSize` | query | integer | Tamanho da página. Default `20`, máximo `100`. |
| `sort` | query | string | Campo de ordenação. |
| `order` | query | string (enum: `asc`, `desc`) | Direção de ordenação. |
| `q` | query | string | Busca textual livre. |
| `scope` | query | string | Delimita o universo de busca na fonte do CRM. Apesar do nome, **não é recusado quando ausente**: a chamada é aceita e vira uma busca mais ampla. Medido em staging em 05/09/2026 sobre 55.320 imóveis: sem `scope` respondeu `200` em 7,2s / 6,0s / 4,6s em três tentativas; com `scope=manager`, `200` em 4,4s. Ou seja, omitir custa tempo e cresce com o tamanho da base — mande sempre, mas não conte com uma recusa se esquecer. Valores conhecidos: `manager` e `community`. Atenção: eles **atravessam imobiliárias** — o resultado não fica restrito à agência do `x-user-info`. Se você quer só a sua carteira, não use esses dois. |
| `Idempotency-Key` | header | string | Chave que você escolhe para que um reenvio não crie um segundo registro. Janela de **24 horas**. - **Mesma chave, mesmo corpo** → a resposta guardada é devolvida, com o mesmo status, e o cabeçalho `Idempotent-Replay: true`. Nada é criado de novo. - **Mesma chave, corpo diferente** → `409 IDEMPOTENCY_CONFLICT`. - **Sem a chave** → a chamada segue normalmente, sem proteção nenhuma. A chave é isolada por **parceiro + imobiliária + rota**. A mesma chave usada para duas imobiliárias diferentes não colide: cada uma tem o seu próprio registro. > **Onde é honrada hoje:** `POST /v2/properties` e os endpoints de **Leads**. > Nas demais rotas o cabeçalho é aceito e **ignorado** — não conte com ele ali até > que este aviso saia daqui. > **Não é exclusão mútua.** Duas chamadas realmente simultâneas podem passar as > duas, porque o registro só é gravado depois da resposta. A chave resolve o caso > comum — reenvio e clique duplo —, não a corrida. |
| `id` | path | integer | ID do imóvel no CRM. É **numérico**. Medido em 09/09/2026: um imóvel criado recebeu `77104021`, e `PATCH /v2/properties/77104021` respondeu `200`. Não confunda com o id do **anúncio** (`GET /v2/listings`), que é um texto com prefixo, como `OPEN_PROPERTY_84499613`. São dois recursos diferentes. |
| `mediaId` | path | integer | ID da mídia. É **numérico**, e vem no campo `idImovelFoto` da resposta de `POST /v2/properties/{id}/media`. Medido em 09/09/2026: a foto `943817406` aceitou `PUT` (`204`) e `DELETE` (`204`). Na busca de imóveis o mesmo identificador aparece com **outro nome**, `photoId`, dentro do array `photos`. |
| `id` | path | integer | ID do cliente no CRM. É **numérico**. Medido em 09/09/2026: `GET /v2/customers/77117221` respondeu `200`. Atenção à assimetria: a **criação** devolve esse número no campo `clientId` (`{"clientId":77117221,...}`), e a **leitura** devolve o mesmo valor no campo `id`, mas como texto (`{"id":"77117221",...}`). Os dois valores são iguais. |
| `developmentId` | path | integer | ID do empreendimento. É **numérico**, e nas respostas aparece no campo `idEnterprise` — não `id`. Medido em 09/09/2026: `GET /v2/developments/12379830/towers` respondeu `200`. |
| `towerId` | path | integer | ID da torre. É **numérico** e vem no campo `idEnterprise` da resposta de `GET /v2/developments/{developmentId}/towers` — a torre é um empreendimento filho, com `idParentEnterprise` apontando para o pai. Medido em 09/09/2026: o empreendimento `12379830` tem a torre `12379831`. |
| `unitId` | path | string |  |
| `id` | path | integer | ID do atendimento (o lead). É **inteiro positivo**, e corresponde ao campo `clientAttendId` da listagem — não ao `clientId`, que é outro número, do cliente. Medido em 09/09/2026: `GET /v2/leads/321635` responde `200`. Um id em texto é recusado pela própria API com `400` e a razão explícita `must_be_positive_integer`. |
| `leadId` | path | integer | ID do atendimento (o lead) — o `clientAttendId` da listagem, **inteiro positivo**. Não confunda com `clientId`, que identifica a pessoa. |
