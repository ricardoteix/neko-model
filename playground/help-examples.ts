export type HelpCategory = 
  | "all"
  | "entities"
  | "relationships"
  | "participation"
  | "specialization"
  | "miniworlds"
  | "logical";

export interface HelpItem {
  id: string;
  category: "entities" | "relationships" | "participation" | "specialization" | "miniworlds" | "logical";
  badge: {
    "pt-br": string;
    en: string;
  };
  title: {
    "pt-br": string;
    en: string;
  };
  concept: {
    "pt-br": string;
    en: string;
  };
  notation: {
    "pt-br": string;
    en: string;
  };
  code: {
    "pt-br": string;
    en: string;
  };
}

export const HELP_ITEMS: HelpItem[] = [
  {
    id: "blank-canvas",
    category: "entities",
    badge: {
      "pt-br": "Em Branco",
      en: "Blank Canvas"
    },
    title: {
      "pt-br": "Diagrama em Branco",
      en: "Blank Diagram"
    },
    concept: {
      "pt-br": "Inicia um novo diagrama com o cabeçalho de configuração básico, pronto para modelar do zero com canvas limpo.",
      en: "Starts a new clean diagram with minimal configuration headers, ready to model from scratch."
    },
    notation: {
      "pt-br": "Canvas limpo sem entidades ou relacionamentos predefinidos.",
      en: "Clean canvas without predefined entities or relationships."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual
`,
      en: `chenER
theme default
attribute_layout manual
`
    }
  },
  {
    id: "strong-entity",
    category: "entities",
    badge: {
      "pt-br": "Entidade Forte",
      en: "Regular Entity"
    },
    title: {
      "pt-br": "Entidade Forte e Chave Primária",
      en: "Regular Entity & Primary Key"
    },
    concept: {
      "pt-br": "Representa um objeto do mundo real com existência independente. Na Notação Chen, é desenhada com um retângulo simples. Possui uma chave primária (sublinhada) que identifica unicamente cada instância da entidade.",
      en: "Represents a real-world object with independent existence. In Chen notation, it is represented as a single rectangle. It has a primary key (underlined) that uniquely identifies each entity instance."
    },
    notation: {
      "pt-br": "Entidade: Retângulo simples [ ]. Atributo Chave: Elipse com texto sublinhado <u>id</u>.",
      en: "Entity: Single rectangle [ ]. Key Attribute: Oval with underlined text <u>id</u>."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Aluno {
  matricula chave
  nome
  email
}`,
      en: `chenER
theme default
attribute_layout manual

entity Student {
  student_id key
  name
  email
}`
    }
  },
  {
    id: "attribute-types",
    category: "entities",
    badge: {
      "pt-br": "Tipos de Atributos",
      en: "Attribute Types"
    },
    title: {
      "pt-br": "Atributos: Composto, Multivalorado e Derivado",
      en: "Attributes: Composite, Multivalued & Derived"
    },
    concept: {
      "pt-br": "• Multivalorado: Pode possuir múltiplos valores para a mesma entidade (ex: telefones). Notação: Elipse dupla.\n• Composto: Dividido em subpartes menores (ex: endereco -> rua, numero, cep).\n• Derivado: Calculado a partir de outros atributos (ex: idade a partir de data_nascimento). Notação: Elipse tracejada.",
      en: "• Multivalued: Can hold multiple values for an entity instance (e.g. phone numbers). Notation: Double oval.\n• Composite: Subdivided into smaller components (e.g. address -> street, number, zip).\n• Derived: Computed dynamically from another attribute (e.g. age from birth_date). Notation: Dashed oval."
    },
    notation: {
      "pt-br": "Multivalorado: Elipse dupla ⦾. Derivado: Elipse tracejada ╌. Composto: Hierarquia de elipses conectadas.",
      en: "Multivalued: Double oval ⦾. Derived: Dashed oval ╌. Composite: Hierarchy of connected ovals."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Pessoa {
  cpf chave
  nome
  telefones multivalorado
  endereco composto(rua, numero, cep)
  data_nascimento
  idade derivado
}`,
      en: `chenER
theme default
attribute_layout manual

entity Person {
  ssn key
  name
  phones multivalued
  address composite(street, number, zip)
  birth_date
  age derived
}`
    }
  },
  {
    id: "weak-entity",
    category: "entities",
    badge: {
      "pt-br": "Entidade Fraca",
      en: "Weak Entity"
    },
    title: {
      "pt-br": "Entidade Fraca e Relacionamento Identificador",
      en: "Weak Entity & Identifying Relationship"
    },
    concept: {
      "pt-br": "Uma entidade fraca não possui atributos suficientes para formar sua própria chave primária e depende da existência de uma entidade proprietária (forte). Sua chave parcial discrimina suas instâncias sob a mesma entidade forte.",
      en: "A weak entity does not have sufficient attributes to form its own primary key and depends on an owner (strong) entity. Its partial key discriminates instances belonging to the same owner entity."
    },
    notation: {
      "pt-br": "Entidade Fraca: Retângulo duplo [[ ]]. Relacionamento Identificador: Losango duplo ⟐. Chave Parcial: Elipse com linha tracejada ╌.",
      en: "Weak Entity: Double rectangle [[ ]]. Identifying Relationship: Double diamond ⟐. Partial Key: Oval with dashed underline ╌."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Funcionario {
  matricula chave
  nome
}

entidade_fraca Dependente {
  sequencial chave_parcial
  nome_dependente
  parentesco
}

relacionamento_identificador Possui

Funcionario -- Possui : 1
Possui == Dependente : N`,
      en: `chenER
theme default
attribute_layout manual

entity Employee {
  emp_id key
  name
}

weak_entity Dependent {
  dep_seq weak_key
  dep_name
  relationship_type
}

identifying_relationship Has

Employee -- Has : 1
Has == Dependent : N`
    }
  },
  {
    id: "rel-one-to-one",
    category: "relationships",
    badge: {
      "pt-br": "Cardinalidade 1:1",
      en: "1:1 Cardinality"
    },
    title: {
      "pt-br": "Relacionamento 1:1 (Um para Um)",
      en: "1:1 Relationship (One-to-One)"
    },
    concept: {
      "pt-br": "Cada instância da entidade A está associada a no máximo uma instância da entidade B, e vice-versa. Exemplo clássico: um Cidadão e seu Passaporte.",
      en: "Each instance of entity A is associated with at most one instance of entity B, and vice-versa. Classic example: a Citizen and their Passport."
    },
    notation: {
      "pt-br": "Losango ◊ com cardinalidade : 1 em ambas as extremidades.",
      en: "Diamond ◊ with : 1 cardinality on both ends."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Cidadao {
  cpf chave
  nome
}

entidade Passaporte {
  numero_passaporte chave
  data_emissao
  data_validade
}

relacionamento Possui

Cidadao -- Possui : 1
Possui == Passaporte : 1`,
      en: `chenER
theme default
attribute_layout manual

entity Citizen {
  national_id key
  full_name
}

entity Passport {
  passport_number key
  issue_date
  expiry_date
}

relationship Has

Citizen -- Has : 1
Has == Passport : 1`
    }
  },
  {
    id: "rel-one-to-many",
    category: "relationships",
    badge: {
      "pt-br": "Cardinalidade 1:N",
      en: "1:N Cardinality"
    },
    title: {
      "pt-br": "Relacionamento 1:N (Um para Muitos)",
      en: "1:N Relationship (One-to-Many)"
    },
    concept: {
      "pt-br": "Uma instância da entidade A associa-se a várias instâncias da entidade B, mas cada instância de B associa-se a no máximo uma de A. Exemplo: um Departamento possui vários Colaboradores.",
      en: "One instance of entity A associates with multiple instances of entity B, but each instance of B links to at most one instance of A. Example: a Department has multiple Employees."
    },
    notation: {
      "pt-br": "Losango ◊ com rótulos : 1 e : N nas conexões.",
      en: "Diamond ◊ with : 1 and : N labels on connections."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Departamento {
  codigo_depto chave
  nome_depto
  localizacao
}

entidade Colaborador {
  id chave
  nome
  cargo
  salario
}

relacionamento LotadoEm

Departamento -- LotadoEm : 1
LotadoEm == Colaborador : N`,
      en: `chenER
theme default
attribute_layout manual

entity Department {
  dept_id key
  dept_name
  location
}

entity Employee {
  emp_id key
  name
  position
  salary
}

relationship AssignedTo

Department -- AssignedTo : 1
AssignedTo == Employee : N`
    }
  },
  {
    id: "rel-many-to-many",
    category: "relationships",
    badge: {
      "pt-br": "Cardinalidade N:M",
      en: "N:M Cardinality"
    },
    title: {
      "pt-br": "Relacionamento N:M (Muitos para Muitos)",
      en: "N:M Relationship (Many-to-Many)"
    },
    concept: {
      "pt-br": "Uma instância de A pode associar-se a várias instâncias de B, e vice-versa. Exemplo: Alunos e Disciplinas (um aluno cursa várias disciplinas e uma disciplina possui vários alunos matriculados).",
      en: "An instance of A can associate with multiple instances of B, and vice-versa. Example: Students and Courses (a student takes many courses, and a course has many enrolled students)."
    },
    notation: {
      "pt-br": "Losango ◊ com cardinalidades : N e : M nas extremidades.",
      en: "Diamond ◊ with : N and : M cardinalities on both ends."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Aluno {
  matricula chave
  nome
}

entidade Disciplina {
  codigo_disc chave
  nome_disciplina
  carga_horaria
}

relacionamento Cursa

Aluno -- Cursa : N
Cursa -- Disciplina : M`,
      en: `chenER
theme default
attribute_layout manual

entity Student {
  student_id key
  full_name
}

entity Course {
  course_code key
  title
  credits
}

relationship EnrolledIn

Student -- EnrolledIn : N
EnrolledIn -- Course : M`
    }
  },
  {
    id: "rel-attributes",
    category: "relationships",
    badge: {
      "pt-br": "Atributo de Relação",
      en: "Relationship Attribute"
    },
    title: {
      "pt-br": "Atributos no Próprio Relacionamento",
      en: "Attributes on Relationships"
    },
    concept: {
      "pt-br": "Quando um dado pertence à associação entre duas entidades e não exclusivamente a uma delas isoladamente (ex: nota final e frequência obtidas por um aluno específico em determinada disciplina).",
      en: "When a piece of data belongs specifically to the association between two entities, not to either entity alone (e.g. the final grade and attendance obtained by a specific student in a specific course)."
    },
    notation: {
      "pt-br": "Elipses de atributos conectadas diretamente ao losango do relacionamento.",
      en: "Attribute ovals connected directly to the relationship diamond."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Aluno {
  matricula chave
  nome
}

entidade Disciplina {
  codigo chave
  nome
}

relacionamento Cursa {
  semestre
  nota_final
  frequencia
}

Aluno -- Cursa : N
Cursa -- Disciplina : M`,
      en: `chenER
theme default
attribute_layout manual

entity Student {
  student_id key
  name
}

entity Course {
  course_code key
  title
}

relationship EnrolledIn {
  semester
  final_grade
  attendance
}

Student -- EnrolledIn : N
EnrolledIn -- Course : M`
    }
  },
  {
    id: "participation-constraints",
    category: "participation",
    badge: {
      "pt-br": "Restrições de Participação",
      en: "Participation Constraints"
    },
    title: {
      "pt-br": "Participação Total (==) vs Parcial (--)",
      en: "Total (==) vs Partial (--) Participation"
    },
    concept: {
      "pt-br": "• Participação Total (Existência Obrigatória): Toda instância da entidade deve obrigatoriamente participar da relação. Notação: Linha dupla (==).\n• Participação Parcial (Opcional): Nem toda instância precisa participar. Notação: Linha simples (--).",
      en: "• Total Participation (Mandatory Existence): Every entity instance must participate in the relationship. Notation: Double line (==).\n• Partial Participation (Optional): An entity instance can exist without participating. Notation: Single line (--)."
    },
    notation: {
      "pt-br": "Total: Linha dupla ==. Parcial: Linha simples --.",
      en: "Total: Double line ==. Partial: Single line --."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Cliente {
  id chave
  nome
}

entidade Pedido {
  numero chave
  data_emissao
  valor_total
}

relacionamento Realiza

%% Cliente pode existir sem pedidos (--), mas todo Pedido DEVE pertencer a um Cliente (==)
Cliente -- Realiza : 1
Realiza == Pedido : N`,
      en: `chenER
theme default
attribute_layout manual

entity Customer {
  id key
  name
}

entity Order {
  order_number key
  order_date
  total_amount
}

relationship Places

%% Customer can exist without orders (--), but every Order MUST belong to a Customer (==)
Customer -- Places : 1
Places == Order : N`
    }
  },
  {
    id: "specialization-disjoint",
    category: "specialization",
    badge: {
      "pt-br": "Especialização Disjunta (d)",
      en: "Disjoint Specialization (d)"
    },
    title: {
      "pt-br": "Especialização Disjunta (d)",
      en: "Disjoint Specialization (d)"
    },
    concept: {
      "pt-br": "Uma entidade superclasse é especializada em subclasses mutuamente exclusivas: cada instância só pode pertencer a no máximo uma subclasse (representada pela letra 'd' no círculo).",
      en: "A superclass entity is specialized into mutually exclusive subclasses: each instance can belong to at most one subclass (represented by the letter 'd' inside the circle)."
    },
    notation: {
      "pt-br": "Círculo com a letra 'd'. Conexão simples (parcial) ou dupla (total) com a superclasse.",
      en: "Circle with letter 'd'. Single line (partial) or double line (total) to the superclass."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Veiculo {
  chassi chave
  modelo
  ano_fabricacao
}

entidade Carro {
  numero_portas
}

entidade Motocicleta {
  cilindradas
}

especializacao TipoVeiculo {
  tipo: disjunta
  participacao: total
  superclasse: Veiculo
  subclasses: Carro, Motocicleta
}`,
      en: `chenER
theme default
attribute_layout manual

entity Vehicle {
  vin key
  model
  year
}

entity Car {
  num_doors
}

entity Motorcycle {
  engine_displacement
}

specialization VehicleType {
  type: disjoint
  participation: total
  superclass: Vehicle
  subclasses: Car, Motorcycle
}`
    }
  },
  {
    id: "specialization-overlapping",
    category: "specialization",
    badge: {
      "pt-br": "Especialização Sobreposta (o)",
      en: "Overlapping Specialization (o)"
    },
    title: {
      "pt-br": "Especialização Sobreposta (o)",
      en: "Overlapping Specialization (o)"
    },
    concept: {
      "pt-br": "Uma entidade superclasse é especializada em subclasses onde uma instância pode pertencer simultaneamente a mais de uma subclasse (representada pela letra 'o' no círculo). Exemplo: uma Pessoa pode ser simultaneamente Aluno e Professor.",
      en: "A superclass entity is specialized into subclasses where an instance can belong to more than one subclass simultaneously (represented by 'o' inside the circle). Example: a Person can be both a Student and a Teacher."
    },
    notation: {
      "pt-br": "Círculo com a letra 'o' (overlapping / sobreposta).",
      en: "Circle with the letter 'o' (overlapping)."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Pessoa {
  cpf chave
  nome
  email
}

entidade Aluno {
  matricula
}

entidade Professor {
  codigo_docente
  titulacao
}

especializacao PapelUniversitario {
  tipo: sobreposta
  participacao: parcial
  superclasse: Pessoa
  subclasses: Aluno, Professor
}`,
      en: `chenER
theme default
attribute_layout manual

entity Person {
  ssn key
  full_name
  email
}

entity Student {
  student_id
}

entity Teacher {
  teacher_id
  degree
}

specialization AcademicRole {
  type: overlapping
  participation: partial
  superclass: Person
  subclasses: Student, Teacher
}`
    }
  },
  {
    id: "miniworld-marketplace",
    category: "miniworlds",
    badge: {
      "pt-br": "Minimundo Completo",
      en: "Complete Miniworld"
    },
    title: {
      "pt-br": "NExT Marketplace",
      en: "NExT Marketplace"
    },
    concept: {
      "pt-br": "Minimundo completo de uma rede de lojas com múltiplos departamentos, colaboradores com cargos e formações, e produtos categorizados.",
      en: "Full miniworld of a retail store with multiple departments, employees with positions and multivalued degrees, and categorized products."
    },
    notation: {
      "pt-br": "Diagrama Chen completo combinando entidades fortes, atributos chave, multivalorados e relações 1:N com atributos de ligação.",
      en: "Complete Chen diagram combining regular entities, key and multivalued attributes, and 1:N relationships with link attributes."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Departamento {
  id_departamento chave
  nome_departamento
  sigla
}

entidade Pessoa {
  cpf chave
  nome
  formacoes multivalorado
  email
}

entidade Produto {
  codigo_produto chave
  nome_produto
  preco_unitario
  quantidade_estoque
}

entidade Categoria {
  id_categoria chave
  nome_categoria
  descricao
}

relacionamento AtuaEm {
  cargo
  data_admissao
}

relacionamento PertenceA

relacionamento Vende {
  data_venda
  quantidade
}

Pessoa == AtuaEm : N
AtuaEm -- Departamento : 1

Produto == PertenceA : N
PertenceA -- Categoria : 1

Departamento -- Vende : 1
Vende == Produto : N`,
      en: `chenER
theme default
attribute_layout manual

entity Department {
  dept_id key
  dept_name
  code
}

entity Person {
  ssn key
  name
  degrees multivalued
  email
}

entity Product {
  product_code key
  product_name
  unit_price
  stock_quantity
}

entity Category {
  category_id key
  category_name
  description
}

relationship WorksIn {
  position
  hire_date
}

relationship BelongsTo

relationship Sells {
  sale_date
  quantity
}

Person == WorksIn : N
WorksIn -- Department : 1

Product == BelongsTo : N
BelongsTo -- Category : 1

Department -- Sells : 1
Sells == Product : N`
    }
  },
  {
    id: "miniworld-clinic",
    category: "miniworlds",
    badge: {
      "pt-br": "Minimundo Completo",
      en: "Complete Miniworld"
    },
    title: {
      "pt-br": "Clínica Médica",
      en: "Medical Clinic"
    },
    concept: {
      "pt-br": "Minimundo de atendimento hospitalar com Pacientes, Médicos e Consultas com atributos de diagnóstico e valor.",
      en: "Healthcare miniworld with Patients, Doctors, and Appointments with diagnosis and fee attributes."
    },
    notation: {
      "pt-br": "Entidades ligadas por relacionamento N:M com atributos próprios da consulta.",
      en: "Entities linked by N:M relationship with appointment-specific attributes."
    },
    code: {
      "pt-br": `chenER
tema default
layout_atributos manual

entidade Paciente {
  cpf chave
  nome
  telefones multivalorado
  convenio
}

entidade Medico {
  crm chave
  nome
  especialidade
}

relacionamento Consulta {
  data_hora
  diagnostico
  valor_consulta
}

Paciente -- Consulta : N
Consulta -- Medico : M`,
      en: `chenER
theme default
attribute_layout manual

entity Patient {
  patient_id key
  full_name
  phones multivalued
  health_insurance
}

entity Doctor {
  license_no key
  doctor_name
  specialty
}

relationship Appointment {
  datetime
  diagnosis
  consultation_fee
}

Patient -- Appointment : N
Appointment -- Doctor : M`
    }
  },
  {
    id: "logical-blank",
    category: "logical",
    badge: {
      "pt-br": "Lógico em Branco",
      en: "Blank Logical"
    },
    title: {
      "pt-br": "Diagrama Lógico em Branco",
      en: "Blank Logical Diagram"
    },
    concept: {
      "pt-br": "Inicia um Modelo Lógico Relacional limpo, pronto para criar tabelas, colunas tipadas, chaves PK/FK e relacionamentos.",
      en: "Starts a clean Relational Logical Model ready to add tables, typed columns, PK/FK constraints, and relationships."
    },
    notation: {
      "pt-br": "Cabeçalho modeloLogico com notação dupla (Pé-de-Galinha + (min,max)).",
      en: "logicalER header with dual notation (Crow's Foot + (min,max))."
    },
    code: {
      "pt-br": `modeloLogico
tema default
notacao both
`,
      en: `logicalER
theme default
notation both
`
    }
  },
  {
    id: "logical-1n-orders",
    category: "logical",
    badge: {
      "pt-br": "Lógico 1:N",
      en: "Logical 1:N"
    },
    title: {
      "pt-br": "Modelo Lógico: Cliente e Pedido (1:N)",
      en: "Logical Model: Customer & Order (1:N)"
    },
    concept: {
      "pt-br": "Exemplo clássico de relacionamento 1:N no modelo relacional: a chave primária de Cliente migra como chave estrangeira (FK) na tabela Pedido.",
      en: "Classic 1:N relational model: Customer's primary key migrates as a foreign key (FK) inside the Order table."
    },
    notation: {
      "pt-br": "Tabelas com badges PK/FK/NN/UQ conectadas por ||..o{ (não-identificador 1 para 0..N).",
      en: "Tables with PK/FK/NN/UQ badges connected via ||..o{ (non-identifying 1 to 0..N)."
    },
    code: {
      "pt-br": `modeloLogico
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

Cliente ||..o{ Pedido : "realiza"`,
      en: `logicalER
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

Customer ||..o{ Order : "places"`
    }
  },
  {
    id: "logical-nm-ecommerce",
    category: "logical",
    badge: {
      "pt-br": "Lógico N:M",
      en: "Logical N:M"
    },
    title: {
      "pt-br": "Modelo Lógico: Tabela Associativa (N:M)",
      en: "Logical Model: Associative Table (N:M)"
    },
    concept: {
      "pt-br": "No modelo relacional, relacionamentos N:M viram uma tabela associativa (ItemPedido) com chave primária composta formada pelas duas chaves estrangeiras (PK + FK).",
      en: "In relational databases, N:M relationships become an associative table (OrderItem) with a composite primary key composed of both foreign keys (PK + FK)."
    },
    notation: {
      "pt-br": "Relações identificadoras (linha sólida --) apontando para colunas [pk, fk] na tabela associativa.",
      en: "Identifying relationships (solid line --) pointing to [pk, fk] columns in the associative table."
    },
    code: {
      "pt-br": `modeloLogico
tema default
notacao both

tabela Pedido [pos: 180, 220] {
  id_pedido: int [pk, not null]
  data_pedido: date [not null]
  status: varchar(30) [not null]
}

tabela ItemPedido [pos: 540, 220] {
  id_pedido: int [pk, fk, not null]
  id_produto: int [pk, fk, not null]
  quantidade: int [not null]
  preco_unit: decimal(10,2) [not null]
}

tabela Produto [pos: 900, 220] {
  id_produto: int [pk, not null]
  nome: varchar(120) [not null]
  estoque: int [not null]
}

Pedido ||--|{ ItemPedido : "contem"
Produto ||--o{ ItemPedido : "referencia"`,
      en: `logicalER
theme default
notation both

table Order [pos: 180, 220] {
  order_id: int [pk, not null]
  order_date: date [not null]
  status: varchar(30) [not null]
}

table OrderItem [pos: 540, 220] {
  order_id: int [pk, fk, not null]
  product_id: int [pk, fk, not null]
  quantity: int [not null]
  unit_price: decimal(10,2) [not null]
}

table Product [pos: 900, 220] {
  product_id: int [pk, not null]
  name: varchar(120) [not null]
  stock: int [not null]
}

Order ||--|{ OrderItem : "contains"
Product ||--o{ OrderItem : "referenced by"`
    }
  }
];
