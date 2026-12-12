# 🐱 Neko Model — Modelagem Conceitual, Lógica e SQL DDL

🇧🇷 **Português** · [🇺🇸 English](./README_en.md)

Um compilador declarativo, renderizador SVG e editor visual bidirecional para **Modelagem de Banco de Dados** completa — do **Diagrama Conceitual (Notação de Peter Chen)** ao **Diagrama Lógico Relacional (Tabelas, PK/FK, Pé-de-Galinha e `(min,max)`)** até o código **SQL DDL (`CREATE TABLE`)** pronto para execução.

```
  🔷 Conceitual (chenER)  ──[ ⚡ Gerar Lógico ]──▶  🗃️ Lógico (modeloLogico / logicalER)  ──[ 🧾 Exportar SQL ]──▶  SQL DDL
  Entidades, Losangos,                              Tabelas, Colunas Tipadas, PK/FK,                              PostgreSQL, MySQL,
  Elipses e Especializações                         Pé-de-Galinha + (min,max) e Notas                             SQLite (CREATE TABLE)
```

## 🌐 Playground Online & Guia Visual para Iniciantes

- **Playground Online** (sem instalação): **[https://ricardoteix.github.io/neko-model/](https://ricardoteix.github.io/neko-model/)**
- **📖 Apostila Visual para Iniciantes (Escola Heuser + Neko Model)**: **[docs/guia-modelagem-heuser.md](./docs/guia-modelagem-heuser.md)** — passo a passo ilustrado do zero até o Modelo Lógico e SQL `CREATE TABLE`
- **⚡ Cola Rápida de 1 Página (Heuser / brModelo)**: **[docs/cola-rapida-heuser.md](./docs/cola-rapida-heuser.md)**

---

## 📑 Índice

- [🚀 Recursos Principais](#-recursos-principais)
- [🛠️ Como Executar o Projeto](#️-como-executar-o-projeto)
- [🔷 DSL Conceitual (`chenER`)](#-dsl-conceitual-chener)
- [🗃️ DSL Lógica (`modeloLogico` / `logicalER`)](#️-dsl-lógica-modelologico--logicaler)
- [📝 Notas e Anotações (`nota` / `note`)](#-notas-e-anotações-nota--note)
- [⚡ Conversão Automática Conceitual → Lógico](#-conversão-automática-conceitual--lógico)
- [🧾 Exportação SQL DDL (`CREATE TABLE`)](#-exportação-sql-ddl-create-table)
- [🎨 Playground, Temas, Atalhos e Exportações](#-playground-temas-atalhos-e-exportações)
- [📦 API Programática (Biblioteca)](#-api-programática-biblioteca)
- [🏷️ Versionamento Automatizado e Contribuição](#️-versionamento-automatizado-e-contribuição)
- [📜 Licença](#-licença)

---

## 🚀 Recursos Principais

### Motores de Modelagem
- **Modelo Conceitual (`chenER`)**: Sintaxe declarativa bilíngue (PT-BR e EN) para entidades fortes/fracas, relacionamentos comuns/identificadores, atributos (chave, parcial, multivalorado, derivado, composto com edição visual e posicionamento manual por sub-atributo), especializações/generalizações (`disjunta`/`sobreposta`, `parcial`/`total`) e suporte nativo a identificadores Unicode (acentos) e nomes com espaços entre aspas.
- **Duas Escolas Conceituais Fiéis (Heuser vs. Peter Chen) + Linter Semântico**:
  - **`notacao heuser`** *(padrão no Playground e Guia; aceita aliases `minmax` e `brmodelo`)*: escola **Carlos Alberto Heuser (brModelo)** com atributos em bolinhas (`○` comum, `●` chave, `◐` chave parcial, `(1,n)` multivalorado, traço tracejado para derivado), entidades fracas e relacionamentos identificadores sem borda dupla (com marcador identificador), cardinalidades look-across `(min, max)` em linha simples (`--`) e triângulo de especialização `(t, e)`/`(p, c)` (PT-BR) ou `(t, d)`/`(p, o)` (EN).
  - **`notacao chen`**: escola **Peter Chen (Elmasri & Navathe)** com elipses, retângulo/losango duplos, `1`/`N`/`M` + participação por linha (`--`/`==`) e círculo de especialização (`d`/`o`) com linha dupla na superclasse total e arcos `⊂` nas subclasses.
  - **Proteção contra diagramas híbridos**: validador semântico em tempo real com badge flutuante no canvas e correção em 1 clique, inspetor contextual separando Cardinalidade de Papel (`role`) e modal de confirmação ao converter entre escolas.
- **Modelo Lógico Relacional (`modeloLogico` / `logicalER`)**: Tabelas com colunas tipadas, badges visuais (`PK`, `FK`, `NN`, `UQ`), diretiva de dialeto SQL (`dialeto postgresql | mysql | sqlite`) com sugestões de tipos por SGBD, relacionamentos identificadores (linha sólida) e não-identificadores (linha tracejada), com suporte a **Pé-de-Galinha (Crow's Foot)**, **Numérica `(1,1)` / `(0,n)`** (estilo brModelo/Heuser) ou **Ambos** simultaneamente (padrão).
- **Criação Automática de FK**: Ao arrastar uma ligação entre duas tabelas no canvas lógico, o editor cria o relacionamento e já adiciona automaticamente a coluna `FK` baseada na `PK` da tabela de origem.
- **Views (`visao` / `view`)**: Cartões de borda tracejada para `CREATE VIEW` e `CREATE MATERIALIZED VIEW`, com setas de dependência `..>`, importação de colunas das origens e `SELECT` editável ou gerado automaticamente.
- **Notas / Anotações (`nota` / `note`)**: Post-its visuais com fundo amarelo claro padrão (`#fef9c3`), paleta pastel personalizável, suporte a múltiplas linhas e **ligações pontilhadas** com qualquer elemento em ambos os modelos.

### Conversão & Geração de Código
- **Conversor Automático Conceitual → Lógico**: Aplica regras clássicas de mapeamento ER → Relacional (Elmasri & Navathe / Heuser) com suporte completo a cardinalidades `(min, max)` e Chen clássica, inferência heurística de tipos SQL e escolha entre 3 estratégias de especialização — com modal de prévia em tempo real e retorno instantâneo via `Ctrl+Z`.
- **Exportação SQL DDL Multi-Dialeto**: Gera scripts `CREATE TABLE` ordenados topologicamente (tabelas pai antes de filhas), com PKs/FKs compostas, escape de palavras reservadas e suporte a **PostgreSQL**, **MySQL (InnoDB)** e **SQLite** (herdados automaticamente da diretiva `dialeto` do diagrama).

### Experiência do Playground & Automação
- **Editor Visual Bidirecional + CodeMirror 6**: Painel de código recolhível com destaque de sintaxe bilíngue sincronizado em tempo real com o canvas interativo — incluindo criação e edição visual de atributos compostos em Entidades, Relacionamentos e Atributos.
- **Propriedades do Canvas & Navegação Fluida**: Clique no fundo vazio para inspecionar o resumo do diagrama e ajustar tema, enquadramento (**Livre 1:1** ou **Auto-ajustar**), grade (padrão **Sutil**), notação conceitual/lógica e dialeto SQL. Inclui **zoom ancorado no cursor** e arraste 1:1 travado sob o ponteiro.
- **Interface Limpa & Preferências Persistentes**: Menu hambúrguer, submenu *Preferências* salvo em `localStorage`, modal de Boas-Vindas, Guia & Exemplos interativo (13 exemplos conceituais em `(min, max)` + exemplos lógicos) e modal Sobre com versão dinâmica.
- **Múltiplos Formatos & Automação para LLMs**: Abrir/salvar `.nkm`, exportar **SVG**, **PNG (2x)** e **SQL DDL (`.sql`)**, além de rota de conversão via URL (**`#/convert`** com Base64), **`llms.txt`** e bundle ESM standalone (**`lib/neko-model.mjs`**).

---

## 🛠️ Como Executar o Projeto

### Pré-requisitos
- Node.js **18+**
- npm

### Comandos
```bash
# Instalar dependências
npm install

# Executar o playground em desenvolvimento (Vite hot reload)
npm run dev

# Executar a suíte de testes unitários (Vitest)
npm test

# Compilar a biblioteca (dist/) e o playground (dist-playground/)
npm run build
```

---

## 🔷 DSL Conceitual (`chenER`)

Os diagramas conceituais iniciam com o cabeçalho `chenER` e aceitam comentários de linha com `//` ou `%%`, além de palavras-chave em **Português** ou **Inglês**.

### Palavras-chave Bilíngues

| Conceito | Português (PT-BR) | Inglês (EN) |
| :--- | :--- | :--- |
| Título / Nome do modelo | `titulo "..."` / `nome "..."` | `title "..."` / `name "..."` |
| Configuração de tema | `tema` | `theme` |
| Notação / Escola conceitual | `notacao` (`heuser` \| `chen`; aliases: `minmax`, `brmodelo`) | `notation` (`heuser` \| `chen`; aliases: `minmax`, `brmodelo`) |
| Layout de atributos | `layout_atributos` | `attribute_layout` |
| Entidade forte / fraca | `entidade` / `entidade_fraca` | `entity` / `weak_entity` |
| Relacionamento / identificador | `relacionamento` / `relacionamento_identificador` | `relationship` / `identifying_relationship` |
| Especialização | `especializacao` (`tipo`, `participacao`, `superclasse`, `subclasses`) | `specialization` (`type`, `participation`, `superclass`, `subclasses`) |
| Modificadores de atributo | `chave`, `chave_parcial`, `multivalorado`, `derivado`, `composto(...)` | `key`, `weak_key`, `multivalued`, `derived`, `composite(...)` |
| Anotação (Nota) | `nota` | `note` |

### Exemplo Completo (`chenER`)

```chenER
// Modelo Conceitual de Pedidos (Escola Carlos Alberto Heuser / brModelo)
chenER
tema default                 // Opções: default, dark, forest, neutral
notacao heuser               // Opções: heuser (padrão; aliases minmax/brmodelo) ou chen
layout_atributos manual      // Opções: manual (padrão), default, zigzag, classic

entidade Cliente [pos: 180, 220] {
  id chave
  nome
  telefones multivalorado
  endereco composto(rua [offset: -90, -40], cidade, cep)
}

entidade_fraca Pedido [pos: 620, 220] {
  numero_pedido chave_parcial
  "Data do Pedido"
  valor_total derivado
}

relacionamento_identificador Realiza [pos: 400, 220] {
  canal_venda
}

Cliente -- Realiza : (0, N)
Realiza -- Pedido : (1, 1)

especializacao TipoCliente [pos: 180, 440] {
  tipo: disjunta             // disjunta (d) ou sobreposta (o)
  participacao: total        // parcial (--) ou total (==)
  superclasse: Cliente
  subclasses: PessoaFisica, PessoaJuridica
}

entidade PessoaFisica [pos: 80, 560] {
  cpf
}

entidade PessoaJuridica [pos: 280, 560] {
  cnpj
}
```

> **Escola `heuser` vs `chen`:** Na escola `heuser` (Carlos Alberto Heuser / brModelo — aliases `minmax` e `brmodelo`), atributos usam bolinhas (`●`/`○`/`◐`), entidades fracas não usam borda dupla, especializações usam triângulo `(t, e)`/`(p, c)` e todas as ligações usam linha simples (`--`) com pares `(min, max)`. Na escola `chen` (Peter Chen / Elmasri & Navathe), atributos usam elipses, entidades fracas usam borda dupla, especializações usam círculo `d`/`o` com arcos `⊂` e conexões usam `1`/`N`/`M` com `--`/`==`. O Playground inclui um **Linter Semântico** flutuante (com correção em 1 clique) e **modal de confirmação** ao alternar de escola para impedir diagramas híbridos inconsistentes.

### Identificadores, Posicionamento e Estilo no Conceitual
- **Identificadores Unicode e com espaços**: nomes com acentos funcionam diretamente sem aspas (`número`, `endereço`, `Código`); nomes com espaços podem ser envolvidos em aspas duplas (`"Data de Nascimento"`).
- **Coordenada absoluta (`pos`)**: `[pos: X, Y]` fixa o centro do elemento (atualizado automaticamente ao arrastar no canvas).
- **Direção relativa (`dir`)**: em conexões (`--` ou `==`), `[dir: left|right|up|down]` orienta a propagação do layout automático.
- **Offset de atributo e sub-atributo (`offset`)**: `[offset: dx, dy]` ajusta a posição relativa tanto de atributos raiz quanto de sub-atributos dentro de `composto(...)` (com arraste em cascata ao mover o pai e espaçamento automático expandido para 4+ sub-atributos).
- **Cores customizadas**: `[fill: #e3f2fd, stroke: #1e88e5, text: #0d47a1, strokeWidth: 2]` (aceita cores hex com ou sem aspas).

---

## 🗃️ DSL Lógica (`modeloLogico` / `logicalER`)

Os diagramas lógicos iniciam com o cabeçalho `modeloLogico` (ou `logicalER` / `logicoER`) e são detectados automaticamente ao abrir qualquer arquivo `.nkm`.

### Configurações, Dialeto SQL e Notação de Cardinalidade

Você pode ajustar no painel **Propriedades do Canvas**, em **Preferências → Notação Lógica** ou direto na DSL:
- **`notacao` / `notation`**:
  - `both` *(padrão)*: exibe **Pé-de-Galinha + rótulo numérico `(min,max)`** juntos.
  - `crowsfoot`: exibe apenas símbolos **Pé-de-Galinha**.
  - `numeric`: exibe apenas rótulos **`(1,1)` / `(0,1)` / `(1,n)` / `(0,n)`** (estilo brModelo/Heuser).
- **`dialeto` / `dialect`**: `postgresql` *(padrão)*, `mysql` ou `sqlite` — define o SGBD alvo no código, adapta as sugestões de tipos de coluna no inspetor e pré-seleciona o dialeto na exportação SQL e em `#/convert?output=SQL`.

| Cardinalidade | Símbolo DSL (Crow's Foot) | Sintaxe Numérica DSL | Rótulo Visual |
| :--- | :---: | :---: | :---: |
| Exatamente 1 | `\|\|` | `(1,1)` ou `(1)` | `(1,1)` |
| Zero ou 1 | `\|o` / `o\|` | `(0,1)` ou `(0..1)` | `(0,1)` |
| Um ou muitos | `\|{` / `}\|` | `(1,n)` ou `(1..N)` | `(1,n)` |
| Zero ou muitos | `o{` / `}o` | `(0,n)` ou `(0..N)` | `(0,n)` |

**Tipo de Linha:**
- `--` : Relacionamento **Identificador** (linha sólida — FK faz parte da PK).
- `..` : Relacionamento **Não-identificador** (linha tracejada — FK comum).

### Restrições de Coluna (`[...]`)
- `pk` / `primary key` / `chave` — Chave Primária (pode combinar `[pk, fk]` em tabelas associativas/fracas)
- `fk` / `fk -> Tabela.coluna` — Chave Estrangeira (referência explícita opcional)
- `nn` / `not null` — Não nulo
- `uq` / `unique` — Valor único

### Exemplo Completo (`modeloLogico`)

```logicalER
modeloLogico
tema default
notacao both
dialeto postgresql

tabela Cliente [pos: 180, 220] {
  id_cliente: int [pk, not null]
  nome: varchar(100) [not null]
  email: varchar(150) [unique]
}

tabela Pedido [pos: 540, 220] {
  id_pedido: int [pk, not null]
  id_cliente: int [fk -> Cliente.id_cliente, not null]
  data_pedido: date [not null]
  valor_total: decimal(10,2)
}

tabela ItemPedido [pos: 900, 220] {
  id_pedido: int [pk, fk -> Pedido.id_pedido, not null]
  id_produto: int [pk, fk -> Produto.id_produto, not null]
  quantidade: int [not null]
}

tabela Produto [pos: 900, 460] {
  id_produto: int [pk, not null]
  nome: varchar(120) [not null]
}

Cliente ||..o{ Pedido : "realiza"
Pedido ||--|{ ItemPedido : "contem"
Produto (1,1) -- (0,n) ItemPedido : "referencia"
```

### Views (`visao` / `view`)

Uma View é uma consulta com nome: mostra colunas (nome e tipo), mas não tem PK, FK nem outras restrições.

```logicalER
visao vw_pedidos [pos: 580, 280] {
  nome: varchar(100)
  valor_total: numeric(10,2)
}

visao_materializada vw_total_cliente {
  nome: varchar(100)
  total_gasto: numeric(10,2)
  as: "SELECT nome, SUM(valor_total) AS total_gasto FROM vw_pedidos GROUP BY nome"
}

Cliente ..> vw_pedidos
Pedido ..> vw_pedidos
vw_pedidos ..> vw_total_cliente
```

- **`Origem ..> View`**: indica de quais tabelas ou Views ela lê. Não cria FK. No canvas, arraste entre uma tabela e uma View em qualquer direção. O canvas recusa ligações que formem um ciclo.
- **`as: "SELECT ..."`** *(opcional)*: consulta usada no SQL exportado. Use `\n` para quebras de linha e `\"` para aspas. Sem ela, o SELECT é gerado com as colunas e origens ligadas, unidas pelas FKs do diagrama. Se não houver FK entre as origens, o script usa `CROSS JOIN` e inclui um comentário pedindo revisão.
- **View materializada**: `visao_materializada` / `materialized_view` ou `[materialized]`. Só existe no PostgreSQL; em MySQL e SQLite é exportada como View comum, com um comentário.
- **Importar colunas**: no inspetor da View, escolha colunas das origens ligadas. Nomes repetidos recebem o nome da origem (ex: `id_Pedido`).

---

## 📝 Notas e Anotações (`nota` / `note`)

Disponível tanto no **Modelo Conceitual** quanto no **Modelo Lógico** através da ferramenta **`📝 Nota`** na coluna lateral.

- **Cor padrão**: amarelo claro (`#fef9c3`), editável via seletor de cor ou 5 presets pastéis rápidos no inspetor.
- **Texto multilinha**: usa `\n` na DSL e `<textarea>` com atualização em tempo real no inspetor.
- **Ligações pontilhadas**: arraste a partir das portas de conexão de uma nota até qualquer entidade, relacionamento, atributo ou tabela (ou vice-versa).
- **Integração limpa**: notas e suas ligações pontilhadas são **preservadas automaticamente** na conversão Conceitual → Lógico e **ignoradas** na geração de SQL DDL.

**Sintaxe (Conceitual):**
```chenER
chenER
entidade Cliente [pos: 180, 220] {
  id chave
}
nota RegraCliente "Validar CPF único\nno cadastro" [pos: 440, 140, fill: #fef9c3]
RegraCliente -- Cliente
```

**Sintaxe (Lógico):**
```logicalER
modeloLogico
tabela Cliente [pos: 180, 220] {
  id_cliente: int [pk, not null]
}
nota IndiceEmail "Criar índice único\npara busca rápida" [pos: 480, 140] [fill: #dbeafe]
IndiceEmail .. Cliente
```

---

## ⚡ Conversão Automática Conceitual → Lógico

No modo **Conceitual**, clique em **`⚡ Gerar Lógico`** no cabeçalho para abrir o modal de prévia em tempo real. A conversão segue as regras clássicas de **Elmasri & Navathe / Heuser**:

| Construto Conceitual (Chen) | Mapeamento Lógico Relacional |
| :--- | :--- |
| **Entidade Forte** | Tabela com `PK` (gera chave sintética `id_<entidade>` se não houver chave explícita) |
| **Entidade Fraca + Rel. Identificador** | Tabela com chave composta `PK + FK` da proprietária + chave parcial e linha sólida (`--`) |
| **Atributo Composto** | Colunas achatadas com prefixo (`endereco_rua`, `endereco_cidade`, `endereco_cep`) |
| **Atributo Multivalorado** | Nova tabela auxiliar (`<Entidade>_<Atributo>`) com `PK + FK` composta e ligação `1..1 — 0..N` |
| **Atributo Derivado** | Omitido por padrão (opcional incluir no modal) |
| **Relacionamento `1:N`** | `FK` e atributos do relacionamento migram para a tabela do lado `N` |
| **Relacionamento `1:1`** | `FK` com `UNIQUE` migra para o lado de participação total (ou destino) |
| **Relacionamento `N:M` ou N-ário** | Nova **tabela associativa** com `PK + FK` composta + atributos do relacionamento |
| **Autorrelacionamento** | Auto-FK (`1:N`) ou tabela associativa (`N:M`) com nomes desambiguados |
| **Especialização / Generalização** | 3 estratégias selecionáveis no modal: **Superclasse + Subclasses** *(padrão)*, **Tabela Única** ou **Tabela por Subclasse** |

- **Inferência Heurística de Tipos SQL**: infere automaticamente tipos como `int` (chaves/quantidades), `varchar(14)` (`cpf`), `varchar(18)` (`cnpj`), `varchar(150)` (`email`), `date` (`data_*`), `timestamp`, `decimal(10,2)` (`preco`/`valor`/`total`), `boolean` (`ativo`/`is_*`), `text` (`descricao`) e `varchar(100)` como padrão.
- **Reversível**: o diagrama Conceitual original fica salvo no histórico — pressione **`Ctrl+Z`** a qualquer momento para retornar.

---

## 🧾 Exportação SQL DDL (`CREATE TABLE`)

No modo **Lógico**, clique em **`🧾 Exportar SQL`** (no cabeçalho ou no Menu Hambúrguer) para visualizar, copiar ou baixar o script `.sql`.

- **Dialetos suportados**: **PostgreSQL** *(padrão)*, **MySQL (`InnoDB` / `utf8mb4`)** e **SQLite (`PRAGMA foreign_keys = ON`)**.
- **Ordenação topológica**: emite tabelas referenciadas antes das tabelas dependentes (e `DROP TABLE IF EXISTS` na ordem inversa quando ativado).
- **Views**: criadas depois das tabelas, na ordem das ligações `..>`, e removidas antes delas. Se a sua consulta lê de outra View, ligue as duas com `..>` para garantir a ordem.
- **Chaves compostas e escape automático**: suporta `PRIMARY KEY` e `FOREIGN KEY` compostas, inferência de FKs pelas conexões do diagrama e escape automático de palavras reservadas (como `"Order"` / `` `Order` ``).
- **Opções configuráveis**: `IF NOT EXISTS`, `DROP TABLE IF EXISTS` e cláusula `ON DELETE` (`NO ACTION`, `RESTRICT`, `CASCADE`, `SET NULL`).

**Exemplo gerado (PostgreSQL):**
```sql
-- Generated by Neko Model (PostgreSQL)

CREATE TABLE IF NOT EXISTS Cliente (
  id_cliente INTEGER NOT NULL,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  CONSTRAINT pk_cliente PRIMARY KEY (id_cliente)
);

CREATE TABLE IF NOT EXISTS Pedido (
  id_pedido INTEGER NOT NULL,
  id_cliente INTEGER NOT NULL,
  data_pedido DATE NOT NULL,
  valor_total NUMERIC(10,2),
  CONSTRAINT pk_pedido PRIMARY KEY (id_pedido),
  CONSTRAINT fk_pedido_cliente FOREIGN KEY (id_cliente) REFERENCES Cliente (id_cliente)
);
```

---

## 🎨 Playground, Temas, Atalhos e Exportações

### Temas, Propriedades do Canvas & Preferências (salvos em `localStorage`)
- **Propriedades do Canvas**: ao clicar em qualquer área vazia do canvas, o painel lateral exibe o resumo de contagem do diagrama e atalhos rápidos para **Tema**, **Enquadramento**, **Grade**, **Notação Conceitual (`minmax` / `chen`)**, **Espaçamento de Atributos**, **Notação Lógica** e **Dialeto SQL**.
- **Atributos Compostos Visuais**: adicione sub-atributos diretamente no inspetor de **Entidade**, **Relacionamento** ou **Atributo** (marcando *Composto (⑂)*), ou clique em um atributo existente com a ferramenta `⚬ Atributo` no canvas; cada sub-atributo pode ser arrastado individualmente para posicionamento manual.
- **Temas**: `default` (claro), `dark` (escuro), `forest` (verde floresta) e `neutral` (P&B de alto contraste).
- **Enquadramento & Zoom**: **Livre 1:1** (padrão — 1 unidade SVG = 1 pixel) ou **Auto-ajustar (Fit)** (escala limitada a `1.0x`), com **zoom ancorado na posição do cursor**.
- **Grade**: ativar/desativar snap (`10px`, `20px`, `40px`) e personalizar a cor da grade com presets (*Sutil* como padrão, *Padrão*, *Contraste*) ou seletor livre.
- **Idioma**: alternância dinâmica entre **Português (PT-BR)** e **English (EN)**.

### Atalhos de Teclado
| Atalho | Ação |
| :--- | :--- |
| `V` ou `Esc` | Ferramenta Selecionar / fechar modais e menus |
| `H` ou segurar `Espaço` | Ferramenta Mover (Pan no canvas) |
| `Ctrl + Z` / `Ctrl + Y` | Desfazer / Refazer |
| `Delete` / `Backspace` | Excluir elementos ou conexões selecionados |
| `Ctrl + Clique` / Arrastar no fundo | Seleção múltipla (Marquee) para mover ou alinhar (H/V) |
| `Scroll do mouse` | Zoom in / Zoom out ancorado no cursor |

### Exportações Disponíveis & Automação (`#/convert` e `llms.txt`)
- **`.nkm`**: salva e reabre o código fonte DSL (detecta automaticamente se é Conceitual ou Lógico).
- **`.svg`**: imagem vetorial escalável e limpa (sem portas interativas).
- **`.png`**: imagem rasterizada em alta resolução (`2x` Retina).
- **`.sql`**: script SQL DDL completo (no modo Lógico).
- **Conversor via URL (`#/convert`)**: converta qualquer diagrama codificado em Base64/Base64URL diretamente para `PNG`, `SVG` ou `SQL` via link:
  ```
  https://ricardoteix.github.io/neko-model/#/convert?in=<BASE64_UTF8_DSL>&output=PNG
  ```
- **Integração com LLMs e Scripts**: consulte **[`llms.txt`](https://ricardoteix.github.io/neko-model/llms.txt)** para o contrato completo de automação (incluindo uso sem navegador via bundle ESM publicado em `https://ricardoteix.github.io/neko-model/lib/neko-model.mjs`).

---

## 📦 API Programática (Biblioteca)

O núcleo do Neko Model pode ser usado diretamente em projetos TypeScript/JavaScript:

```ts
import {
  render,
  detectDiagramKind,
  parseDSL,
  convertConceptualToLogical,
  generateSQL
} from "neko-model";

const conceptualCode = `
chenER
notacao heuser
entidade Cliente {
  id chave
  nome
}
entidade Pedido {
  id chave
  data_pedido
}
relacionamento Realiza
Cliente -- Realiza : (0, N)
Realiza -- Pedido : (1, 1)
`;

// 1. Renderizar SVG (detecta automaticamente chenER ou logicalER/modeloLogico)
const kind = detectDiagramKind(conceptualCode); // "conceptual"
const conceptualSvg = render(conceptualCode, { theme: "default" });

// 2. Converter Conceitual -> Lógico
const { ast: logicalAst } = convertConceptualToLogical(parseDSL(conceptualCode), {
  specializationStrategy: "super-and-sub",
  lang: "pt-br"
});

// 3. Gerar SQL DDL (PostgreSQL, MySQL ou SQLite)
const sql = generateSQL(logicalAst, { dialect: "postgresql" });
```

---

## 🏷️ Versionamento Automatizado e Contribuição

Este repositório utiliza **Conventional Commits 1.0.0** integrados ao GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml) + [scripts/bump-version.mjs](scripts/bump-version.mjs)):

| Prefixo do Commit | Bump SemVer na `main` | Entra no `CHANGELOG.md`? |
| :--- | :--- | :---: |
| `feat!:` ou `BREAKING CHANGE:` | **MAJOR** (`X+1.0.0`) | Sim |
| `feat:` / `feat(escopo):` | **MINOR** (`X.Y+1.0`) | Sim |
| `fix:` / `perf:` / `revert:` | **PATCH** (`X.Y.Z+1`) | Sim |
| `docs:` / `chore:` / `refactor:` / `ci:` / `test:` | Nenhum bump | Não |

A cada push na `main`, o workflow executa a suíte de testes, calcula e aplica a nova versão em `package.json`, `package-lock.json` e `CHANGELOG.md`, cria a tag e a GitHub Release e publica o Playground no GitHub Pages já exibindo a versão atualizada na base da barra de ferramentas.

---

## 📜 Licença

Este projeto está licenciado sob a **Licença MIT** — consulte o arquivo de licença para mais detalhes.
