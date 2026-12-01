# 🐱 Neko Model — Modelagem Conceitual, Lógica e SQL DDL

🇧🇷 **Português** · [🇺🇸 English](./README_en.md)

Um compilador declarativo, renderizador SVG e editor visual bidirecional para **Modelagem de Banco de Dados** completa — do **Diagrama Conceitual (Notação de Peter Chen)** ao **Diagrama Lógico Relacional (Tabelas, PK/FK, Pé-de-Galinha e `(min,max)`)** até o código **SQL DDL (`CREATE TABLE`)** pronto para execução.

```
  🔷 Conceitual (chenER)  ──[ ⚡ Gerar Lógico ]──▶  🗃️ Lógico (modeloLogico / logicalER)  ──[ 🧾 Exportar SQL ]──▶  SQL DDL
  Entidades, Losangos,                              Tabelas, Colunas Tipadas, PK/FK,                              PostgreSQL, MySQL,
  Elipses e Especializações                         Pé-de-Galinha + (min,max) e Notas                             SQLite (CREATE TABLE)
```

## 🌐 Playground Online

Acesse diretamente no navegador (sem instalação): **[https://ricardoteix.github.io/neko-model/](https://ricardoteix.github.io/neko-model/)**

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
- **Modelo Conceitual (`chenER`)**: Sintaxe declarativa bilíngue (PT-BR e EN) para entidades fortes/fracas, relacionamentos comuns/identificadores, atributos (chave, parcial, multivalorado, derivado, composto), especializações/generalizações (`disjunta`/`sobreposta`, `parcial`/`total`) e conexões com cardinalidade/papel.
- **Modelo Lógico Relacional (`modeloLogico` / `logicalER`)**: Tabelas com colunas tipadas, badges visuais (`PK`, `FK`, `NN`, `UQ`), relacionamentos identificadores (linha sólida) e não-identificadores (linha tracejada), com suporte a **Pé-de-Galinha (Crow's Foot)**, **Numérica `(1,1)` / `(0,n)`** (estilo brModelo/Heuser) ou **Ambos** simultaneamente (padrão).
- **Criação Automática de FK**: Ao arrastar uma ligação entre duas tabelas no canvas lógico, o editor cria o relacionamento e já adiciona automaticamente a coluna `FK` baseada na `PK` da tabela de origem.
- **Notas / Anotações (`nota` / `note`)**: Post-its visuais com fundo amarelo claro padrão (`#fef9c3`), paleta pastel personalizável, suporte a múltiplas linhas e **ligações pontilhadas** com qualquer elemento em ambos os modelos.

### Conversão & Geração de Código
- **Conversor Automático Conceitual → Lógico**: Aplica regras clássicas de mapeamento ER → Relacional (Elmasri & Navathe / Heuser), inferência heurística de tipos SQL e escolha entre 3 estratégias de especialização — com modal de prévia em tempo real e retorno instantâneo via `Ctrl+Z`.
- **Exportação SQL DDL Multi-Dialeto**: Gera scripts `CREATE TABLE` ordenados topologicamente (tabelas pai antes de filhas), com PKs/FKs compostas, escape de palavras reservadas e suporte a **PostgreSQL**, **MySQL (InnoDB)** e **SQLite**.

### Experiência do Playground
- **Editor Visual Bidirecional + CodeMirror 6**: Painel de código recolhível com destaque de sintaxe bilíngue sincronizado em tempo real com o canvas interativo.
- **Enquadramento Flexível**: Modo **Livre 1:1** (padrão estilo Figma/Excalidraw sem saltos de câmera) ou **Auto-ajustar (Fit)** com trava máxima de `1.0x`, além de arraste 1:1 travado sob o cursor.
- **Interface Limpa & Preferências Persistentes**: Menu hambúrguer, submenu *Preferências* salvo em `localStorage` (tema, idioma, espaçamento de atributos, notação lógica, enquadramento e cor da grade), modal de Boas-Vindas, Guia & Exemplos interativo e modal Sobre com versão dinâmica.
- **Múltiplos Formatos**: Abrir/salvar `.nkm` (com detecção automática entre Conceitual e Lógico), exportar **SVG vetorial**, **PNG em alta resolução (2x)** e **SQL DDL (`.sql`)**.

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
| Configuração de tema | `tema` | `theme` |
| Layout de atributos | `layout_atributos` | `attribute_layout` |
| Entidade forte / fraca | `entidade` / `entidade_fraca` | `entity` / `weak_entity` |
| Relacionamento / identificador | `relacionamento` / `relacionamento_identificador` | `relationship` / `identifying_relationship` |
| Especialização | `especializacao` (`tipo`, `participacao`, `superclasse`, `subclasses`) | `specialization` (`type`, `participation`, `superclass`, `subclasses`) |
| Modificadores de atributo | `chave`, `chave_parcial`, `multivalorado`, `derivado`, `composto(...)` | `key`, `weak_key`, `multivalued`, `derived`, `composite(...)` |
| Anotação (Nota) | `nota` | `note` |

### Exemplo Completo (`chenER`)

```chenER
// Modelo Conceitual de Pedidos
chenER
tema default                 // Opções: default, dark, forest, neutral
layout_atributos manual      // Opções: manual (padrão), default, zigzag, classic

entidade Cliente [pos: 180, 220] {
  id chave
  nome
  telefones multivalorado
  endereco composto(rua, cidade, cep)
}

entidade_fraca Pedido [pos: 620, 220] {
  numero_pedido chave_parcial
  data_pedido
  valor_total derivado
}

relacionamento_identificador Realiza [pos: 400, 220] {
  canal_venda
}

Cliente -- Realiza : 1
Realiza == Pedido : N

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

### Posicionamento e Estilo no Conceitual
- **Coordenada absoluta (`pos`)**: `[pos: X, Y]` fixa o centro do elemento (atualizado automaticamente ao arrastar no canvas).
- **Direção relativa (`dir`)**: em conexões (`--` parcial ou `==` total), `[dir: left|right|up|down]` orienta a propagação do layout automático.
- **Offset de atributo (`offset`)**: `[offset: dx, dy]` ajusta a posição relativa do atributo ao elemento pai (com arraste em cascata ao mover o pai).
- **Cores customizadas**: `[fill: #e3f2fd, stroke: #1e88e5, text: #0d47a1, strokeWidth: 2]` (aceita cores hex com ou sem aspas).

---

## 🗃️ DSL Lógica (`modeloLogico` / `logicalER`)

Os diagramas lógicos iniciam com o cabeçalho `modeloLogico` (ou `logicalER` / `logicoER`) e são detectados automaticamente ao abrir qualquer arquivo `.nkm`.

### Configurações e Notação de Cardinalidade

Você pode alternar o estilo visual das conexões no menu **Preferências → Notação Lógica** ou direto na DSL:
- `both` *(padrão)*: exibe **Pé-de-Galinha + rótulo numérico `(min,max)`** juntos.
- `crowsfoot`: exibe apenas símbolos **Pé-de-Galinha**.
- `numeric`: exibe apenas rótulos **`(1,1)` / `(0,1)` / `(1,n)` / `(0,n)`** (estilo brModelo/Heuser).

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

### Temas & Preferências (salvos em `localStorage`)
- **Temas**: `default` (claro), `dark` (escuro), `forest` (verde floresta) e `neutral` (P&B de alto contraste).
- **Enquadramento**: **Livre 1:1** (padrão — 1 unidade SVG = 1 pixel) ou **Auto-ajustar (Fit)** (escala limitada a `1.0x`).
- **Grade**: ativar/desativar snap (`10px`, `20px`, `40px`) e personalizar a cor da grade com presets (*Sutil*, *Padrão*, *Contraste*) ou seletor livre.
- **Idioma**: alternância dinâmica entre **Português (PT-BR)** e **English (EN)**.

### Atalhos de Teclado
| Atalho | Ação |
| :--- | :--- |
| `V` ou `Esc` | Ferramenta Selecionar / fechar modais e menus |
| `H` ou segurar `Espaço` | Ferramenta Mover (Pan no canvas) |
| `Ctrl + Z` / `Ctrl + Y` | Desfazer / Refazer |
| `Delete` / `Backspace` | Excluir elementos ou conexões selecionados |
| `Ctrl + Clique` / Arrastar no fundo | Seleção múltipla (Marquee) para mover ou alinhar (H/V) |
| `Scroll do mouse` | Zoom in / Zoom out |

### Exportações Disponíveis
- **`.nkm`**: salva e reabre o código fonte DSL (detecta automaticamente se é Conceitual ou Lógico).
- **`.svg`**: imagem vetorial escalável e limpa (sem portas interativas).
- **`.png`**: imagem rasterizada em alta resolução (`2x` Retina).
- **`.sql`**: script SQL DDL completo (no modo Lógico).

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
entidade Cliente {
  id chave
  nome
}
entidade Pedido {
  id chave
  data_pedido
}
relacionamento Realiza
Cliente -- Realiza : 1
Realiza == Pedido : N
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
