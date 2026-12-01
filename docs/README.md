# 📚 Documentação Didática — Neko Model

Bem-vindo à documentação visual do **Neko Model**, pensada especialmente para **estudantes iniciantes em Modelagem de Banco de Dados** seguindo a escola de **Carlos Alberto Heuser** (*Projeto de Banco de Dados* / brModelo).

| Material | Para quem / Quando usar |
| :--- | :--- |
| **[📖 Guia Visual de Modelagem (Escola Heuser)](./guia-modelagem-heuser.md)** | Apostila única completa passo a passo — do zero (Entidades e Atributos) até o Modelo Lógico Relacional e SQL `CREATE TABLE`, acompanhando o mini-mundo **"Empresa Neko"** |
| **[⚡ Cola Rápida — Notação Heuser + Neko Model](./cola-rapida-heuser.md)** | Resumo de 1 página para consulta rápida durante aulas, listas de exercícios e provas (símbolo visual, significado, passo no mouse e sintaxe DSL) |

---

## 🛠️ Como os diagramas desta pasta são gerados

Todos os 13 diagramas PNG em [`docs/assets/`](./assets/) são exportados em alta resolução (**2x Retina**) diretamente pelo próprio motor do **Neko Model** (`scripts/generate-docs-assets.mjs`), garantindo 100% de fidelidade com o que você vê no [Playground Online](https://ricardoteix.github.io/neko-model/).

Para regenerar todas as imagens após qualquer atualização visual do projeto:

```bash
npm run build
node scripts/generate-docs-assets.mjs
```
