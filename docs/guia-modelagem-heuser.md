# 🐱 Guia Visual de Modelagem de Banco de Dados (Escola Carlos Alberto Heuser + Neko Model)

> **Para quem é esta apostila?** Para estudantes que estão dando os primeiros passos em **Banco de Dados** e querem aprender a **Modelagem Entidade-Relacionamento (MER)** na escola de **Carlos Alberto Heuser** (*Projeto de Banco de Dados* / padrão brModelo) — vendo **cada conceito na prática** dentro do **[Neko Model](https://ricardoteix.github.io/neko-model/)**, do primeiro retângulo até o SQL `CREATE TABLE`.
>
> 💡 **Precisa só de uma revisão rápida antes da aula ou exercício?** Acesse a **[⚡ Cola Rápida de 1 Página](./cola-rapida-heuser.md)**.

---

## 📑 Sumário

1. [Os 3 Níveis de Modelagem e o Mini-Mundo "Empresa Neko"](#1-os-3-níveis-de-modelagem-e-o-mini-mundo-empresa-neko)
2. [Entidades e Atributos Básicos (`○` e `●`)](#2-entidades-e-atributos-básicos--e-)
3. [Atributos Avançados: Composto, Multivalorado e Derivado](#3-atributos-avançados-composto-multivalorado-e-derivado)
4. [Relacionamentos e Cardinalidade `(min, max)` — A Regra de Ouro do Heuser](#4-relacionamentos-e-cardinalidade-min-max--a-regra-de-ouro-do-heuser)
   - [4.1 Relacionamento 1:N (`Departamento` ↔ `Funcionario`)](#41-relacionamento-1n-departamento--funcionario)
   - [4.2 Relacionamento 1:1 e N:M com Atributo no Relacionamento](#42-relacionamento-11-e-nm-com-atributo-no-relacionamento)
   - [4.3 Autorrelacionamento e Papéis (Roles)](#43-autorrelacionamento-e-papéis-roles)
5. [Entidade Fraca, Relacionamento Identificador (`●`) e Chave Parcial (`◐`)](#5-entidade-fraca-relacionamento-identificador--e-chave-parcial-)
6. [Generalização e Especialização — O Triângulo do Heuser](#6-generalização-e-especialização--o-triângulo-do-heuser)
7. [Documentando Regras de Negócio com Notas](#7-documentando-regras-de-negócio-com-notas)
8. [Evitando Diagramas Híbridos: Heuser vs. Peter Chen + Linter do Neko Model](#8-evitando-diagramas-híbridos-heuser-vs-peter-chen--linter-do-neko-model)
9. [Fechando o Ciclo: Do Modelo Conceitual Completo ao Lógico e ao SQL](#9-fechando-o-ciclo-do-modelo-conceitual-completo-ao-lógico-e-ao-sql)

---

## 1. Os 3 Níveis de Modelagem e o Mini-Mundo "Empresa Neko"

Antes de escrever uma única linha de SQL, projetar um banco de dados passa por **3 etapas**:

```text
  1. MODELO CONCEITUAL (MER)      2. MODELO LÓGICO (RELACIONAL)      3. MODELO FÍSICO (SQL)
  ──────────────────────────      ─────────────────────────────      ──────────────────────
  Foco no NEGÓCIO                 Foco em TABELAS e CHAVES           Foco no SGBD real
  (entidades, relacionamentos)    (PK, FK, tipos de dados)           (PostgreSQL, MySQL, SQLite)

  [ Neko Model: chenER ]   ──⚡──▶  [ Neko Model: logicalER ]  ──🧾──▶  [ CREATE TABLE ... ]
```

Nesta apostila, vamos construir **um único mini-mundo** que cresce capítulo a capítulo: a **Empresa Neko** — onde precisamos cadastrar **Funcionários**, **Departamentos**, **Crachás**, **Projetos**, **Dependentes** e os **Tipos de Contrato** (Efetivo e Estagiário).

### Começando no Neko Model
1. Abra o **[Playground Online](https://ricardoteix.github.io/neko-model/)** (funciona direto no navegador, sem instalar nada).
2. Escolha **Modelo Conceitual** (por padrão, o Neko Model já inicia configurado na escola **Carlos Alberto Heuser**, com a diretiva `notacao heuser`).
3. Você pode modelar de **dois jeitos sincronizados em tempo real**:
   - **Pelo Mouse**: usando as ferramentas da coluna esquerda e o painel **Propriedades** à direita.
   - **Pelo Código (DSL)**: abrindo o painel lateral esquerdo de código (`chenER`).

---

## 2. Entidades e Atributos Básicos (`○` e `●`)

### O Conceito (Heuser)
- **Entidade** (`┌───┐`): representa um conjunto de objetos ou pessoas do mundo real sobre os quais queremos guardar informações (ex.: `Funcionario`). Pense nela como uma **ficha de cadastro**.
- **Atributo comum** (`──○`): uma propriedade que descreve cada ocorrência da entidade (ex.: `nome`, `email`, `data_admissao`). Na escola de Heuser, atributos são desenhados como **pequenas bolinhas vazias** ligadas por um traço.
- **Atributo identificador / Chave** (`──●`): o atributo cujo valor **nunca se repete** e identifica unicamente cada ocorrência da entidade (ex.: `matricula`). Na escola de Heuser, a chave é uma **bolinha preenchida (preta)**.

![Entidade Funcionario com atributos básicos no estilo Heuser](./assets/01-entidade-atributos-basicos.png)

> 🔗 **[▶ Abrir este diagrama no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgRnVuY2lvbmFyaW8gW3BvczogMzAwLCAyMTBdIHsKICBtYXRyaWN1bGEgY2hhdmUgW29mZnNldDogLTExNSwgLTU1XQogIG5vbWUgW29mZnNldDogMTE1LCAtNTVdCiAgZW1haWwgW29mZnNldDogMTE1LCA1NV0KICBkYXRhX2FkbWlzc2FvIFtvZmZzZXQ6IC0xMTUsIDU1XQp9Cg&output=SVG&download=false&filename=01-entidade-atributos-basicos)** *(clique em "Abrir no Editor" para editar)*

### Paralelo no Neko Model

- **🖱️ Pelo Mouse:**
  1. Clique na ferramenta **`▭ Entidade`** e clique no canvas.
  2. No painel direito (**Propriedades**), renomeie para `Funcionario`.
  3. Clique em **`+ Adicionar`** na lista de Atributos (ou use a ferramenta `⚬ Atributo` clicando sobre a entidade).
  4. No atributo `matricula`, marque a caixa **`Chave (🔑)`** — a bolinha ficará preenchida (`●`).
  5. Arraste cada bolinha livremente para organizar o visual.
- **⌨️ Pelo Código (`chenER`):**
```chenER
chenER
notacao heuser

entidade Funcionario {
  matricula chave
  nome
  email
  data_admissao
}
```

> [!WARNING]
> **Erro comum de iniciante:** usar `nome` como atributo identificador (`●`). Pessoas podem ter nomes iguais (homônimos)! Sempre escolha um identificador garantidamente único, como `matricula`, `cpf` ou `cod_depto`.

---

## 3. Atributos Avançados: Composto, Multivalorado e Derivado

Nem todo dado é um texto simples. Na **Empresa Neko**, um funcionário também tem:
1. **Endereço** — que pode ser quebrado em `rua`, `numero`, `cidade` e `cep` → **Atributo Composto** (bolinha pai conectada a sub-bolinhas).
2. **Telefones** — um funcionário pode cadastrar mais de um telefone (celular, residencial, corporativo) → **Atributo Multivalorado** (bolinha acompanhada da cardinalidade **`(1,n)`**).
3. **Idade** — não precisa ser digitada se já temos a data de nascimento; ela é **calculada** → **Atributo Derivado** (haste em **linha tracejada `╌╌○`**).

![Atributos composto, multivalorado e derivado na entidade Funcionario](./assets/02-atributos-avancados.png)

> 🔗 **[▶ Abrir este diagrama no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgRnVuY2lvbmFyaW8gW3BvczogMzQwLCAxNzBdIHsKICBtYXRyaWN1bGEgY2hhdmUgW29mZnNldDogLTEzNSwgLTU1XQogIHRlbGVmb25lcyBtdWx0aXZhbG9yYWRvIFtvZmZzZXQ6IDEzNSwgLTU1XQogIGlkYWRlIGRlcml2YWRvIFtvZmZzZXQ6IDE0NSwgNDVdCiAgZW5kZXJlY28gY29tcG9zdG8ocnVhIFtvZmZzZXQ6IC0xMzUsIDUwXSwgbnVtZXJvIFtvZmZzZXQ6IC01NSwgOTBdLCBjaWRhZGUgW29mZnNldDogNTUsIDkwXSwgY2VwIFtvZmZzZXQ6IDEzNSwgNTBdKSBbb2Zmc2V0OiAtMTUsIDk1XQp9Cg&output=SVG&download=false&filename=02-atributos-avancados)**

### Paralelo no Neko Model

- **Atributo Composto (`endereco`):**
  - **Mouse:** selecione `endereco` (ou na lista de atributos de `Funcionario`), marque **`Composto (⑂)`** e clique em **`+ Sub-atributo`** para adicionar `rua`, `numero`, `cidade`, `cep` — ou clique sobre `endereco` usando a ferramenta `⚬ Atributo`! Você pode arrastar cada sub-atributo individualmente no canvas.
  - **DSL:** `endereco composto(rua, numero, cidade, cep)`
- **Atributo Multivalorado (`telefones`):**
  - **Mouse:** selecione `telefones` e marque **`Multivalorado (◯)`** → o Neko Model exibe automaticamente `(1,n)`.
  - **DSL:** `telefones multivalorado`
- **Atributo Derivado (`idade`):**
  - **Mouse:** selecione `idade` e marque **`Derivado (╌)`** → a haste fica tracejada (`╌╌○`).
  - **DSL:** `idade derivado`

```chenER
chenER
notacao heuser

entidade Funcionario {
  matricula chave
  telefones multivalorado
  idade derivado
  endereco composto(rua, numero, cidade, cep)
}
```

---

## 4. Relacionamentos e Cardinalidade `(min, max)` — A Regra de Ouro do Heuser

Um banco de dados só ganha vida quando as entidades se **relacionam**. Na notação de Heuser:
- Um **Relacionamento** é representado por um **losango (`◇`)**, geralmente nomeado com um verbo (`Alocado`, `Utiliza`, `TrabalhaEm`, `Possui`).
- Em cada linha simples (`--`) que liga o losango a uma entidade, escrevemos um par **`(mínimo, máximo)`**:
  - **`0`** no mínimo = participação **opcional** ("pode não ter nenhum").
  - **`1`** no mínimo = participação **obrigatória** ("tem que ter pelo menos um").
  - **`1`** no máximo = no máximo **um**.
  - **`N`** no máximo = **vários** (ilimitado).

> [!IMPORTANT]
> **A Regra de Ouro (*Look-Across* de Heuser / brModelo):**
> Para ler uma cardinalidade em voz alta, comece por uma entidade, atravesse o losango e **leia o par `(min, max)` que está do OUTRO lado** (junto à entidade de destino)!

### 4.1 Relacionamento 1:N (`Departamento` ↔ `Funcionario`)

Regra da Empresa Neko: *"Um departamento pode ter **0 ou vários** funcionários alocados, e cada funcionário está alocado em **exatamente 1** departamento."*

![Relacionamento 1:N entre Departamento e Funcionario](./assets/03-relacionamento-1n.png)

> 🔗 **[▶ Abrir este diagrama no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgRGVwYXJ0YW1lbnRvIFtwb3M6IDE4MCwgMjAwXSB7CiAgY29kX2RlcHRvIGNoYXZlIFtvZmZzZXQ6IC0yMCwgLTg1XQogIG5vbWVfZGVwdG8gW29mZnNldDogLTIwLCA4NV0KfQoKcmVsYWNpb25hbWVudG8gQWxvY2FkbyBbcG9zOiA0MzAsIDIwMF0KCmVudGlkYWRlIEZ1bmNpb25hcmlvIFtwb3M6IDY4MCwgMjAwXSB7CiAgbWF0cmljdWxhIGNoYXZlIFtvZmZzZXQ6IDIwLCAtODVdCiAgbm9tZSBbb2Zmc2V0OiAyMCwgODVdCn0KCkRlcGFydGFtZW50byAtLSBBbG9jYWRvIDogKDEsMSkKQWxvY2FkbyAtLSBGdW5jaW9uYXJpbyA6ICgwLE4pCg&output=SVG&download=false&filename=03-relacionamento-1n)**

**Lendo em voz alta (*look-across*):**
- 1 `Departamento` → *Alocado* → **`(0,N)`** `Funcionario`s *(por isso `(0,N)` fica ao lado de `Funcionario`)*.
- 1 `Funcionario` → *Alocado* → **`(1,1)`** `Departamento` *(por isso `(1,1)` fica ao lado de `Departamento`)*.

**No Neko Model:**
- **Mouse:** crie `Departamento`, `Alocado` (`◇ Relacionamento`) e `Funcionario`. Passe o mouse sobre a borda de `Departamento`, arraste da bolinha de conexão até `Alocado` (e de `Alocado` até `Funcionario`). Clique em cada linha e use os botões rápidos **`(1,1)`** e **`(0,N)`** no painel lateral.
- **DSL:**
```chenER
Departamento -- Alocado : (1,1)
Alocado -- Funcionario : (0,N)
```

---

### 4.2 Relacionamento 1:1 e N:M com Atributo no Relacionamento

Agora evoluímos a **Empresa Neko** com dois casos muito frequentes:
- **1:1 (`Cracha` ↔ `Funcionario`):** cada funcionário utiliza exatamente 1 crachá `(1,1)` e cada crachá pertence a exatamente 1 funcionário `(1,1)`.
- **N:M (`Funcionario` ↔ `Projeto`):** um funcionário pode trabalhar em 0 ou vários projetos `(0,N)` e um projeto precisa de 1 ou vários funcionários `(1,N)`.
- **Atributo de Relacionamento (`horas_semana`):** quantas horas um funcionário dedica *àquele projeto específico*? Não é um atributo só do funcionário nem só do projeto — pertence ao relacionamento **`TrabalhaEm`**!

![Relacionamentos 1:1 e N:M com atributo horas_semana em TrabalhaEm](./assets/04-relacionamento-11-nm.png)

> 🔗 **[▶ Abrir este diagrama no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgQ3JhY2hhIFtwb3M6IDE2MCwgMTUwXSB7CiAgbnVtX2NyYWNoYSBjaGF2ZSBbb2Zmc2V0OiAwLCAtODBdCn0KCnJlbGFjaW9uYW1lbnRvIFV0aWxpemEgW3BvczogMzgwLCAxNTBdCgplbnRpZGFkZSBGdW5jaW9uYXJpbyBbcG9zOiA2MDAsIDE1MF0gewogIG1hdHJpY3VsYSBjaGF2ZSBbb2Zmc2V0OiAyMCwgLTgwXQogIG5vbWUgW29mZnNldDogMTMwLCAwXQp9CgpyZWxhY2lvbmFtZW50byBUcmFiYWxoYUVtIFtwb3M6IDYwMCwgMzQwXSB7CiAgaG9yYXNfc2VtYW5hIFtvZmZzZXQ6IDExMCwgMF0KfQoKZW50aWRhZGUgUHJvamV0byBbcG9zOiAzMjAsIDM0MF0gewogIGNvZF9wcm9qZXRvIGNoYXZlIFtvZmZzZXQ6IC0xMTUsIC00NV0KICB0aXR1bG8gW29mZnNldDogLTExNSwgNDVdCn0KCkNyYWNoYSAtLSBVdGlsaXphIDogKDEsMSkKVXRpbGl6YSAtLSBGdW5jaW9uYXJpbyA6ICgxLDEpCkZ1bmNpb25hcmlvIC0tIFRyYWJhbGhhRW0gOiAoMCxOKQpUcmFiYWxoYUVtIC0tIFByb2pldG8gOiAoMSxOKQo&output=SVG&download=false&filename=04-relacionamento-11-nm)**

**No Neko Model:**
- **Mouse:** clique no losango `TrabalhaEm` e adicione o atributo `horas_semana` direto na lista **Atributos** do inspetor do relacionamento (ou clique sobre o losango com a ferramenta `⚬ Atributo`).
- **DSL:**
```chenER
relacionamento TrabalhaEm {
  horas_semana
}

Cracha -- Utiliza : (1,1)
Utiliza -- Funcionario : (1,1)
Funcionario -- TrabalhaEm : (0,N)
TrabalhaEm -- Projeto : (1,N)
```

---

### 4.3 Autorrelacionamento e Papéis (Roles)

E quando uma entidade se relaciona **com ela mesma**? Na Empresa Neko, um `Funcionario` (no papel de **`supervisor`**) pode supervisionar de `0` a `N` outros `Funcionario`s (no papel de **`supervisionado`**), e cada funcionário tem `0` ou `1` supervisor (o diretor-geral não tem supervisor!).

Como as duas pontas chegam na mesma entidade, usamos **Papéis (Roles)** para deixar inequívoco quem é quem:

![Autorrelacionamento Supervisiona com papéis supervisor e supervisionado](./assets/05-autorrelacionamento-papeis.png)

> 🔗 **[▶ Abrir este diagrama no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgRnVuY2lvbmFyaW8gW3BvczogMjIwLCAyMTBdIHsKICBtYXRyaWN1bGEgY2hhdmUgW29mZnNldDogLTExMCwgLTU1XQogIG5vbWUgW29mZnNldDogLTExMCwgNTVdCn0KCnJlbGFjaW9uYW1lbnRvIFN1cGVydmlzaW9uYSBbcG9zOiA1MzAsIDIxMF0KCkZ1bmNpb25hcmlvIC0tIFN1cGVydmlzaW9uYSA6ICgwLDEpICJzdXBlcnZpc29yIiBbb2Zmc2V0OiAwLCAxMF0KU3VwZXJ2aXNpb25hIC0tIEZ1bmNpb25hcmlvIDogKDAsTikgInN1cGVydmlzaW9uYWRvIiBbb2Zmc2V0OiAwLCAtMTBdCg&output=SVG&download=false&filename=05-autorrelacionamento-papeis)**

**No Neko Model:**
- **Mouse:** clique na linha da ligação → no painel direito, escolha a cardinalidade `(0,1)` ou `(0,N)` e digite o papel no campo dedicado **`Papel / Role (opcional)`** (separado da cardinalidade!).
- **DSL:**
```chenER
Funcionario -- Supervisiona : (0,1) "supervisor"
Supervisiona -- Funcionario : (0,N) "supervisionado"
```

---

## 5. Entidade Fraca, Relacionamento Identificador (`●`) e Chave Parcial (`◐`)

Na Empresa Neko, queremos cadastrar os **Dependentes** de cada funcionário (filhos, cônjuge) para o plano de saúde. Repare em duas coisas importantes:
1. Um `Dependente` **não existe sozinho no sistema** — se o funcionário sair da empresa, seus dependentes não fazem sentido sem ele.
2. O dependente é numerado como `sequencial = 1, 2, 3...` *para cada funcionário*. Então `sequencial` sozinho se repete entre funcionários diferentes! Para identificar um dependente de forma única, precisamos juntar **`matricula` (do Funcionário) + `sequencial` (do Dependente)**.

É exatamente para isso que existem três conceitos ligados entre si no Heuser:
- **Entidade Fraca (`Dependente`):** entidade que depende de outra ("dona") para existir e ser identificada. No Heuser, **não usa retângulo duplo** (isso é de Peter Chen).
- **Relacionamento Identificador (`Possui`):** o relacionamento pelo qual a entidade fraca herda a chave da entidade dona. No Heuser, é sinalizado pela **bola preta (`●`)** na linha ligada à entidade fraca!
- **Chave Parcial (`sequencial`):** o atributo que diferencia os dependentes *de um mesmo funcionário*. No Heuser, aparece como **meia bola preenchida (`◐`)**.

![Entidade Fraca Dependente com marcador identificador e chave parcial sequencial](./assets/06-entidade-fraca-dependente.png)

> 🔗 **[▶ Abrir este diagrama no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgRnVuY2lvbmFyaW8gW3BvczogMTkwLCAyMTBdIHsKICBtYXRyaWN1bGEgY2hhdmUgW29mZnNldDogLTExMCwgLTU1XQogIG5vbWUgW29mZnNldDogLTExMCwgNTVdCn0KCnJlbGFjaW9uYW1lbnRvX2lkZW50aWZpY2Fkb3IgUG9zc3VpIFtwb3M6IDQ0MCwgMjEwXQoKZW50aWRhZGVfZnJhY2EgRGVwZW5kZW50ZSBbcG9zOiA3MDAsIDIxMF0gewogIHNlcXVlbmNpYWwgY2hhdmVfcGFyY2lhbCBbb2Zmc2V0OiAxMTAsIC02MF0KICBub21lX2RlcGVuZGVudGUgW29mZnNldDogMTEwLCAwXQogIHBhcmVudGVzY28gW29mZnNldDogMTEwLCA2MF0KfQoKRnVuY2lvbmFyaW8gLS0gUG9zc3VpIDogKDEsMSkKUG9zc3VpIC0tIERlcGVuZGVudGUgOiAoMCxOKQo&output=SVG&download=false&filename=06-entidade-fraca-dependente)**

### Paralelo no Neko Model

- **🖱️ Pelo Mouse:**
  1. Clique em `Dependente` → no painel direito, marque **`Entidade Fraca`**.
  2. Clique no losango `Possui` → marque **`Relacionamento Identificador`** (a bola preta `●` aparece automaticamente na linha de `Dependente`).
  3. Clique no atributo `sequencial` (ou na lista de atributos de `Dependente`) → marque **`Chave Parcial (🗝️)`** (surge a meia bola `◐`).
- **⌨️ Pelo Código (`chenER`):**
```chenER
relacionamento_identificador Possui

entidade_fraca Dependente {
  sequencial chave_parcial
  nome_dependente
  parentesco
}

Funcionario -- Possui : (1,1)
Possui -- Dependente : (0,N)
```

> [!TIP]
> Repare na cardinalidade do lado da entidade dona (`Funcionario`): numa entidade fraca, ela será sempre **`(1,1)`** — todo dependente pertence obrigatoriamente a **1 e somente 1** funcionário!

---

## 6. Generalização e Especialização — O Triângulo do Heuser

Na Empresa Neko, **todos** os funcionários têm `matricula` e `nome`, mas:
- Funcionários **Efetivos** possuem `salario_base` e `plano_saude`.
- **Estagiários** possuem `bolsa_auxilio` e `semestre`.

Em vez de criar dezenas de campos vazios (`NULL`) numa única entidade, usamos **Especialização / Generalização**: as subclasses **herdam automaticamente** todos os atributos (inclusive a chave `matricula`!) e relacionamentos da superclasse `Funcionario`.

Na escola de Carlos Alberto Heuser, a especialização é um **triângulo (`△`)** apontando para a superclasse com **duas letras** dentro:
1. **Participação (1ª letra):**
   - **`t` (total):** *toda* ocorrência da superclasse **precisa** pertencer a pelo menos uma subclasse.
   - **`p` (parcial):** uma ocorrência da superclasse **pode existir** sem pertencer a nenhuma subclasse.
2. **Disjunção (2ª letra):**
   - **`e` (exclusiva / disjunta):** uma ocorrência só pode estar em **no máximo uma** subclasse por vez.
   - **`c` (compartilhada / sobreposta):** uma ocorrência pode pertencer a **várias subclasses ao mesmo tempo**.

### Exemplo A — Total e Exclusiva `(t, e)`
Na Empresa Neko, todo funcionário é **ou** `Efetivo` **ou** `Estagiario` (nunca os dois ao mesmo tempo, e não existe um terceiro tipo):

![Especialização Total e Exclusiva (t, e) de Funcionario em Efetivo e Estagiario](./assets/07-especializacao-te-heuser.png)

> 🔗 **[▶ Abrir este diagrama no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgRnVuY2lvbmFyaW8gW3BvczogMzgwLCAxMjBdIHsKICBtYXRyaWN1bGEgY2hhdmUgW29mZnNldDogLTEyNSwgLTMwXQogIG5vbWUgW29mZnNldDogMTI1LCAtMzBdCn0KCmVzcGVjaWFsaXphY2FvIFRpcG9Db250cmF0byBbcG9zOiAzODAsIDI2MF0gewogIHRpcG86IGRpc2p1bnRhCiAgcGFydGljaXBhY2FvOiB0b3RhbAogIHN1cGVyY2xhc3NlOiBGdW5jaW9uYXJpbwogIHN1YmNsYXNzZXM6IEVmZXRpdm8sIEVzdGFnaWFyaW8KfQoKZW50aWRhZGUgRWZldGl2byBbcG9zOiAyMDAsIDQxMF0gewogIHNhbGFyaW9fYmFzZSBbb2Zmc2V0OiAtMTEwLCA0NV0KICBwbGFub19zYXVkZSBbb2Zmc2V0OiA4MCwgNzVdCn0KCmVudGlkYWRlIEVzdGFnaWFyaW8gW3BvczogNTYwLCA0MTBdIHsKICBib2xzYV9hdXhpbGlvIFtvZmZzZXQ6IDExMCwgNDVdCiAgc2VtZXN0cmUgW29mZnNldDogLTgwLCA3NV0KfQo&output=SVG&download=false&filename=07-especializacao-te-heuser)**

### Exemplo B — Parcial e Compartilhada `(p, c)`
Para comparar: se cadastrarmos `Pessoa` na empresa, uma mesma pessoa pode ser **`Cliente` e `Fornecedor` ao mesmo tempo** (compartilhada `c`), e também pode haver pessoas cadastradas que ainda não são nem cliente nem fornecedor (parcial `p`):

![Especialização Parcial e Compartilhada (p, c) de Pessoa em Cliente e Fornecedor](./assets/08-especializacao-pc-heuser.png)

> 🔗 **[▶ Abrir este diagrama no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgUGVzc29hIFtwb3M6IDM4MCwgMTIwXSB7CiAgY3BmX2NucGogY2hhdmUgW29mZnNldDogLTEyNSwgLTMwXQogIG5vbWUgW29mZnNldDogMTI1LCAtMzBdCn0KCmVzcGVjaWFsaXphY2FvIFBhcGVsQ29tZXJjaWFsIFtwb3M6IDM4MCwgMjYwXSB7CiAgdGlwbzogc29icmVwb3N0YQogIHBhcnRpY2lwYWNhbzogcGFyY2lhbAogIHN1cGVyY2xhc3NlOiBQZXNzb2EKICBzdWJjbGFzc2VzOiBDbGllbnRlLCBGb3JuZWNlZG9yCn0KCmVudGlkYWRlIENsaWVudGUgW3BvczogMjAwLCA0MTBdIHsKICBsaW1pdGVfY3JlZGl0byBbb2Zmc2V0OiAtMTEwLCA1MF0KfQoKZW50aWRhZGUgRm9ybmVjZWRvciBbcG9zOiA1NjAsIDQxMF0gewogIHByYXpvX2VudHJlZ2EgW29mZnNldDogMTEwLCA1MF0KfQo&output=SVG&download=false&filename=08-especializacao-pc-heuser)**

**No Neko Model:**
- **Mouse:** clique em **`△ Especialização`**, posicione o triângulo entre a superclasse e as subclasses, e no painel lateral escolha **Restrição de Disjunção** (`Disjunta` = `e` / `Sobreposta` = `c`), **Participação** (`Total` = `t` / `Parcial` = `p`), **Superclasse** e **Subclasses**.
- **DSL:**
```chenER
especializacao TipoContrato {
  tipo: disjunta            // disjunta -> (e) | sobreposta -> (c)
  participacao: total       // total -> (t)    | parcial -> (p)
  superclasse: Funcionario
  subclasses: Efetivo, Estagiario
}
```

> [!WARNING]
> **Erro comum de iniciante:** repetir a chave primária (`matricula chave`) dentro das subclasses `Efetivo` e `Estagiario`. No modelo conceitual, subclasses **já herdam** a chave da superclasse — nunca redigite atributos herdados!

---

## 7. Documentando Regras de Negócio com Notas

Nem toda regra de negócio cabe nos símbolos do diagrama (por exemplo: *"O orçamento de um projeto deve ser maior que zero e aprovado pela diretoria"*). Para deixar seu modelo claro para colegas, professores e desenvolvedores, use **Notas** ligadas por linhas pontilhadas:

![Notas de regras de negócio ligadas a Projeto e Entrega](./assets/09-notas-regras-negocio.png)

> 🔗 **[▶ Abrir este diagrama no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgUHJvamV0byBbcG9zOiAyMjAsIDIyMF0gewogIGNvZF9wcm9qZXRvIGNoYXZlIFtvZmZzZXQ6IC0xMTAsIC00NV0KICBvcmNhbWVudG8gW29mZnNldDogLTExMCwgNDVdCn0KCnJlbGFjaW9uYW1lbnRvX2lkZW50aWZpY2Fkb3IgUG9zc3VpIFtwb3M6IDQ2MCwgMjIwXQoKZW50aWRhZGVfZnJhY2EgRW50cmVnYSBbcG9zOiA3MDAsIDIyMF0gewogIG51bWVyb19mYXNlIGNoYXZlX3BhcmNpYWwgW29mZnNldDogMTE1LCAtNDVdCiAgZGF0YV9wcmV2aXN0YSBbb2Zmc2V0OiAxMTUsIDQ1XQp9CgpQcm9qZXRvIC0tIFBvc3N1aSA6ICgxLDEpClBvc3N1aSAtLSBFbnRyZWdhIDogKDEsTikKCm5vdGEgUmVncmFPcmNhbWVudG8gIlJlZ3JhIGRlIG5lZ8OzY2lvOlxuT3LDp2FtZW50byBkZXZlIHNlciA-IDBcbmUgYXByb3ZhZG8gcGVsYSBkaXJldG9yaWEiIFtwb3M6IDIyMCwgODAsIGZpbGw6ICNmZWY5YzNdCm5vdGEgUmVncmFFbnRyZWdhICJUb2RhIGVudHJlZ2EgcGVydGVuY2UgYVxudW0gw7puaWNvIHByb2pldG8gYXRpdm8iIFtwb3M6IDcwMCwgODAsIGZpbGw6ICNkYmVhZmVdCgpSZWdyYU9yY2FtZW50byAtLSBQcm9qZXRvClJlZ3JhRW50cmVnYSAtLSBFbnRyZWdhCg&output=SVG&download=false&filename=09-notas-regras-negocio)**

- **Mouse:** clique em **`📝 Nota`**, edite o texto e a cor pastel no painel direito e arraste da porta da nota até a entidade.
- **Bônus:** ao converter para o Modelo Lógico, suas notas são **preservadas automaticamente** (e ignoradas no SQL!).

---

## 8. Evitando Diagramas Híbridos: Heuser vs. Peter Chen + Linter do Neko Model

Um erro muito comum em provas e trabalhos é **misturar símbolos de duas escolas no mesmo diagrama** — por exemplo, desenhar **linha dupla (`==`)** de Peter Chen junto com **`(0,N)`** de Heuser (o que gera até contradição lógica: `==` diz obrigatório, enquanto `0` diz opcional!).

Veja abaixo **exatamente o mesmo modelo** da Empresa Neko renderizado nas duas escolas formais do Neko Model:

| Escola Carlos Alberto Heuser (`notacao heuser`) | Escola Peter Chen / Elmasri (`notacao chen`) |
| :---: | :---: |
| ![Comparativo na escola Heuser](./assets/10a-comparativo-heuser.png) | ![Comparativo na escola Peter Chen](./assets/10b-comparativo-chen.png) |
| [▶ Abrir versão Heuser](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgRnVuY2lvbmFyaW8gW3BvczogMjQwLCAxNjBdIHsKICBtYXRyaWN1bGEgY2hhdmUgW29mZnNldDogLTEyMCwgLTQ1XQogIG5vbWUgW29mZnNldDogLTEyMCwgNDVdCiAgdGVsZWZvbmVzIG11bHRpdmFsb3JhZG8gW29mZnNldDogMCwgLTkwXQp9CgpyZWxhY2lvbmFtZW50b19pZGVudGlmaWNhZG9yIFBvc3N1aSBbcG9zOiA0OTAsIDE2MF0KCmVudGlkYWRlX2ZyYWNhIERlcGVuZGVudGUgW3BvczogNzQwLCAxNjBdIHsKICBzZXF1ZW5jaWFsIGNoYXZlX3BhcmNpYWwgW29mZnNldDogMTEwLCAtNDVdCiAgbm9tZV9kZXBlbmRlbnRlIFtvZmZzZXQ6IDExMCwgNDVdCn0KCkZ1bmNpb25hcmlvIC0tIFBvc3N1aSA6ICgxLDEpClBvc3N1aSAtLSBEZXBlbmRlbnRlIDogKDAsTikKCmVzcGVjaWFsaXphY2FvIFRpcG9Db250cmF0byBbcG9zOiAyNDAsIDMxMF0gewogIHRpcG86IGRpc2p1bnRhCiAgcGFydGljaXBhY2FvOiB0b3RhbAogIHN1cGVyY2xhc3NlOiBGdW5jaW9uYXJpbwogIHN1YmNsYXNzZXM6IEVmZXRpdm8sIEVzdGFnaWFyaW8KfQoKZW50aWRhZGUgRWZldGl2byBbcG9zOiAxMzAsIDQ0MF0gewogIHNhbGFyaW9fYmFzZSBbb2Zmc2V0OiAtOTUsIDU1XQp9CgplbnRpZGFkZSBFc3RhZ2lhcmlvIFtwb3M6IDM1MCwgNDQwXSB7CiAgYm9sc2FfYXV4aWxpbyBbb2Zmc2V0OiA5NSwgNTVdCn0K&output=SVG&download=false&filename=10a-comparativo-heuser) | [▶ Abrir versão Chen](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRoZW1lIGRlZmF1bHQKbm90YXRpb24gY2hlbgphdHRyaWJ1dGVfbGF5b3V0IG1hbnVhbAoKZW50aXR5IEZ1bmNpb25hcmlvIFtwb3M6IDI0MCwgMTYwXSB7CiAgbWF0cmljdWxhIGtleSBbb2Zmc2V0OiAtMTIwLCAtNDVdCiAgbm9tZSBbb2Zmc2V0OiAtMTIwLCA0NV0KICB0ZWxlZm9uZXMgbXVsdGl2YWx1ZWQgW29mZnNldDogMCwgLTkwXQp9CndlYWtfZW50aXR5IERlcGVuZGVudGUgW3BvczogNzQwLCAxNjBdIHsKICBzZXF1ZW5jaWFsIHdlYWtfa2V5IFtvZmZzZXQ6IDExMCwgLTQ1XQogIG5vbWVfZGVwZW5kZW50ZSBbb2Zmc2V0OiAxMTAsIDQ1XQp9CmVudGl0eSBFZmV0aXZvIFtwb3M6IDEzMCwgNDQwXSB7CiAgc2FsYXJpb19iYXNlIFtvZmZzZXQ6IC05NSwgNTVdCn0KZW50aXR5IEVzdGFnaWFyaW8gW3BvczogMzUwLCA0NDBdIHsKICBib2xzYV9hdXhpbGlvIFtvZmZzZXQ6IDk1LCA1NV0KfQoKaWRlbnRpZnlpbmdfcmVsYXRpb25zaGlwIFBvc3N1aSBbcG9zOiA0OTAsIDE2MF0KCnNwZWNpYWxpemF0aW9uIFRpcG9Db250cmF0byBbcG9zOiAyNDAsIDMxMF0gewogIHR5cGU6IGRpc2pvaW50CiAgcGFydGljaXBhdGlvbjogdG90YWwKICBzdXBlcmNsYXNzOiBGdW5jaW9uYXJpbwogIHN1YmNsYXNzZXM6IEVmZXRpdm8sIEVzdGFnaWFyaW8KfQoKRnVuY2lvbmFyaW8gLS0gUG9zc3VpIDogMQpQb3NzdWkgPT0gRGVwZW5kZW50ZSA6IE4K&output=SVG&download=false&filename=10b-comparativo-chen) |

### O que observar na comparação (e como o Neko Model protege você)
1. **A posição de `1` e `N` NÃO inverte!** Em ambos, `1` fica junto a `Funcionario` e `N` junto a `Dependente`. O que muda de lado é a obrigatoriedade: no Heuser, o mínimo `1` está em `(1,1)` junto a `Funcionario`; no Chen, vira a **linha dupla (`==`)** colada em `Dependente`.
2. **Atributos:** bolinhas (`●`, `○`, `◐`, `(1,n)`) no Heuser vs. elipses (sublinhada, dupla, tracejada) no Chen.
3. **Entidade Fraca:** borda simples + bola preta (`●`) no Heuser vs. retângulo duplo + losango duplo no Chen.
4. **Especialização:** triângulo `(t, e)` no Heuser vs. círculo `d` + linha dupla + arcos `⊂` no Chen.
5. **🛡️ Linter Semântico em Tempo Real:** se você colar ou digitar código híbrido no editor (ex.: `Cliente == Possui : 1` em um diagrama `notacao heuser`), o badge no canto superior direito do canvas muda para vermelho (`✕ N erros de notação`), destaca a ligação divergente e oferece um botão **`Corrigir`** / **`Normalizar tudo`** em 1 clique!
6. **🔄 Conversão Segura entre Escolas:** se precisar entregar o mesmo trabalho em Peter Chen, clique no fundo vazio do canvas (**Propriedades do Canvas**), mude **Escola Conceitual** → um **modal de confirmação** mostra exatamente o que será convertido (e `Ctrl+Z` desfaz a qualquer momento).

---

## 9. Fechando o Ciclo: Do Modelo Conceitual Completo ao Lógico e ao SQL

Agora juntamos **todas as peças** que aprendemos nos capítulos 2 a 7 no diagrama conceitual completo da **Empresa Neko**!

### Passo 1 — Modelo Conceitual Completo (Escola Heuser)

![Diagrama Conceitual completo do mini-mundo Empresa Neko](./assets/11-mini-mundo-completo-heuser.png)

> 🔗 **[▶ Abrir o Mini-Mundo Completo no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=Y2hlbkVSCnRlbWEgZGVmYXVsdApub3RhY2FvIGhldXNlcgpsYXlvdXRfYXRyaWJ1dG9zIG1hbnVhbAoKZW50aWRhZGUgRGVwYXJ0YW1lbnRvIFtwb3M6IDE3MCwgMjYwXSB7CiAgY29kX2RlcHRvIGNoYXZlIFtvZmZzZXQ6IC0xMDUsIC01NV0KICBub21lX2RlcHRvIFtvZmZzZXQ6IC0xMDUsIDU1XQp9CgpyZWxhY2lvbmFtZW50byBBbG9jYWRvIFtwb3M6IDM5MCwgMjYwXQoKZW50aWRhZGUgRnVuY2lvbmFyaW8gW3BvczogNjMwLCAyNjBdIHsKICBtYXRyaWN1bGEgY2hhdmUgW29mZnNldDogLTEwNSwgLTk1XQogIG5vbWUgW29mZnNldDogMTUsIC0xMDVdCiAgdGVsZWZvbmVzIG11bHRpdmFsb3JhZG8gW29mZnNldDogMTIwLCAtOTVdCiAgZW5kZXJlY28gY29tcG9zdG8ocnVhIFtvZmZzZXQ6IC04NSwgLTQ1XSwgY2lkYWRlIFtvZmZzZXQ6IDg1LCAtNDVdKSBbb2Zmc2V0OiAtMTUsIC0xNzVdCn0KCnJlbGFjaW9uYW1lbnRvIFRyYWJhbGhhRW0gW3BvczogNjMwLCA0NjBdIHsKICBob3Jhc19zZW1hbmEgW29mZnNldDogMTEwLCAwXQp9CgplbnRpZGFkZSBQcm9qZXRvIFtwb3M6IDM1MCwgNDYwXSB7CiAgY29kX3Byb2pldG8gY2hhdmUgW29mZnNldDogLTExNSwgLTQ1XQogIHRpdHVsbyBbb2Zmc2V0OiAtMTE1LCA0NV0KfQoKcmVsYWNpb25hbWVudG9faWRlbnRpZmljYWRvciBQb3NzdWkgW3BvczogODkwLCAyNjBdCgplbnRpZGFkZV9mcmFjYSBEZXBlbmRlbnRlIFtwb3M6IDExNTAsIDI2MF0gewogIHNlcXVlbmNpYWwgY2hhdmVfcGFyY2lhbCBbb2Zmc2V0OiAxMTAsIC01NV0KICBub21lX2RlcGVuZGVudGUgW29mZnNldDogMTEwLCAwXQogIHBhcmVudGVzY28gW29mZnNldDogMTEwLCA1NV0KfQoKZXNwZWNpYWxpemFjYW8gVGlwb0NvbnRyYXRvIFtwb3M6IDk2MCwgNDUwXSB7CiAgdGlwbzogZGlzanVudGEKICBwYXJ0aWNpcGFjYW86IHRvdGFsCiAgc3VwZXJjbGFzc2U6IEZ1bmNpb25hcmlvCiAgc3ViY2xhc3NlczogRWZldGl2bywgRXN0YWdpYXJpbwp9CgplbnRpZGFkZSBFZmV0aXZvIFtwb3M6IDgyMCwgNTkwXSB7CiAgc2FsYXJpb19iYXNlIFtvZmZzZXQ6IC05NSwgNTVdCn0KCmVudGlkYWRlIEVzdGFnaWFyaW8gW3BvczogMTEwMCwgNTkwXSB7CiAgYm9sc2FfYXV4aWxpbyBbb2Zmc2V0OiA5NSwgNTVdCn0KCkRlcGFydGFtZW50byAtLSBBbG9jYWRvIDogKDEsMSkKQWxvY2FkbyAtLSBGdW5jaW9uYXJpbyA6ICgwLE4pCkZ1bmNpb25hcmlvIC0tIFRyYWJhbGhhRW0gOiAoMCxOKQpUcmFiYWxoYUVtIC0tIFByb2pldG8gOiAoMSxOKQpGdW5jaW9uYXJpbyAtLSBQb3NzdWkgOiAoMSwxKQpQb3NzdWkgLS0gRGVwZW5kZW50ZSA6ICgwLE4pCgpub3RhIFJlZ3JhRW1wcmVzYSAiTWluaS1tdW5kbyBFbXByZXNhIE5la286XG5Qcm9udG8gcGFyYSBnZXJhciBMw7NnaWNvIGUgU1FMISIgW3BvczogMTE1MCwgMTEwLCBmaWxsOiAjZmVmOWMzXQpSZWdyYUVtcHJlc2EgLS0gRGVwZW5kZW50ZQo&output=SVG&download=false&filename=11-mini-mundo-completo-heuser)**

---

### Passo 2 — Clicando em `⚡ Gerar Lógico` no Neko Model

Ao clicar em **`⚡ Gerar Lógico`** no topo do Playground (com a estratégia padrão *Superclasse + Subclasses*), o Neko Model aplica automaticamente as regras de transformação de Heuser / Elmasri e gera o **Diagrama Lógico Relacional**:

![Diagrama Lógico Relacional gerado automaticamente pelo Neko Model](./assets/12-mini-mundo-logico-relacional.png)

> 🔗 **[▶ Abrir este Modelo Lógico no Neko Model](https://ricardoteix.github.io/neko-model/#/convert?in=bG9naWNhbEVSCm5vdGF0aW9uIGJvdGgKZGlhbGVjdCBwb3N0Z3Jlc3FsCgp0YWJsZSBEZXBhcnRhbWVudG8gW3BvczogMTIwLCAzMTBdIHsKICBjb2RfZGVwdG86IGludCBbcGssIG5vdCBudWxsXQogIG5vbWVfZGVwdG86IHZhcmNoYXIoMTAwKQp9Cgp0YWJsZSBGdW5jaW9uYXJpbyBbcG9zOiA2MDAsIDMxMF0gewogIG1hdHJpY3VsYTogaW50IFtwaywgbm90IG51bGxdCiAgbm9tZTogdmFyY2hhcigxMDApCiAgZW5kZXJlY29fcnVhOiB2YXJjaGFyKDEwMCkKICBlbmRlcmVjb19jaWRhZGU6IGludAogIGNvZF9kZXB0b19kZXBhcnRhbWVudG86IGludCBbZmsgLT4gRGVwYXJ0YW1lbnRvLmNvZF9kZXB0bywgbm90IG51bGxdCn0KCnRhYmxlIFByb2pldG8gW3BvczogMTIwLCA1ODBdIHsKICBjb2RfcHJvamV0bzogaW50IFtwaywgbm90IG51bGxdCiAgdGl0dWxvOiB2YXJjaGFyKDEwMCkKfQoKdGFibGUgRGVwZW5kZW50ZSBbcG9zOiAxMTIwLCAxMjBdIHsKICBtYXRyaWN1bGFfZnVuY2lvbmFyaW86IGludCBbcGssIGZrIC0-IEZ1bmNpb25hcmlvLm1hdHJpY3VsYSwgbm90IG51bGxdCiAgc2VxdWVuY2lhbDogaW50IFtwaywgbm90IG51bGxdCiAgbm9tZV9kZXBlbmRlbnRlOiB2YXJjaGFyKDEwMCkKICBwYXJlbnRlc2NvOiB2YXJjaGFyKDEwMCkKfQoKdGFibGUgRWZldGl2byBbcG9zOiAxMTIwLCAzMjBdIHsKICBtYXRyaWN1bGE6IGludCBbcGssIGZrIC0-IEZ1bmNpb25hcmlvLm1hdHJpY3VsYSwgbm90IG51bGxdCiAgc2FsYXJpb19iYXNlOiBkZWNpbWFsKDEwLDIpCn0KCnRhYmxlIEVzdGFnaWFyaW8gW3BvczogMTEyMCwgNDkwXSB7CiAgbWF0cmljdWxhOiBpbnQgW3BrLCBmayAtPiBGdW5jaW9uYXJpby5tYXRyaWN1bGEsIG5vdCBudWxsXQogIGJvbHNhX2F1eGlsaW86IHZhcmNoYXIoMTAwKQp9Cgp0YWJsZSBUcmFiYWxoYUVtIFtwb3M6IDYwMCwgNTgwXSB7CiAgbWF0cmljdWxhX2Z1bmNpb25hcmlvOiBpbnQgW3BrLCBmayAtPiBGdW5jaW9uYXJpby5tYXRyaWN1bGEsIG5vdCBudWxsXQogIGNvZF9wcm9qZXRvOiBpbnQgW3BrLCBmayAtPiBQcm9qZXRvLmNvZF9wcm9qZXRvLCBub3QgbnVsbF0KICBob3Jhc19zZW1hbmE6IHZhcmNoYXIoMTAwKQp9Cgp0YWJsZSBGdW5jaW9uYXJpb19UZWxlZm9uZXMgW3BvczogNjAwLCA2MF0gewogIG1hdHJpY3VsYV9mdW5jaW9uYXJpbzogaW50IFtwaywgZmsgLT4gRnVuY2lvbmFyaW8ubWF0cmljdWxhLCBub3QgbnVsbF0KICB0ZWxlZm9uZXM6IHZhcmNoYXIoMjApIFtwaywgbm90IG51bGxdCn0KCkZ1bmNpb25hcmlvIHx8LS1veyBEZXBlbmRlbnRlIDogIlBvc3N1aSIKRnVuY2lvbmFyaW8gfHwtLW98IEVmZXRpdm8gOiAiVGlwb0NvbnRyYXRvIgpGdW5jaW9uYXJpbyB8fC0tb3wgRXN0YWdpYXJpbyA6ICJUaXBvQ29udHJhdG8iCkRlcGFydGFtZW50byB8fC4ub3sgRnVuY2lvbmFyaW8gOiAiQWxvY2FkbyIKRnVuY2lvbmFyaW8gfHwtLXx7IFRyYWJhbGhhRW0KUHJvamV0byB8fC0tb3sgVHJhYmFsaGFFbQpGdW5jaW9uYXJpbyB8fC0tb3sgRnVuY2lvbmFyaW9fVGVsZWZvbmVzIDogInRlbGVmb25lcyIKCm5vdGUgUmVncmFFbXByZXNhICJNaW5pLW11bmRvIEVtcHJlc2EgTmVrbzpcblByb250byBwYXJhIGdlcmFyIEzDs2dpY28gZSBTUUwhIiBbcG9zOiAxNDMwLCAxMjBdIFtmaWxsOiAjZmVmOWMzXQoKUmVncmFFbXByZXNhIC4uIERlcGVuZGVudGUK&output=SVG&download=false&filename=12-mini-mundo-logico-relacional)**

Veja o que aconteceu automaticamente em cada conceito que modelamos:
1. **Relacionamento 1:N (`Alocado`):** a chave de `Departamento` (`cod_depto`) migrou como **`FK` (`NOT NULL`)** para a tabela `Funcionario` — pois o lado de `Departamento` era `(1,1)`.
2. **Atributo Composto (`endereco`):** virou colunas achatadas (`endereco_rua`, `endereco_cidade`) dentro de `Funcionario`.
3. **Atributo Multivalorado (`telefones`):** virou uma tabela própria **`Funcionario_Telefones`** com `PK` composta (`matricula_funcionario`, `telefones`).
4. **Relacionamento N:M (`TrabalhaEm`):** virou uma **tabela associativa** (`TrabalhaEm`) trazendo as `PK`s de `Funcionario` e `Projeto` + o atributo `horas_semana`.
5. **Entidade Fraca (`Dependente`) + Chave Parcial (`sequencial`):** virou tabela com **`PK` composta** formada pela `FK` da dona (`matricula_funcionario`) + `sequencial`.
6. **Especialização `(t, e)`:** gerou as tabelas **`Efetivo`** e **`Estagiario`**, cada uma com `matricula` sendo simultaneamente **`PK` e `FK`** apontando para `Funcionario`.

> [!TIP]
> **Revise os tipos no Modo Lógico!** A inferência automática ajuda muito na partida, mas sempre clique em cada tabela no Modo Lógico para refinar tipos antes de gerar o SQL final (por exemplo, ajustar `endereco_cidade` para `varchar(100)`, `bolsa_auxilio` para `decimal(10,2)` e `horas_semana` para `int`).

---

### Passo 3 — Clicando em `🧾 Exportar SQL` (PostgreSQL, MySQL ou SQLite)

No Modo Lógico, basta escolher o dialeto SQL nas **Propriedades do Canvas** (`PostgreSQL`, `MySQL` ou `SQLite`) e clicar em **`🧾 Exportar SQL`** para gerar o script `CREATE TABLE` já na ordem correta de dependência (tabelas pai antes das filhas):

```sql
-- Generated by Neko Model (PostgreSQL)

CREATE TABLE IF NOT EXISTS Departamento (
  cod_depto INTEGER NOT NULL,
  nome_depto VARCHAR(100),
  CONSTRAINT pk_departamento PRIMARY KEY (cod_depto)
);

CREATE TABLE IF NOT EXISTS Projeto (
  cod_projeto INTEGER NOT NULL,
  titulo VARCHAR(100),
  CONSTRAINT pk_projeto PRIMARY KEY (cod_projeto)
);

CREATE TABLE IF NOT EXISTS Funcionario (
  matricula INTEGER NOT NULL,
  nome VARCHAR(100),
  endereco_rua VARCHAR(100),
  endereco_cidade VARCHAR(100),
  cod_depto_departamento INTEGER NOT NULL,
  CONSTRAINT pk_funcionario PRIMARY KEY (matricula),
  CONSTRAINT fk_funcionario_departamento FOREIGN KEY (cod_depto_departamento) REFERENCES Departamento (cod_depto)
);

CREATE TABLE IF NOT EXISTS Dependente (
  matricula_funcionario INTEGER NOT NULL,
  sequencial INTEGER NOT NULL,
  nome_dependente VARCHAR(100),
  parentesco VARCHAR(100),
  CONSTRAINT pk_dependente PRIMARY KEY (matricula_funcionario, sequencial),
  CONSTRAINT fk_dependente_funcionario FOREIGN KEY (matricula_funcionario) REFERENCES Funcionario (matricula)
);

CREATE TABLE IF NOT EXISTS Efetivo (
  matricula INTEGER NOT NULL,
  salario_base NUMERIC(10,2),
  CONSTRAINT pk_efetivo PRIMARY KEY (matricula),
  CONSTRAINT fk_efetivo_funcionario FOREIGN KEY (matricula) REFERENCES Funcionario (matricula)
);

CREATE TABLE IF NOT EXISTS Estagiario (
  matricula INTEGER NOT NULL,
  bolsa_auxilio NUMERIC(10,2),
  CONSTRAINT pk_estagiario PRIMARY KEY (matricula),
  CONSTRAINT fk_estagiario_funcionario FOREIGN KEY (matricula) REFERENCES Funcionario (matricula)
);

CREATE TABLE IF NOT EXISTS TrabalhaEm (
  matricula_funcionario INTEGER NOT NULL,
  cod_projeto INTEGER NOT NULL,
  horas_semana INTEGER,
  CONSTRAINT pk_trabalhaem PRIMARY KEY (matricula_funcionario, cod_projeto),
  CONSTRAINT fk_trabalhaem_funcionario FOREIGN KEY (matricula_funcionario) REFERENCES Funcionario (matricula),
  CONSTRAINT fk_trabalhaem_projeto FOREIGN KEY (cod_projeto) REFERENCES Projeto (cod_projeto)
);

CREATE TABLE IF NOT EXISTS Funcionario_Telefones (
  matricula_funcionario INTEGER NOT NULL,
  telefones VARCHAR(20) NOT NULL,
  CONSTRAINT pk_funcionario_telefones PRIMARY KEY (matricula_funcionario, telefones),
  CONSTRAINT fk_funcionario_telefones_funcionario FOREIGN KEY (matricula_funcionario) REFERENCES Funcionario (matricula)
);
```

---

## 🎯 Próximos Passos para Praticar

1. Abra o **[Playground Online](https://ricardoteix.github.io/neko-model/)** e clique no botão **Guia & Exemplos** para testar outros 13 modelos prontos em notação Heuser.
2. Tente estender a **Empresa Neko** adicionando o relacionamento `Cracha ↔ Funcionario (1:1)` e o autorrelacionamento `Supervisiona` no mini-mundo completo, depois gere o Modelo Lógico novamente e observe onde cada nova `FK` aparece!
3. Guarde a **[⚡ Cola Rápida](./cola-rapida-heuser.md)** nos favoritos para consultar durante seus exercícios.
