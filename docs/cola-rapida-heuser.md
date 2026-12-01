# ⚡ Cola Rápida — Notação Heuser (brModelo) no Neko Model

> Resumo visual de 1 página para consulta rápida durante aulas, exercícios e projetos. Para explicações detalhadas passo a passo com diagramas comentados, leia o **[📖 Guia Visual Completo](./guia-modelagem-heuser.md)**.

---

## 1. Símbolos Conceituais — Escola Carlos Alberto Heuser (`notacao heuser`)

| Conceito | Símbolo Visual (Heuser) | Significado em 1 frase | Pelo Mouse (Neko Model) | Pela DSL (`chenER`) |
| :--- | :---: | :--- | :--- | :--- |
| **Entidade Forte** | Retângulo simples `┌───┐` | Coisa ou pessoa com existência própria | Ferramenta `▭ Entidade` → clique no canvas | `entidade Funcionario { ... }` |
| **Atributo Comum** | Bolinha vazia `──○` | Característica descritiva da entidade | Ferramenta `⚬ Atributo` → clique na entidade | `nome` |
| **Atributo Identificador (Chave)** | Bolinha cheia `──●` | Identifica de forma única cada ocorrência | Selecione o atributo → marque **`Chave (🔑)`** | `matricula chave` |
| **Atributo Composto** | Bolinha pai → bolinhas filhas | Atributo dividido em partes menores | Marque **`Composto (⑂)`** no inspetor (ou clique no atributo com `⚬ Atributo`) | `endereco composto(rua, numero, cidade, cep)` |
| **Atributo Multivalorado** | Bolinha + `(1,n)` | Pode guardar vários valores ao mesmo tempo | Selecione o atributo → marque **`Multivalorado (◯)`** | `telefones multivalorado` |
| **Atributo Derivado** | Linha tracejada `╌╌○` | Valor calculado a partir de outros dados | Selecione o atributo → marque **`Derivado (╌)`** | `idade derivado` |
| **Relacionamento** | Losango simples `◇` | Associação entre duas (ou mais) entidades | Ferramenta `◇ Relacionamento` + arraste das portas | `relacionamento Alocado` |
| **Atributo de Relacionamento** | Bolinha ligada ao losango | Dado que só existe quando as entidades se ligam | Ferramenta `⚬ Atributo` → clique no losango | `relacionamento TrabalhaEm { horas_semana }` |
| **Cardinalidade `(min, max)`** | Linha simples `──` + `(0,N)` | Quantas ocorrências do **lado oposto** se ligam (*look-across*) | Clique na linha → presets `(0,1)` `(1,1)` `(0,N)` `(1,N)` | `Departamento -- Alocado : (1,1)` |
| **Papel (Role)** | `(0,1) (supervisor)` | Nomeia a função em autorrelacionamentos | Clique na linha → preencha **`Papel / Role`** | `Funcionario -- Supervisiona : (0,1) "supervisor"` |
| **Entidade Fraca** | Retângulo simples (identificada pelo rel.) | Só existe ligada a uma entidade dona | Clique na entidade → marque **`Entidade Fraca`** | `entidade_fraca Dependente { ... }` |
| **Relacionamento Identificador** | Losango + bola preta `●` na linha fraca | Liga a entidade fraca à sua dona (herda chave) | Clique no losango → marque **`Relacionamento Identificador`** | `relacionamento_identificador Possui` |
| **Chave Parcial** | Meia-bola cheia `──◐` | Identifica a entidade fraca *dentro* da dona | Selecione o atributo → marque **`Chave Parcial (🗝️)`** | `sequencial chave_parcial` |
| **Especialização / Generalização** | Triângulo `△` com `(t,e)` / `(p,c)` | Herança entre superclasse e subclasses | Ferramenta `△ Especialização` → escolha tipo e participação | `especializacao TipoContrato { ... }` |
| **Nota / Regra de Negócio** | Post-it + linha pontilhada | Documenta regras que o diagrama sozinho não diz | Ferramenta `📝 Nota` + arraste porta até o elemento | `nota N1 "Texto"` + `N1 -- Projeto` |

---

## 2. Leitura Rápida de `(min, max)` (Regra *Look-Across* de Heuser)

Sempre comece na entidade de um lado e **leia o par `(min, max)` que está perto da outra entidade**:

```
  Departamento ─── (1,1) ─── ◇ Alocado ─── (0,N) ─── Funcionario
```

- **Da esquerda para a direita:** *"Um `Departamento` pode ter alocados **no mínimo 0 e no máximo N** `Funcionario`s."* → **`(0,N)`** junto a `Funcionario`.
- **Da direita para a esquerda:** *"Um `Funcionario` está alocado em **no mínimo 1 e no máximo 1** `Departamento`."* → **`(1,1)`** junto a `Departamento`.

| Par `(min, max)` | Opcional ou Obrigatório? | Máximo | Leitura rápida |
| :---: | :--- | :--- | :--- |
| **`(0,1)`** | Opcional (`0`) | No máximo 1 | "pode ter zero ou um" |
| **`(1,1)`** | Obrigatório (`1`) | Exatamente 1 | "tem exatamente um" |
| **`(0,N)`** | Opcional (`0`) | Vários (`N`) | "pode ter zero, um ou vários" |
| **`(1,N)`** | Obrigatório (`1`) | Vários (`N`) | "tem pelo menos um (um ou vários)" |

---

## 3. Os 4 Triângulos de Especialização no Heuser

| Rótulo no Triângulo | Participação (1ª letra) | Disjunção (2ª letra) | Exemplo clássico |
| :---: | :--- | :--- | :--- |
| **`(t, e)`** | **t**otal (todo pai precisa estar em alguma subclasse) | **e**xclusiva (só pode estar em 1 subclasse) | `Funcionario` → `Efetivo` ou `Estagiario` |
| **`(p, e)`** | **p**arcial (pai pode não estar em nenhuma subclasse) | **e**xclusiva (se estiver, só em 1) | `Veiculo` → `Carro` ou `Moto` (pode haver caminhão) |
| **`(t, c)`** | **t**otal (todo pai está em pelo menos 1 subclasse) | **c**ompartilhada (pode estar em várias ao mesmo tempo) | `PessoaUniversidade` → `Aluno` e/ou `Professor` |
| **`(p, c)`** | **p**arcial (pode não estar em nenhuma) | **c**ompartilhada (pode acumular subclasses) | `Pessoa` → `Cliente` e/ou `Fornecedor` |

---

## 4. Resumo: Conceitual (Heuser) → Lógico → SQL no Neko Model

| No Modelo Conceitual (Heuser) | Ao clicar em `⚡ Gerar Lógico` | No SQL (`🧾 Exportar SQL`) |
| :--- | :--- | :--- |
| Entidade forte | Vira **Tabela** com `PK` | `CREATE TABLE ... PRIMARY KEY (...)` |
| Atributo composto | Vira **colunas prefixadas** (`endereco_rua`, `endereco_cidade`) | Colunas normais na tabela |
| Atributo multivalorado `(1,n)` | Vira **Tabela auxiliar** (`Funcionario_Telefones`) com `PK + FK` | `CREATE TABLE` separada com `FOREIGN KEY` |
| Relacionamento **1:N** | A `PK` do lado `1` migra como **`FK`** para o lado `N` | `CONSTRAINT fk_... FOREIGN KEY` |
| Relacionamento **N:M** | Vira **Tabela associativa** (`TrabalhaEm`) com `PK` composta | `CREATE TABLE` intermediária com 2 `FOREIGN KEY`s |
| Entidade fraca + `◐` | Vira **Tabela** com **`PK` composta (`FK` da dona + chave parcial)** | `PRIMARY KEY (fk_dona, chave_parcial)` |
| Especialização `△` | Padrão: **Superclasse + Subclasses** (`PK = FK`) | Tabelas filhas referenciando a superclasse |

---

## 5. Checklist Anti-Erro (Usando o Linter do Neko Model)

- [ ] Cabeçalho começa com `chenER` e `notacao heuser`?
- [ ] Badge no canto superior direito do canvas está verde (**`✓ Notação consistente`**)?
- [ ] Todas as ligações usam linha simples (`--`) — sem misturar linha dupla (`==`) de Chen?
- [ ] Toda entidade forte tem pelo menos 1 atributo chave (`●`) e toda entidade fraca tem `◐` + relacionamento identificador (`●`)?
- [ ] Testou ler cada relacionamento em voz alta nos dois sentidos?
