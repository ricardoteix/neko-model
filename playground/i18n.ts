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
      newDiagram: "Novo",
      newDiagramTitle: "Novo Diagrama (Em branco)",
      copyCode: "Copiar Código",
      copied: "Copiado!",
      openNkm: "Abrir .nkm",
      openNkmTitle: "Abrir arquivo .nkm",
      exportNkm: "Exportar .nkm",
      exportImage: "Exportar Imagem",
      exportSvg: "Exportar SVG",
      exportPng: "Exportar PNG",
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
      cardinalityRole: "Cardinalidade / Papel",
      cardinalityPlaceholder: "ex: 1, N, M, ou papel",
      layoutDirection: "Direção do Layout (dir)",
      dirNone: "Nenhuma (Auto)",
      dirRight: "Direita (➔)",
      dirLeft: "Esquerda (↞)",
      dirDown: "Abaixo (▼)",
      dirUp: "Acima (▲)",
      compilationError: "Erro de Compilação",
    },
    help: {
      title: "Guia & Exemplos",
      subtitle: "Aprenda a notação Chen e carregue modelos prontos",
      searchPlaceholder: "Filtrar por conceito, atributo, relação...",
      allCategories: "Todos",
      catEntities: "Entidades & Atributos",
      catRelationships: "Relacionamentos",
      catParticipation: "Participação",
      catSpecialization: "Especialização",
      catMiniworlds: "Minimundos",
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
      subtitle: "Como você deseja iniciar sua modelagem conceitual?",
      cardBlankTitle: "Em Branco",
      cardBlankDesc: "Comece do zero com o canvas limpo e pronto para desenhar",
      cardEntityTitle: "Entidade Básica",
      cardEntityDesc: "1 entidade simples com chave primária e atributos básicos",
      cardRelTitle: "Relacionamento (1:N)",
      cardRelDesc: "2 entidades conectadas por uma relação 1:N com cardinalidade",
      cardMoreTitle: "Mais Exemplos & Conceitos",
      cardMoreDesc: "Explore o catálogo completo de notação Chen e minimundos",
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
      newDiagram: "New",
      newDiagramTitle: "New Diagram (Blank Canvas)",
      copyCode: "Copy Code",
      copied: "Copied!",
      openNkm: "Open .nkm",
      openNkmTitle: "Open .nkm file",
      exportNkm: "Export .nkm",
      exportImage: "Export Image",
      exportSvg: "Export SVG",
      exportPng: "Export PNG",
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
      cardinalityRole: "Cardinality / Role",
      cardinalityPlaceholder: "e.g. 1, N, M, or role",
      layoutDirection: "Layout Direction (dir)",
      dirNone: "None (Auto)",
      dirRight: "Right (➔)",
      dirLeft: "Left (↞)",
      dirDown: "Down (▼)",
      dirUp: "Up (▲)",
      compilationError: "Compilation Error",
    },
    help: {
      title: "Guide & Examples",
      subtitle: "Learn Chen notation and load pre-built models",
      searchPlaceholder: "Filter by concept, attribute, relationship...",
      allCategories: "All",
      catEntities: "Entities & Attributes",
      catRelationships: "Relationships",
      catParticipation: "Participation",
      catSpecialization: "Specialization",
      catMiniworlds: "Miniworlds",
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
      subtitle: "How would you like to start your conceptual modeling?",
      cardBlankTitle: "Blank Canvas",
      cardBlankDesc: "Start from scratch with a clean canvas ready for modeling",
      cardEntityTitle: "Basic Entity",
      cardEntityDesc: "1 simple entity with primary key and basic attributes",
      cardRelTitle: "Relationship (1:N)",
      cardRelDesc: "2 entities connected by a 1:N relationship with cardinality",
      cardMoreTitle: "More Examples & Concepts",
      cardMoreDesc: "Browse the complete catalog of Chen notation and miniworlds",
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
    }
  }
};

export const MINIMAL_HEADER_PT = `chenER
tema default
layout_atributos manual
`;

export const MINIMAL_HEADER_EN = `chenER
theme default
attribute_layout manual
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
