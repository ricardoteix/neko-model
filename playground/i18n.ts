export type Language = "pt-br" | "en";

export const translations = {
  "pt-br": {
    header: {
      langLabel: "Idioma:",
      themeLabel: "Tema:",
      themeDefault: "Padrão (Claro)",
      themeDark: "Modo Escuro",
      themeForest: "Verde Floresta",
      themeNeutral: "Neutro (P&B)",
      spacingLabel: "Espaçamento de Atributos:",
      spacingManual: "Manual (Padrão)",
      spacingDefault: "Dinâmico",
      spacingZigzag: "Zigue-zague Alternado",
      spacingClassic: "Clássico (Legado)",
      canvasModeLabel: "Enquadramento:",
      canvasModeFree: "Livre 1:1 (Padrão)",
      canvasModeAutofit: "Auto-ajustar (Fit)",
      logicalNotationLabel: "Notação Lógica:",
      notationBoth: "Ambos (Pé-de-Galinha + (0,n))",
      notationCrowsfoot: "Pé-de-Galinha (Crow's Foot)",
      notationNumeric: "Numérica (1,1) / (0,n)",
      modeConceptual: "Conceitual",
      modeLogical: "Lógico",
      generateLogical: "Gerar Lógico",
      generateLogicalTitle: "Converter diagrama Conceitual (Chen) para Modelo Lógico (Relacional)",
      exportSql: "Exportar SQL",
      exportSqlTitle: "Gerar e exportar código SQL DDL (CREATE TABLE)",
      newDiagram: "Novo Conceitual",
      newDiagramTitle: "Novo Diagrama Conceitual (Chen em branco)",
      newLogical: "Novo Lógico",
      newLogicalTitle: "Novo Diagrama Lógico (Relacional em branco)",
      copyCode: "Copiar Código",
      copied: "Copiado!",
      openNkm: "Abrir .nkm",
      openNkmTitle: "Abrir arquivo .nkm",
      exportNkm: "Exportar .nkm",
      exportImage: "Exportar Imagem",
      exportSvg: "Exportar SVG",
      exportPng: "Exportar PNG",
      copyLinkPng: "Copiar link PNG",
      copyLinkPngTitle: "Copiar link de conversão direta para PNG (#/convert)",
      copyLinkSvg: "Copiar link SVG",
      copyLinkSvgTitle: "Copiar link de conversão direta para SVG (#/convert)",
      linkCopied: "Link copiado!",
      help: "Guia & Exemplos",
      helpTitle: "Guia de Conceitos e Exemplos (Chen ER)",
    },
    toolbox: {
      title: "Ferramentas",
      select: "Selecionar",
      selectTitle: "Ferramenta de Seleção (Esc)",
      pan: "Mover",
      panTitle: "Ferramenta de Mover / Pan (H)",
      entity: "Entidade",
      entityTitle: "Adicionar Entidade",
      rel: "Relac.",
      relTitle: "Adicionar Relacionamento",
      spec: "Espec.",
      specTitle: "Adicionar Especialização",
      attr: "Atributo",
      attrTitle: "Adicionar Atributo",
      table: "Tabela",
      tableTitle: "Adicionar Tabela",
      view: "View",
      viewTitle: "Adicionar View (visão)",
      note: "Nota",
      noteTitle: "Adicionar Nota / Anotação",
    },
    editor: {
      title: "Código DSL",
      fileName: "diagrama.nkm",
      toggle: "Código",
      showCode: "Código",
      hideCode: "Ocultar Código",
      showCodeTitle: "Exibir Código",
      hideCodeTitle: "Ocultar Código",
    },
    visualizer: {
      title: "Visualização",
      undoTitle: "Desfazer (Ctrl+Z)",
      redoTitle: "Refazer (Ctrl+Y)",
      zoomOutTitle: "Diminuir Zoom",
      zoomInTitle: "Aumentar Zoom",
      zoomReset: "Resetar",
      zoomResetTitle: "Resetar Zoom (100%)",
      alignH: "Alinhar H",
      alignHTitle: "Alinhar Horizontalmente",
      alignV: "Alinhar V",
      alignVTitle: "Alinhar Verticalmente",
      snap: "Grade",
    },
    inspector: {
      title: "Propriedades",
      emptyState: "Selecione um elemento ou linha para editar suas propriedades",
      name: "Nome",
      weakEntity: "Entidade Fraca",
      attributes: "Atributos",
      noAttributes: "Nenhum atributo",
      addAttribute: "+ Adicionar Atributo",
      deleteEntity: "Excluir Entidade",
      deleteRelationship: "Excluir Relacionamento",
      deleteSpecialization: "Excluir Especialização",
      deleteAttribute: "Excluir Atributo",
      deleteLink: "Excluir Conexão",
      identifyingRel: "Relacionamento Identificador",
      disjunctionConstraint: "Restrição de Disjunção",
      disjoint: "Disjunta (d)",
      overlapping: "Sobreposta (o)",
      participation: "Participação",
      partial: "Parcial (--)",
      total: "Total (==)",
      superclass: "Superclasse",
      none: "-- Nenhuma --",
      subclasses: "Subclasses",
      noEntitiesAvailable: "Nenhuma entidade disponível",
      constraints: "Restrições",
      primaryKey: "Chave Primária (🔑)",
      partialKey: "Chave Parcial (🗝️)",
      multivalued: "Multivalorado (◯)",
      derived: "Derivado (╌)",
      composite: "Composto (⑂)",
      subAttributes: "Sub-atributos",
      addSubAttribute: "+ Sub-atributo",
      deleteSubAttribute: "Excluir Sub-atributo",
      subAttrPlaceholder: "ex: rua, cidade",
      cardinalityRole: "Cardinalidade / Papel",
      cardinalityPlaceholder: "ex: 1, N, M, ou papel",
      layoutDirection: "Direção do Layout (dir)",
      dirNone: "Nenhuma (Auto)",
      dirRight: "Direita (➔)",
      dirLeft: "Esquerda (↞)",
      dirDown: "Abaixo (▼)",
      dirUp: "Acima (▲)",
      compilationError: "Erro de Compilação",
      tableName: "Nome da Tabela",
      columns: "Colunas",
      noColumns: "Nenhuma coluna",
      addColumn: "+ Adicionar Coluna",
      colNamePlaceholder: "nome_coluna",
      colTypePlaceholder: "ex: varchar(100)",
      deleteTable: "Excluir Tabela",
      viewName: "Nome da View",
      viewMaterialized: "Materializada (MATERIALIZED VIEW)",
      viewMaterializedHint: "Grava o resultado em disco. Só existe no PostgreSQL; em MySQL e SQLite é exportada como View comum.",
      viewNewColumn: "coluna",
      viewImport: "📥 Importar colunas das origens",
      viewImportNoSources: "Ligue uma tabela ou outra View a esta View para importar colunas.",
      viewImportSelectAll: "Selecionar todas",
      viewImportApply: "Importar selecionadas",
      viewAlreadyImported: "já importada",
      viewQuery: "Consulta SQL (SELECT)",
      viewQueryHint: "Vazia: o SQL exportado usa um SELECT gerado pelas colunas e origens ligadas. Preenchida: vale a sua consulta, mesmo que as colunas acima sejam diferentes.",
      viewStyle: "Estilo da View",
      deleteView: "Excluir View",
      viewDependencyHint: "A View lê dados desta origem. Não cria chave estrangeira nem cardinalidade.",
      deleteRelation: "Excluir Relacionamento",
      relationLabel: "Rótulo (opcional)",
      relationLabelPlaceholder: "ex: realiza, pertence",
      fromCardinality: "Cardinalidade Origem",
      toCardinality: "Cardinalidade Destino",
      relationType: "Tipo de Relacionamento",
      relationIdentifying: "Identificador (linha sólida —)",
      relationNonIdentifying: "Não-identificador (linha tracejada ╌)",
      identifyingRelation: "Identificador (linha sólida)",
      nonIdentifyingHint: "Identificador usa linha sólida (PK+FK); não-identificador usa linha tracejada (FK).",
      tableStyle: "Estilo da Tabela",
      fillColor: "Cabeçalho",
      strokeColor: "Borda",
      textColor: "Título",
      resetStyle: "Resetar Cores",
      noteText: "Texto da Anotação",
      noteTextPlaceholder: "Escreva sua anotação aqui...",
      noteDefaultText: "Nova anotação",
      noteBgColor: "Cor de Fundo",
      deleteNote: "Excluir Nota",
      canvasTitle: "Canvas & Diagrama",
      canvasModelNameLabel: "Nome do Modelo",
      canvasModelNamePlaceholder: "ex: Sistema de Biblioteca",
      canvasModelNameHint: "Salvo no código (title), desenhado na imagem e usado nos arquivos baixados.",
      headerRenameTitle: "Clique para renomear o modelo",
      canvasSqlDialect: "Dialeto SQL",
      canvasSqlDialectHint: "Usado ao exportar SQL e nas sugestões de tipos das colunas (troca não destrutiva).",
      canvasGridSection: "Grade",
      canvasShowGrid: "Exibir grade",
      canvasGridSize: "Tamanho",
      canvasSummaryTables: "tabelas",
      canvasSummaryViews: "views",
      canvasSummaryEntities: "entidades",
      canvasSummaryRelations: "relac.",
      canvasSummarySpecs: "espec.",
      canvasSummaryNotes: "notas",
      canvasTip: "Clique em um elemento ou linha para editar suas propriedades.",
      sqlDialectTitle: "Dialeto SQL ativo para sugestões de tipos",
      conceptualNotationLabel: "Escola Conceitual",
      conceptualNotationHeuser: "Carlos Alberto Heuser (brModelo)",
      conceptualNotationMinMax: "Carlos Alberto Heuser (brModelo)",
      conceptualNotationChen: "Peter Chen (Elmasri & Navathe)",
      conceptualNotationHint: "Alternar abre confirmação e converte o diagrama inteiro para evitar híbridos (Ctrl+Z desfaz).",
      minmaxPresetsLabel: "Cardinalidade (min, max)",
      minmaxMinLabel: "Mínimo",
      minmaxMaxLabel: "Máximo",
      minmaxCustomPlaceholder: "ex: (0,N), (1,1), (1,5)",
      chenPresetsLabel: "Cardinalidade (Chen)",
      roleLabel: "Papel / Role (opcional)",
      rolePlaceholder: "ex: gerente, subordinado",
      linterConsistent: "Notação consistente",
      linterIssuesSingular: "1 aviso de notação",
      linterIssuesPlural: "{n} avisos de notação",
      linterErrorsSingular: "1 erro de notação",
      linterErrorsPlural: "{n} erros de notação",
      linterPopoverTitle: "Validação de Escola Conceitual",
      linterAllClean: "Nenhum híbrido ou contradição encontrado neste diagrama.",
      linterNormalizeAll: "Normalizar tudo",
      linterFixBtn: "Corrigir",
      lint_DOUBLE_LINE_IN_HEUSER: "Ligação {from} → {to} usa linha dupla (==) de Chen no modo Heuser; use linha simples (--) com (min, max).",
      lint_SIMPLE_CARD_IN_HEUSER: "Ligação {from} → {to} usa cardinalidade Chen \"{card}\" no modo Heuser; esperado (min, max).",
      lint_MINMAX_IN_CHEN: "Ligação {from} → {to} usa cardinalidade Heuser {card} em um diagrama Chen.",
      lint_CONTRADICTORY_MIN_TOTAL: "Contradição em {from} → {to}: linha dupla (==) exige participação total, mas {card} indica mínimo 0.",
      lint_MIXED_NOTATIONS: "O diagrama mistura {minmaxCount} cardinalidade(s) Heuser (min, max) e {simpleCount} Chen (1/N/M).",
      lint_IMPLICIT_NOTATION_MISMATCH: "O diagrama usa cardinalidades (min, max) sem declarar \"notacao heuser\" no cabeçalho.",
      notationModalTitleToHeuser: "Converter Escola: Peter Chen → Carlos A. Heuser",
      notationModalTitleToChen: "Converter Escola: Carlos A. Heuser → Peter Chen",
      notationModalSubtitle: "O diagrama inteiro será adaptado para manter consistência visual e semântica.",
      notationModalUndoHint: "Você pode desfazer a qualquer momento com Ctrl+Z.",
      notationModalCancel: "Cancelar",
      notationModalConfirm: "Converter Diagrama",
      notationSummaryDoubleToSingle: "{n} linha(s) dupla(s) (==) → linha simples (--) com mínimo 1",
      notationSummaryCardsToHeuser: "{n} cardinalidade(s) (1/N) → formato look-across (min, max)",
      notationSummaryCardsToChen: "{n} cardinalidade(s) (min, max) → Chen (1/N) + participação (-- / ==)",
      notationSummaryAttrsToHeuser: "{n} atributo(s) → estilo Heuser (círculos ● / ○ / ◐)",
      notationSummaryAttrsToChen: "{n} atributo(s) → estilo Chen (elipses ovais)",
      notationSummarySpecToHeuser: "{n} especialização(ões) → triângulo Heuser (t, e) / (p, c)",
      notationSummarySpecToChen: "{n} especialização(ões) → círculo Chen/Elmasri (d / o) com arcos ⊂",
      notationSummaryWeakToHeuser: "{n} entidade(s) fraca(s) / rel. identificador → borda simples + marcador identificador Heuser",
      notationSummaryWeakToChen: "{n} entidade(s) fraca(s) / rel. identificador → retângulo e losango duplos de Chen",
      notationSummaryEmpty: "O cabeçalho de notação será atualizado para a nova escola conceitual.",
    },
    help: {
      title: "Guia & Exemplos",
      subtitle: "Aprenda notação Chen e Modelo Lógico com modelos prontos",
      searchPlaceholder: "Filtrar por conceito, tabela, atributo, relação...",
      allCategories: "Todos",
      catEntities: "Entidades & Atributos",
      catRelationships: "Relacionamentos",
      catParticipation: "Participação",
      catSpecialization: "Especialização",
      catMiniworlds: "Minimundos",
      catLogical: "Modelo Lógico",
      loadExample: "Carregar no Editor",
      copyCode: "Copiar Código",
      copied: "Copiado!",
      confirmReplace: "Substituir o código atual no editor pelo exemplo selecionado?",
      modalConfirmTitle: "Substituir Diagrama Atual?",
      modalConfirmMessage: "Você já possui código no editor. Ao carregar este exemplo, o conteúdo atual será substituído pelo novo modelo (você poderá usar Ctrl+Z para desfazer).",
      modalDontAskAgain: "Não perguntar novamente nesta sessão",
      modalBtnConfirm: "Substituir",
      modalBtnCancel: "Cancelar",
      closeTitle: "Fechar painel de ajuda (Esc)",
      chenNotation: "Notação Chen:",
      examplesFound: "exemplos",
      noResults: "Nenhum exemplo encontrado para essa busca.",
    },
    welcome: {
      title: "Bem-vindo ao Neko Model!",
      subtitle: "Escolha o tipo de diagrama para iniciar sua modelagem:",
      cardBlankTitle: "Conceitual em Branco",
      cardBlankDesc: "Canvas limpo em Notação Chen para modelar do zero",
      cardEntityTitle: "Conceitual (Exemplo)",
      cardEntityDesc: "Entidades conectadas por relacionamento 1:N em Chen",
      cardLogicalBlankTitle: "Lógico em Branco",
      cardLogicalBlankDesc: "Canvas limpo de Modelo Relacional com tabelas, PK e FK",
      cardLogicalExampleTitle: "Lógico (Exemplo 1:N)",
      cardLogicalExampleDesc: "Tabelas Cliente e Pedido com colunas tipadas e FK",
      cardRelTitle: "Relacionamento (1:N)",
      cardRelDesc: "2 entidades conectadas por uma relação 1:N com cardinalidade",
      cardMoreTitle: "Mais Exemplos & Conceitos",
      cardMoreDesc: "Explore o catálogo completo de notação Chen, Lógico e minimundos",
      dontShowAgain: "Não mostrar esta tela ao iniciar",
      startBtn: "Começar",
      closeTitle: "Fechar (Esc)",
    },
    menu: {
      buttonTitle: "Menu Principal",
      fileSection: "Arquivo",
      exportSection: "Exportar Imagem",
      preferencesSection: "Preferências",
      gridColorLabel: "Cor da Grade:",
      gridPresetSubtle: "Sutil",
      gridPresetDefault: "Padrão",
      gridPresetContrast: "Contraste",
      gridReset: "Padrão do Tema",
      aboutBtn: "Sobre o Neko Model",
      aboutTitle: "Sobre o Neko Model (Versão, Atalhos, Licença)",
    },
    aboutModal: {
      title: "Sobre o Neko Model",
      subtitle: "Modelagem Conceitual de Banco de Dados (Notação Chen)",
      versionPrefix: "Versão",
      description: "Editor visual e compilador declarativo de diagramas Entidade-Relacionamento baseado no modelo clássico de Peter Chen (1976).",
      feature1: "Sintaxe DSL declarativa (.nkm) bidirecional",
      feature2: "Layout livre e posicionamento inteligente de atributos",
      feature3: "Exportação em SVG vetorial e PNG de alta fidelidade",
      feature4: "Temas personalizáveis, cor da grade e preferências salvas localmente",
      github: "Repositório no GitHub",
      license: "Licença MIT",
      close: "Fechar",
    },
    convertModal: {
      title: "Converter Conceitual → Lógico",
      subtitle: "Mapeamento automático de Entidades, Relacionamentos, Atributos e Especializações (Elmasri & Navathe / Heuser)",
      specStrategyLabel: "Estratégia para Especialização / Generalização:",
      specSuperAndSub: "Superclasse + Subclasses (Padrão universal — PK+FK)",
      specSingleTable: "Tabela Única (mescla subclasses com coluna tipo)",
      specTablePerSub: "Tabela por Subclasse (copia atributos da superclasse)",
      includeDerivedLabel: "Incluir atributos derivados como colunas",
      includeDerivedHint: "Por padrão, atributos derivados são omitidos pois são calculados em consulta.",
      previewTitle: "Prévia da Conversão",
      statTables: "Tabelas",
      statAssoc: "Associativas N:M",
      statMulti: "Multivaloradas",
      statRelations: "Relacionamentos",
      tablesGeneratedLabel: "Tabelas que serão geradas:",
      emptyConceptualWarning: "Adicione ao menos uma entidade ao diagrama conceitual antes de converter.",
      undoHint: "Dica: o diagrama Conceitual original fica salvo no histórico — use Ctrl+Z a qualquer momento para voltar.",
      btnCancel: "Cancelar",
      btnConfirm: "Converter e Abrir no Editor Lógico",
    },
    sqlModal: {
      title: "Exportar SQL DDL",
      subtitle: "Script de tabelas e Views gerado automaticamente em ordem de dependência",
      dialectLabel: "Dialeto SQL:",
      onDeleteLabel: "Ação ON DELETE nas FKs:",
      onDeleteNone: "Padrão (omitir cláusula)",
      ifNotExistsLabel: "Usar IF NOT EXISTS",
      dropTablesLabel: "Incluir DROP TABLE / VIEW IF EXISTS no início",
      btnCopy: "Copiar SQL",
      copied: "SQL Copiado!",
      btnDownload: "Baixar .sql",
      btnClose: "Fechar",
    },
    convertView: {
      title: "Conversor via URL",
      loading: "Convertendo diagrama...",
      readyAuto: "Conversão concluída! O download foi iniciado automaticamente.",
      readyNoDownload: "Conversão concluída! Pronto para visualização ou download.",
      errorTitle: "Falha na conversão",
      btnDownloadAgain: "Baixar novamente",
      btnOpenEditor: "Abrir no Editor",
      btnBackEditor: "Ir para o Editor",
    }
  },
  "en": {
    header: {
      langLabel: "Language:",
      themeLabel: "Theme:",
      themeDefault: "Default (Light)",
      themeDark: "Dark Mode",
      themeForest: "Forest Green",
      themeNeutral: "Neutral (B&W)",
      spacingLabel: "Attribute Spacing:",
      spacingManual: "Manual (Default)",
      spacingDefault: "Dynamic",
      spacingZigzag: "Zigzag Alternating",
      spacingClassic: "Classic (Legacy)",
      canvasModeLabel: "Viewport Mode:",
      canvasModeFree: "Free 1:1 (Default)",
      canvasModeAutofit: "Auto-fit",
      logicalNotationLabel: "Logical Notation:",
      notationBoth: "Both (Crow's Foot + (0,n))",
      notationCrowsfoot: "Crow's Foot",
      notationNumeric: "Numeric (1,1) / (0,n)",
      modeConceptual: "Conceptual",
      modeLogical: "Logical",
      generateLogical: "Generate Logical",
      generateLogicalTitle: "Convert Conceptual (Chen) diagram to Logical (Relational) model",
      exportSql: "Export SQL",
      exportSqlTitle: "Generate and export SQL DDL script (CREATE TABLE)",
      newDiagram: "New Conceptual",
      newDiagramTitle: "New Conceptual Diagram (Blank Chen Canvas)",
      newLogical: "New Logical",
      newLogicalTitle: "New Logical Diagram (Blank Relational Canvas)",
      copyCode: "Copy Code",
      copied: "Copied!",
      openNkm: "Open .nkm",
      openNkmTitle: "Open .nkm file",
      exportNkm: "Export .nkm",
      exportImage: "Export Image",
      exportSvg: "Export SVG",
      exportPng: "Export PNG",
      copyLinkPng: "Copy PNG Link",
      copyLinkPngTitle: "Copy direct PNG conversion link (#/convert)",
      copyLinkSvg: "Copy SVG Link",
      copyLinkSvgTitle: "Copy direct SVG conversion link (#/convert)",
      linkCopied: "Link copied!",
      help: "Guide & Examples",
      helpTitle: "Chen ER Concepts Guide and Examples",
    },
    toolbox: {
      title: "Tools",
      select: "Select",
      selectTitle: "Selection Tool (Esc)",
      pan: "Pan",
      panTitle: "Pan Tool (H)",
      entity: "Entity",
      entityTitle: "Add Entity",
      rel: "Rel",
      relTitle: "Add Relationship",
      spec: "Spec",
      specTitle: "Add Specialization",
      attr: "Attr",
      attrTitle: "Add Attribute",
      table: "Table",
      tableTitle: "Add Table",
      view: "View",
      viewTitle: "Add View",
      note: "Note",
      noteTitle: "Add Sticky Note / Annotation",
    },
    editor: {
      title: "DSL Source",
      fileName: "diagram.nkm",
      toggle: "Code",
      showCode: "Code",
      hideCode: "Hide Code",
      showCodeTitle: "Show Code",
      hideCodeTitle: "Hide Code",
    },
    visualizer: {
      title: "Live Preview",
      undoTitle: "Undo (Ctrl+Z)",
      redoTitle: "Redo (Ctrl+Y)",
      zoomOutTitle: "Zoom Out",
      zoomInTitle: "Zoom In",
      zoomReset: "Reset",
      zoomResetTitle: "Reset Zoom (100%)",
      alignH: "Align H",
      alignHTitle: "Align Horizontally",
      alignV: "Align V",
      alignVTitle: "Align Vertically",
      snap: "Snap",
    },
    inspector: {
      title: "Properties",
      emptyState: "Select a node or connection line to inspect properties",
      name: "Name",
      weakEntity: "Weak Entity",
      attributes: "Attributes",
      noAttributes: "No attributes",
      addAttribute: "+ Add Attribute",
      deleteEntity: "Delete Entity",
      deleteRelationship: "Delete Relationship",
      deleteSpecialization: "Delete Specialization",
      deleteAttribute: "Delete Attribute",
      deleteLink: "Delete Link",
      identifyingRel: "Identifying Relationship",
      disjunctionConstraint: "Disjunction Constraint",
      disjoint: "Disjoint (d)",
      overlapping: "Overlapping (o)",
      participation: "Participation",
      partial: "Partial (--)",
      total: "Total (==)",
      superclass: "Superclass",
      none: "-- None --",
      subclasses: "Subclasses",
      noEntitiesAvailable: "No entities available",
      constraints: "Constraints",
      primaryKey: "Primary Key (🔑)",
      partialKey: "Partial Key (🗝️)",
      multivalued: "Multivalued (◯)",
      derived: "Derived (╌)",
      composite: "Composite (⑂)",
      subAttributes: "Sub-attributes",
      addSubAttribute: "+ Sub-attribute",
      deleteSubAttribute: "Delete Sub-attribute",
      subAttrPlaceholder: "e.g. street, city",
      cardinalityRole: "Cardinality / Role",
      cardinalityPlaceholder: "e.g. 1, N, M, or role",
      layoutDirection: "Layout Direction (dir)",
      dirNone: "None (Auto)",
      dirRight: "Right (➔)",
      dirLeft: "Left (↞)",
      dirDown: "Down (▼)",
      dirUp: "Up (▲)",
      compilationError: "Compilation Error",
      tableName: "Table Name",
      columns: "Columns",
      noColumns: "No columns",
      addColumn: "+ Add Column",
      colNamePlaceholder: "column_name",
      colTypePlaceholder: "e.g. varchar(100)",
      deleteTable: "Delete Table",
      viewName: "View Name",
      viewMaterialized: "Materialized (MATERIALIZED VIEW)",
      viewMaterializedHint: "Stores the result on disk. PostgreSQL only; exported as a regular view in MySQL and SQLite.",
      viewNewColumn: "column",
      viewImport: "📥 Import columns from sources",
      viewImportNoSources: "Link a table or another view to this view to import columns.",
      viewImportSelectAll: "Select all",
      viewImportApply: "Import selected",
      viewAlreadyImported: "already imported",
      viewQuery: "SQL Query (SELECT)",
      viewQueryHint: "Empty: the exported SQL uses a SELECT generated from the columns and linked sources. Filled in: your query is used, even if the columns above differ.",
      viewStyle: "View Style",
      deleteView: "Delete View",
      viewDependencyHint: "The view reads data from this source. It creates no foreign key or cardinality.",
      deleteRelation: "Delete Relationship",
      relationLabel: "Label (optional)",
      relationLabelPlaceholder: "e.g. places, belongs to",
      fromCardinality: "Source Cardinality",
      toCardinality: "Target Cardinality",
      relationType: "Relationship Type",
      relationIdentifying: "Identifying (solid line —)",
      relationNonIdentifying: "Non-identifying (dashed line ╌)",
      identifyingRelation: "Identifying (solid line)",
      nonIdentifyingHint: "Identifying uses a solid line (PK+FK); non-identifying uses a dashed line (FK).",
      tableStyle: "Table Style",
      fillColor: "Header",
      strokeColor: "Border",
      textColor: "Title",
      resetStyle: "Reset Colors",
      noteText: "Note Text",
      noteTextPlaceholder: "Write your annotation here...",
      noteDefaultText: "New note",
      noteBgColor: "Background Color",
      deleteNote: "Delete Note",
      canvasTitle: "Canvas & Diagram",
      canvasModelNameLabel: "Model Name",
      canvasModelNamePlaceholder: "e.g. Library System",
      canvasModelNameHint: "Saved in DSL (title), drawn on exported images, and used as download filename.",
      headerRenameTitle: "Click to rename model",
      canvasSqlDialect: "SQL Dialect",
      canvasSqlDialectHint: "Used for SQL export and column type dropdown suggestions (non-destructive).",
      canvasGridSection: "Grid",
      canvasShowGrid: "Show grid",
      canvasGridSize: "Size",
      canvasSummaryTables: "tables",
      canvasSummaryViews: "views",
      canvasSummaryEntities: "entities",
      canvasSummaryRelations: "rel.",
      canvasSummarySpecs: "spec.",
      canvasSummaryNotes: "notes",
      canvasTip: "Click an element or line to edit its properties.",
      sqlDialectTitle: "Active SQL dialect for column type suggestions",
      conceptualNotationLabel: "Conceptual School",
      conceptualNotationHeuser: "Carlos Alberto Heuser (brModelo)",
      conceptualNotationMinMax: "Carlos Alberto Heuser (brModelo)",
      conceptualNotationChen: "Peter Chen (Elmasri & Navathe)",
      conceptualNotationHint: "Switching opens confirmation and converts the entire diagram to prevent hybrids (Ctrl+Z to undo).",
      minmaxPresetsLabel: "Cardinality (min, max)",
      minmaxMinLabel: "Min",
      minmaxMaxLabel: "Max",
      minmaxCustomPlaceholder: "e.g. (0,N), (1,1), (1,5)",
      chenPresetsLabel: "Cardinality (Chen)",
      roleLabel: "Role (optional)",
      rolePlaceholder: "e.g. manager, subordinate",
      linterConsistent: "Consistent notation",
      linterIssuesSingular: "1 notation warning",
      linterIssuesPlural: "{n} notation warnings",
      linterErrorsSingular: "1 notation error",
      linterErrorsPlural: "{n} notation errors",
      linterPopoverTitle: "Conceptual School Validation",
      linterAllClean: "No hybrid constructs or contradictions found in this diagram.",
      linterNormalizeAll: "Normalize all",
      linterFixBtn: "Fix",
      lint_DOUBLE_LINE_IN_HEUSER: "Connection {from} → {to} uses Chen double line (==) in Heuser mode; use single line (--) with (min, max).",
      lint_SIMPLE_CARD_IN_HEUSER: "Connection {from} → {to} uses Chen cardinality \"{card}\" in Heuser mode; expected (min, max).",
      lint_MINMAX_IN_CHEN: "Connection {from} → {to} uses Heuser cardinality {card} inside a Chen diagram.",
      lint_CONTRADICTORY_MIN_TOTAL: "Contradiction on {from} → {to}: double line (==) implies total participation, but {card} has min 0.",
      lint_MIXED_NOTATIONS: "Diagram mixes {minmaxCount} Heuser (min, max) and {simpleCount} Chen (1/N/M) cardinalities.",
      lint_IMPLICIT_NOTATION_MISMATCH: "Diagram uses (min, max) cardinalities without declaring \"notation heuser\" in the header.",
      notationModalTitleToHeuser: "Convert School: Peter Chen → Carlos A. Heuser",
      notationModalTitleToChen: "Convert School: Carlos A. Heuser → Peter Chen",
      notationModalSubtitle: "The entire diagram will be converted to preserve visual and semantic consistency.",
      notationModalUndoHint: "You can undo at any time with Ctrl+Z.",
      notationModalCancel: "Cancel",
      notationModalConfirm: "Convert Diagram",
      notationSummaryDoubleToSingle: "{n} double line(s) (==) → single line (--) with min 1",
      notationSummaryCardsToHeuser: "{n} cardinality label(s) (1/N) → look-across (min, max)",
      notationSummaryCardsToChen: "{n} cardinality label(s) (min, max) → Chen (1/N) + participation (-- / ==)",
      notationSummaryAttrsToHeuser: "{n} attribute(s) → Heuser style (circles ● / ○ / ◐)",
      notationSummaryAttrsToChen: "{n} attribute(s) → Chen style (oval ellipses)",
      notationSummarySpecToHeuser: "{n} specialization(s) → Heuser triangle (t, d) / (p, o)",
      notationSummarySpecToChen: "{n} specialization(s) → Chen/Elmasri circle (d / o) with ⊂ arcs",
      notationSummaryWeakToHeuser: "{n} weak entity / identifying rel. → single borders + Heuser identifying marker",
      notationSummaryWeakToChen: "{n} weak entity / identifying rel. → Chen double rectangle & double diamond",
      notationSummaryEmpty: "The diagram header directive will be updated to the selected conceptual school.",
    },
    help: {
      title: "Guide & Examples",
      subtitle: "Learn Chen notation & Logical Modeling with ready-to-use models",
      searchPlaceholder: "Filter by concept, table, attribute, relationship...",
      allCategories: "All",
      catEntities: "Entities & Attributes",
      catRelationships: "Relationships",
      catParticipation: "Participation",
      catSpecialization: "Specialization",
      catMiniworlds: "Miniworlds",
      catLogical: "Logical Model",
      loadExample: "Load into Editor",
      copyCode: "Copy Code",
      copied: "Copied!",
      confirmReplace: "Replace the current code in the editor with the selected example?",
      modalConfirmTitle: "Replace Current Diagram?",
      modalConfirmMessage: "You already have code in the editor. Loading this example will replace your current content (you can use Ctrl+Z to undo).",
      modalDontAskAgain: "Don't ask again this session",
      modalBtnConfirm: "Replace",
      modalBtnCancel: "Cancel",
      closeTitle: "Close help panel (Esc)",
      chenNotation: "Chen Notation:",
      examplesFound: "examples",
      noResults: "No examples found matching your search.",
    },
    welcome: {
      title: "Welcome to Neko Model!",
      subtitle: "Choose a diagram type to start modeling:",
      cardBlankTitle: "Blank Conceptual",
      cardBlankDesc: "Clean Chen Notation canvas to model from scratch",
      cardEntityTitle: "Conceptual (Example)",
      cardEntityDesc: "Entities connected by a 1:N Chen relationship",
      cardLogicalBlankTitle: "Blank Logical",
      cardLogicalBlankDesc: "Clean Relational Model canvas with tables, PK, and FK",
      cardLogicalExampleTitle: "Logical (1:N Example)",
      cardLogicalExampleDesc: "Customer & Order tables with typed columns and FK",
      cardRelTitle: "Relationship (1:N)",
      cardRelDesc: "2 entities connected by a 1:N relationship with cardinality",
      cardMoreTitle: "More Examples & Concepts",
      cardMoreDesc: "Browse the complete catalog of Chen, Logical, and miniworlds",
      dontShowAgain: "Don't show this screen on startup",
      startBtn: "Get Started",
      closeTitle: "Close (Esc)",
    },
    menu: {
      buttonTitle: "Main Menu",
      fileSection: "File",
      exportSection: "Export Image",
      preferencesSection: "Preferences",
      gridColorLabel: "Grid Color:",
      gridPresetSubtle: "Subtle",
      gridPresetDefault: "Default",
      gridPresetContrast: "Contrast",
      gridReset: "Theme Default",
      aboutBtn: "About Neko Model",
      aboutTitle: "About Neko Model (Version, Shortcuts, License)",
    },
    aboutModal: {
      title: "About Neko Model",
      subtitle: "Conceptual Database Modeling (Chen Notation)",
      versionPrefix: "Version",
      description: "Visual editor and declarative compiler for Entity-Relationship diagrams based on Peter Chen's classic model (1976).",
      feature1: "Bidirectional declarative DSL (.nkm) syntax",
      feature2: "Freeform canvas and intelligent attribute positioning",
      feature3: "High-fidelity vector SVG and raster PNG export",
      feature4: "Custom themes, grid color, and locally stored preferences",
      github: "GitHub Repository",
      license: "MIT License",
      close: "Close",
    },
    convertModal: {
      title: "Convert Conceptual → Logical",
      subtitle: "Automatic ER-to-Relational mapping for Entities, Relationships, Attributes, and Specializations (Elmasri & Navathe)",
      specStrategyLabel: "Specialization / Generalization Strategy:",
      specSuperAndSub: "Superclass + Subclasses (Universal default — PK+FK)",
      specSingleTable: "Single Table (merges subclasses with discriminator)",
      specTablePerSub: "Table per Subclass (pushes superclass columns down)",
      includeDerivedLabel: "Include derived attributes as columns",
      includeDerivedHint: "By default, derived attributes are omitted since they are computed at query time.",
      previewTitle: "Conversion Preview",
      statTables: "Tables",
      statAssoc: "N:M Associative",
      statMulti: "Multivalued",
      statRelations: "Relationships",
      tablesGeneratedLabel: "Tables to be generated:",
      emptyConceptualWarning: "Add at least one entity to your conceptual diagram before converting.",
      undoHint: "Tip: your original Conceptual diagram is preserved in history — press Ctrl+Z anytime to undo.",
      btnCancel: "Cancel",
      btnConfirm: "Convert & Open in Logical Editor",
    },
    sqlModal: {
      title: "Export SQL DDL",
      subtitle: "Dependency-ordered table and view script generated from your Logical model",
      dialectLabel: "SQL Dialect:",
      onDeleteLabel: "Foreign Key ON DELETE action:",
      onDeleteNone: "Default (omit clause)",
      ifNotExistsLabel: "Use IF NOT EXISTS",
      dropTablesLabel: "Include DROP TABLE / VIEW IF EXISTS at top",
      btnCopy: "Copy SQL",
      copied: "SQL Copied!",
      btnDownload: "Download .sql",
      btnClose: "Close",
    },
    convertView: {
      title: "URL Converter",
      loading: "Converting diagram...",
      readyAuto: "Conversion complete! Your download started automatically.",
      readyNoDownload: "Conversion complete! Ready to preview or download.",
      errorTitle: "Conversion failed",
      btnDownloadAgain: "Download again",
      btnOpenEditor: "Open in Editor",
      btnBackEditor: "Go to Editor",
    }
  }
};

export const MINIMAL_HEADER_PT = `chenER
tema default
notacao heuser
layout_atributos manual
`;

export const MINIMAL_HEADER_EN = `chenER
theme default
notation heuser
attribute_layout manual
`;

export const MINIMAL_LOGICAL_PT = `modeloLogico
tema default
notacao both
`;

export const MINIMAL_LOGICAL_EN = `logicalER
theme default
notation both
`;

export const STARTER_LOGICAL_PT = `modeloLogico
tema default
notacao both

tabela Cliente [pos: 200, 220] {
  id_cliente: int [pk, not null]
  nome: varchar(100) [not null]
  email: varchar(150) [unique]
}

tabela Pedido [pos: 600, 220] {
  id_pedido: int [pk, not null]
  id_cliente: int [fk, not null]
  data_pedido: date [not null]
  valor_total: decimal(10,2)
}

Cliente ||..o{ Pedido : "realiza"
`;

export const STARTER_LOGICAL_EN = `logicalER
theme default
notation both

table Customer [pos: 200, 220] {
  customer_id: int [pk, not null]
  name: varchar(100) [not null]
  email: varchar(150) [unique]
}

table Order [pos: 600, 220] {
  order_id: int [pk, not null]
  customer_id: int [fk, not null]
  order_date: date [not null]
  total_amount: decimal(10,2)
}

Customer ||..o{ Order : "places"
`;

export const DEFAULT_DIAGRAM_PT = `chenER
tema default
layout_atributos manual

entidade Cliente {
  id chave
  nome
  telefones multivalorado
  endereco composto(rua, cidade, cep)
}

entidade_fraca Pedido {
  numero_pedido chave_parcial
  data_pedido
}

relacionamento Realiza {
  data_compra
}

relacionamento_identificador Possui

entidade Item {
  codigo_item chave
  preco
}

Cliente -- Realiza : 1
Realiza == Pedido : N

Pedido == Possui : 1
Possui == Item : M

especializacao TipoFuncionario {
  tipo: disjunta
  participacao: total
  superclasse: Funcionario
  subclasses: Gerente, Tecnico
}

entidade Funcionario {
  cpf chave
}
entidade Gerente
entidade Tecnico
`;

export const DEFAULT_DIAGRAM_EN = `chenER
theme default
attribute_layout manual

entity Customer {
  id key
  name
  phones multivalued
  address composite(street, city, zip)
}

weak_entity Order {
  order_no weak_key
  order_date
}

relationship Places {
  purchase_date
}

identifying_relationship Has

entity Item {
  item_code key
  price
}

Customer -- Places : 1
Places == Order : N

Order == Has : 1
Has == Item : M

specialization EmployeeType {
  type: disjoint
  participation: total
  superclass: Employee
  subclasses: Manager, Technician
}

entity Employee {
  ssn key
}
entity Manager
entity Technician
`;

let currentLang: Language = "pt-br";

export function initLanguage(): Language {
  const saved = localStorage.getItem("neko_model_lang");
  if (saved === "en" || saved === "pt-br") {
    currentLang = saved;
  } else {
    currentLang = "pt-br";
  }
  return currentLang;
}

export function getLanguage(): Language {
  return currentLang;
}

export function setLanguage(lang: Language): void {
  currentLang = lang;
  localStorage.setItem("neko_model_lang", lang);
}

export function getTranslation(): typeof translations["pt-br"] {
  return translations[currentLang] || translations["pt-br"];
}
