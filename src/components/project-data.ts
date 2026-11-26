export type Locale = 'pt' | 'en';
type Copy = Record<Locale, string>;
export type Project = {
  id: string; name: string; logo: string; category: Copy; description: Copy; status: Copy;
  role: Copy; stack: string[]; image: string; film?: string; duration?: string;
  url?: string; source?: string; challenge: Copy; architecture: Copy;
  built: Record<Locale, string[]>; gallery: string[]; accent: string;
  diagram?: string[][];
  outcome?: Copy;
};
const allProjects: Project[] = [
  {
    id: 'vettano', name: 'Vettano', logo:'/media/brands/vettano.svg', category: {pt:'Jogo social · tempo real',en:'Social game · real time'},
    description: {pt:'Um ateliê onde desenhar vira uma experiência compartilhada. Um mundo em 2.5D, sustentado por uma arquitetura de serviços em Go.',en:'An atelier where drawing becomes a shared experience. A 2.5D world, supported by a Go services architecture.'},
    status: {pt:'No ar · reboot em Godot/C#',en:'Live · Godot/C# reboot'}, role:{pt:'Fundador · design e engenharia',en:'Founder · design & engineering'},
    stack:['Godot / C#','Go','PostgreSQL','Redis','NATS','Kubernetes','AWS'],
    image:'/media/cases/vettano-capa.webp',film:'/films/vettano.mp4',duration:'02:03',url:'https://vettano.com',accent:'#dcb166',
    challenge:{pt:'Fazer clientes e serviços concordarem sobre o estado de uma partida em tempo real, sem perder o cuidado com a experiência visual.',en:'Keep clients and services in agreement on real-time match state, while giving the visual experience the same care.'},
    architecture:{pt:'Mais de dez microsserviços em Go organizam autenticação, lobby, partidas e recursos sociais. PostgreSQL, Redis e NATS apoiam persistência, estado e comunicação. O cliente, antes em React, está sendo reconstruído em Godot/C# com direção visual 2.5D. Kubernetes, AWS e Cloudflare fazem parte do trabalho de infraestrutura. A arquitetura foi projetada para evoluir com a demanda do produto.',en:'More than ten Go microservices organize authentication, lobbies, matches and social features. PostgreSQL, Redis and NATS support persistence, state and communication. Previously built in React, the client is being rebuilt in Godot/C# with a 2.5D visual direction. Infrastructure work includes Kubernetes, AWS and Cloudflare. The architecture was designed to evolve with product demand.'},
    built:{pt:['Arquitetura e implementação dos serviços de backend.','Cliente Godot/C#, interface e direção visual do reboot.','Integração entre partidas, recursos sociais e operação da infraestrutura.'],en:['Backend services architecture and implementation.','Godot/C# client, interface and reboot visual direction.','Integration of matches, social features and infrastructure operations.']},
    gallery:['/media/cinema/vettano-home.webp','/media/cinema/vettano-gallery.webp','/media/vettano-dev.webp'],
  },
  {
    id:'zapyflow',name:'Zapyflow', logo:'/media/brands/zapyflow.svg',category:{pt:'SaaS · automação e IA',en:'SaaS · automation & AI'},
    description:{pt:'Conversas, agentes e operação no mesmo lugar. Atendimento pelo WhatsApp com IA, CRM e automações visuais.',en:'Conversations, agents and operations in one place. WhatsApp support with AI, CRM and visual automation.'},
    status:{pt:'No ar · desenvolvimento contínuo',en:'Live · ongoing development'},role:{pt:'Fundador · produto e engenharia',en:'Founder · product & engineering'},
    stack:['React','TypeScript','Fastify','Prisma','BullMQ','WhatsApp API'],image:'/media/cases/zapyflow-capa.webp',film:'/films/zapyflow.mp4',duration:'02:00',url:'https://zapyflow.com.br',accent:'#d3ef70',
    challenge:{pt:'Conectar conversas, leads e automações sem perder o contexto quando o atendimento passa para uma pessoa.',en:'Connect conversations, leads and automation without losing context when a human takes over.'},
    architecture:{pt:'O frontend em React organiza a operação. A API em TypeScript/Fastify conecta persistência com Prisma, filas e integrações de mensagens. Agentes com base de conhecimento e fluxos visuais trabalham junto ao atendimento humano. Falhas de integração, estado da conversa e retomada fazem parte do desenho do sistema.',en:'The React frontend organizes operations. A TypeScript/Fastify API connects Prisma persistence, queues and messaging integrations. Knowledge-based agents and visual flows work alongside human support. Integration failures, conversation state and recovery are part of the system design.'},
    built:{pt:['Painel de atendimento, CRM e editor visual de fluxos.','Backend, integrações de mensagens e agentes de IA.','Deploy, monitoramento e operação técnica do produto.'],en:['Support dashboard, CRM and visual flow editor.','Backend, messaging integrations and AI agents.','Deployment, monitoring and technical operations.']},
    gallery:['/media/cinema/zapyflow-conversation.webp','/media/cinema/zapyflow-channels.webp'],
  },
  {
    id:'orvunia',name:'Orvunia', logo:'/media/brands/orvunia.svg',category:{pt:'Desktop · IA contextual',en:'Desktop · contextual AI'},
    description:{pt:'Uma camada de assistência ao lado da conversa. Experiência desktop que reúne contexto, transcrição e modelos de IA.',en:'An assistance layer alongside the conversation. A desktop experience bringing context, transcription and AI models together.'},
    status:{pt:'No ar · código aberto',en:'Live · open source'},role:{pt:'Produto próprio · design e engenharia',en:'Independent product · design & engineering'},
    stack:['TypeScript','Bun','Elysia','SQLite','PostgreSQL','LLMs'],image:'/media/cinema/orvunia-poster.webp',film:'/films/orvunia.mp4',duration:'00:42',url:'https://orvunia.com',source:'https://github.com/c7bc/orvunia',accent:'#93cbb5',
    challenge:{pt:'Reunir contexto e assistência em uma interface desktop leve, sem transformar a conversa em uma tela de configurações.',en:'Bring context and assistance into a focused desktop interface without turning the conversation into a settings screen.'},
    architecture:{pt:'A experiência reúne transcrição, contexto de conversas, respostas e histórico. O ecossistema usa TypeScript/Bun, APIs em Elysia, SQLite e PostgreSQL em seus respectivos componentes. O núcleo público e os serviços cloud têm responsabilidades distintas.',en:'The experience combines transcription, conversation context, responses and history. The ecosystem uses TypeScript/Bun, Elysia APIs, SQLite and PostgreSQL across its components. The public core and cloud services have distinct responsibilities.'},
    built:{pt:['Experiência desktop, onboarding e configurações.','Integração de modelos de IA e contexto de conversas.','Organização entre núcleo público e serviços cloud.'],en:['Desktop experience, onboarding and preferences.','AI model and conversation-context integration.','Separation of the public core and cloud services.']},
    gallery:['/media/cinema/orvunia-home.webp','/media/cinema/orvunia-settings.webp'],
  },
  {
    id:'kalevo',name:'Kalevo', logo:'/media/brands/kalevo.svg',category:{pt:'Eventos · ingressos',en:'Events · ticketing'},
    description:{pt:'Da descoberta do evento ao controle de acesso. Plataforma de ingressos, gestão e streaming, antes chamada Bregashow.',en:'From discovering an event to entry control. A ticketing, management and streaming platform, formerly Bregashow.'},
    status:{pt:'Projeto comercial encerrado',en:'Commercial project discontinued'},role:{pt:'Sócio · toda a parte técnica',en:'Partner · full technical responsibility'},stack:['Next.js','TypeScript','Supabase','PostgreSQL','Mux'],image:'/media/cases/kalevo-capa.webp',film:'/films/kalevo.mp4',duration:'01:44',url:'https://kalevo.com.br',accent:'#a7a4e0',
    challenge:{pt:'Conectar publicação de eventos, venda de ingressos e operação de acesso em uma experiência consistente.',en:'Connect event publication, ticket sales and entry operations in a consistent experience.'},
    architecture:{pt:'Next.js/TypeScript no frontend, Supabase/PostgreSQL para os dados, Mux para streaming e QR code para validação de acesso. O domínio preserva uma versão do produto; não representa continuidade comercial.',en:'Next.js/TypeScript frontend, Supabase/PostgreSQL data, Mux streaming and QR-code entry validation. The domain preserves a version of the product, without implying ongoing commercial operations.'},
    built:{pt:['Frontend público e painel de gestão.','Fluxos de ingressos e validação por QR code.','Integrações de dados e streaming.'],en:['Public frontend and management dashboard.','Ticketing and QR-code validation flows.','Data and streaming integrations.']},gallery:['/media/kalevo.jpg'],
  },
  {
    id:'infinity',name:'Infinity Boost', logo:'/media/brands/infinity.svg',category:{pt:'Marketplace · jogos',en:'Marketplace · games'},
    description:{pt:'Ofertas, pedidos, pagamentos e conversas em um marketplace de serviços para jogos.',en:'Offers, orders, payments and conversations in a marketplace for gaming services.'},
    status:{pt:'Projeto comercial encerrado',en:'Commercial project discontinued'},role:{pt:'Sócio · toda a parte técnica',en:'Partner · full technical responsibility'},stack:['Next.js','Go / Gin','PostgreSQL','WebSocket','Stripe'],image:'/media/infinity-home.jpg',accent:'#b7c7ec',
    challenge:{pt:'Conectar compradores e prestadores ao longo da negociação e da entrega de um serviço.',en:'Connect buyers and providers throughout the negotiation and delivery of a service.'},
    architecture:{pt:'Frontend Next.js e API Go/Gin. PostgreSQL para persistência, WebSocket para comunicação e Stripe para pagamentos. As capturas registram o produto construído, sem representar operação atual.',en:'Next.js frontend and Go/Gin API. PostgreSQL persistence, WebSocket communication and Stripe payments. The captures document the built product, without implying current operations.'},
    built:{pt:['Frontend, backend e ferramentas administrativas.','Fluxos de ofertas, pedidos e comunicação.','Pagamentos e operação técnica.'],en:['Frontend, backend and administrative tools.','Offers, orders and communication flows.','Payments and technical operations.']},gallery:['/media/infinity-order.jpg','/media/infinity-offer.jpg'],
  },
  {
    "id": "radialistas",
    "film": "/films/radialistas.mp4",
    "duration": "01:38",
    "name": "Sindicato dos Radialistas",
    "logo": "/media/cases/radialistas-capa.webp",
    "category": {
      "pt": "Freelance · CMS",
      "en": "Freelance · CMS"
    },
    "description": {
      "pt": "Portal institucional para a categoria, com notícias, informações sobre o sindicato e áreas de serviço.",
      "en": "A union website with news, information about the organization, and member services."
    },
    "status": {
      "pt": "Site acessível em 26/11/2026",
      "en": "Site accessible on 26 Nov 2026"
    },
    "role": {
      "pt": "Freelance · frontend e integração de conteúdo",
      "en": "Freelance · frontend and content integration"
    },
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Payload CMS",
      "PostgreSQL"
    ],
    "image": "/media/cases/radialistas-capa.webp",
    "url": "https://sindicato-radialista.vercel.app",
    "source": "https://github.com/c7bc/sindicato-radialista",
    "accent": "#d4a261",
    "challenge": {
      "pt": "Organizar notícias e caminhos de atendimento para que o trabalhador encontre informações em poucos passos.",
      "en": "Organize news and service routes so workers can find information in a few steps."
    },
    "built": {
      "pt": [
        "Página inicial, listagem de notícias e navegação.",
        "Interface institucional e integração com o CMS."
      ],
      "en": [
        "Homepage, news listing, and navigation.",
        "Institutional website and CMS integration."
      ]
    },
    "gallery": [
      "/media/cases/radialistas-capa.webp"
    ],
    "architecture": {
      "pt": "O site tem interface em Next.js e TypeScript. O conteúdo vem de uma instalação compartilhada de Payload CMS com PostgreSQL.",
      "en": "A Next.js and TypeScript interface with content from a shared Payload CMS deployment backed by PostgreSQL."
    },
    "diagram": [
      [
        "Next.js",
        "TypeScript"
      ],
      [
        "Payload CMS"
      ],
      [
        "PostgreSQL"
      ]
    ]
  },
  {
    "id": "sindesc-pa",
    "film": "/films/sindesc-pa.mp4",
    "duration": "01:34",
    "name": "SINDESC-PA",
    "logo": "/media/cases/sindesc-pa-capa.webp",
    "category": {
      "pt": "Freelance · CMS",
      "en": "Freelance · CMS"
    },
    "description": {
      "pt": "Site institucional com notícias, conteúdo da entidade e acesso a serviços para a categoria.",
      "en": "An institutional site for the union, with news and access to member resources."
    },
    "status": {
      "pt": "Site acessível em 26/11/2026",
      "en": "Site accessible on 26 Nov 2026"
    },
    "role": {
      "pt": "Freelance · frontend e integração de conteúdo",
      "en": "Freelance · frontend and content integration"
    },
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Payload CMS",
      "PostgreSQL"
    ],
    "image": "/media/cases/sindesc-pa-capa.webp",
    "url": "https://sindesc-pa.vercel.app",
    "source": "https://github.com/c7bc/sindesc-pa",
    "accent": "#8fc7a3",
    "challenge": {
      "pt": "Reaproveitar uma base editorial sem tirar do sindicato sua identidade e os próprios caminhos de navegação.",
      "en": "Reuse an editorial foundation while preserving the union’s identity and its own navigation paths."
    },
    "built": {
      "pt": [
        "Interface responsiva e estrutura editorial.",
        "Integração do site com o painel de conteúdo compartilhado."
      ],
      "en": [
        "Responsive interface and editorial structure.",
        "Integration with the shared content dashboard."
      ]
    },
    "gallery": [
      "/media/cases/sindesc-pa-capa.webp"
    ],
    "architecture": {
      "pt": "O site tem interface em Next.js e TypeScript. O conteúdo vem de uma instalação compartilhada de Payload CMS com PostgreSQL.",
      "en": "A Next.js and TypeScript interface with content from a shared Payload CMS deployment backed by PostgreSQL."
    },
    "diagram": [
      [
        "Next.js",
        "TypeScript"
      ],
      [
        "Payload CMS"
      ],
      [
        "PostgreSQL"
      ]
    ]
  },
  {
    "id": "sitibegam",
    "film": "/films/sitibegam.mp4",
    "duration": "01:33",
    "name": "SITIBEGAM",
    "logo": "/media/cases/sitibegam-capa.webp",
    "category": {
      "pt": "Freelance · CMS",
      "en": "Freelance · CMS"
    },
    "description": {
      "pt": "Site institucional com notícias, páginas informativas e caminhos de atendimento ao trabalhador.",
      "en": "An institutional site with news, information pages, and routes to worker services."
    },
    "status": {
      "pt": "Site acessível em 26/11/2026",
      "en": "Site accessible on 26 Nov 2026"
    },
    "role": {
      "pt": "Freelance · frontend e integração de conteúdo",
      "en": "Freelance · frontend and content integration"
    },
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Payload CMS",
      "PostgreSQL"
    ],
    "image": "/media/cases/sitibegam-capa.webp",
    "url": "https://sitibegam.vercel.app",
    "source": "https://github.com/c7bc/sitibegam",
    "accent": "#9eb8ea",
    "challenge": {
      "pt": "Dar autonomia à equipe editorial e manter o acesso ao conteúdo simples para quem visita pelo celular.",
      "en": "Give the editorial team control while keeping information easy to reach on mobile."
    },
    "built": {
      "pt": [
        "Site responsivo, conteúdo institucional e navegação.",
        "Integração com o CMS compartilhado entre os projetos sindicais."
      ],
      "en": [
        "Responsive site, institutional content, and navigation.",
        "Integration with the CMS shared by the union projects."
      ]
    },
    "gallery": [
      "/media/cases/sitibegam-capa.webp"
    ],
    "architecture": {
      "pt": "O site tem interface em Next.js e TypeScript. O conteúdo vem de uma instalação compartilhada de Payload CMS com PostgreSQL.",
      "en": "A Next.js and TypeScript interface with content from a shared Payload CMS deployment backed by PostgreSQL."
    },
    "diagram": [
      [
        "Next.js",
        "TypeScript"
      ],
      [
        "Payload CMS"
      ],
      [
        "PostgreSQL"
      ]
    ]
  },
  {
    "id": "bolao-online",
    "name": "Bolão Online",
    "logo": "/media/cases/bolao-online-capa.webp",
    "category": {
      "pt": "Web · concursos e bolões",
      "en": "Web · draws and pools"
    },
    "description": {
      "pt": "Interface web para consultar concursos e organizar a experiência em torno de bolões.",
      "en": "A web interface to explore draws and organize the pool experience."
    },
    "status": {
      "pt": "Registro do projeto",
      "en": "Project record"
    },
    "outcome": {
      "pt": "Este case documenta o trabalho e o código disponível.",
      "en": "This case documents the work and the available code."
    },
    "role": {
      "pt": "Engenharia de produto",
      "en": "Product engineering"
    },
    "stack": [
      "Next.js",
      "React",
      "Chakra UI",
      "React Hook Form"
    ],
    "image": "/media/cases/bolao-online-capa.webp",
    "source": "https://github.com/c7bc/bolao-frontend",
    "challenge": {
      "pt": "Deixar claro o que pertence à consulta pública e o que exige acesso à conta.",
      "en": "Make it clear which flows are public and which require account access."
    },
    "architecture": {
      "pt": "Aplicação Next.js com Chakra UI, formulários React e integração documentada com Mercado Pago. Este case registra a interface e a arquitetura.",
      "en": "A Next.js application with Chakra UI, React forms and a documented Mercado Pago integration. This case records the interface and architecture."
    },
    "built": {
      "pt": [
        "Interface web e navegação de concursos.",
        "Fluxos de registro, autenticação e área de usuário."
      ],
      "en": [
        "Web interface and draw navigation.",
        "Registration, authentication and user area."
      ]
    },
    "gallery": [
      "/media/cases/bolao-online-capa.webp"
    ],
    "accent": "#a9d784",
    "diagram": [
      [
        "Next.js",
        "Chakra UI"
      ],
      [
        "Concursos",
        "Conta"
      ],
      [
        "Integração de pagamento"
      ]
    ]
  },
  {
    "id": "loanshark",
    "name": "LoanShark",
    "logo": "/media/cases/loanshark-capa.webp",
    "category": {
      "pt": "Web3 · interface e integração",
      "en": "Web3 · interface & integration"
    },
    "description": {
      "pt": "Interface Web3 com conexão a carteiras Solana e serviços para a aplicação.",
      "en": "A Web3 interface with Solana wallet connectivity and application services."
    },
    "status": {
      "pt": "Registro do projeto",
      "en": "Project record"
    },
    "outcome": {
      "pt": "Este case documenta o trabalho e o código disponível.",
      "en": "This case documents the work and the available code."
    },
    "role": {
      "pt": "Engenharia de produto",
      "en": "Product engineering"
    },
    "stack": [
      "Next.js",
      "React",
      "Express",
      "Supabase",
      "Solana"
    ],
    "image": "/media/cases/loanshark-capa.webp",
    "source": "https://github.com/c7bc/loanshark",
    "challenge": {
      "pt": "Conectar a interface ao estado da carteira e dar retorno claro em cada etapa.",
      "en": "Tie the interface to wallet state and show clear feedback at every step."
    },
    "architecture": {
      "pt": "Frontend Next.js e Node/Express no backend, com Supabase e SDKs ligados a Solana na base de código.",
      "en": "Next.js frontend and a Node/Express backend, with Supabase and Solana SDKs in the codebase."
    },
    "built": {
      "pt": [
        "Interface de carteira e componentes de administração.",
        "Integração entre cliente, backend e estado do usuário."
      ],
      "en": [
        "Wallet interface and administration components.",
        "Integration between the client, backend and user state."
      ]
    },
    "gallery": [
      "/media/cases/loanshark-capa.webp"
    ],
    "accent": "#81cce8",
    "diagram": [
      [
        "Next.js",
        "React"
      ],
      [
        "Express",
        "Supabase"
      ],
      [
        "Solana"
      ]
    ]
  },
  {
    "id": "libertycoin",
    "name": "LibertyCoin",
    "logo": "/media/cases/libertycoin-capa.webp",
    "category": {
      "pt": "Web3 · interface de pré-venda",
      "en": "Web3 · presale interface"
    },
    "description": {
      "pt": "Registro de um projeto Web3 com interface de pré-venda e integração com carteiras.",
      "en": "A record of a Web3 project with a presale interface and wallet integrations."
    },
    "status": {
      "pt": "Registro do projeto",
      "en": "Project record"
    },
    "outcome": {
      "pt": "Este case documenta o trabalho e o código disponível.",
      "en": "This case documents the work and the available code."
    },
    "role": {
      "pt": "Engenharia de produto",
      "en": "Product engineering"
    },
    "stack": [
      "Next.js",
      "React",
      "Express",
      "Prisma",
      "PostgreSQL"
    ],
    "image": "/media/cases/libertycoin-capa.webp",
    "source": "https://github.com/c7bc/libertycoin",
    "challenge": {
      "pt": "Deixar a fase da campanha e o estado da interface claros ao longo do fluxo.",
      "en": "Make the campaign phase and interface state clear throughout the flow."
    },
    "architecture": {
      "pt": "Cliente Next.js e backend Node/Express. A documentação e o código mostram integrações com carteiras, fases e persistência com Prisma/PostgreSQL.",
      "en": "A Next.js client and Node/Express backend. The documentation and code show wallet integrations, phases and Prisma/PostgreSQL persistence."
    },
    "built": {
      "pt": [
        "Interface pública e fluxo de fases.",
        "Integrações de carteira e registro no backend."
      ],
      "en": [
        "Public interface and campaign phase flow.",
        "Wallet integrations and backend persistence."
      ]
    },
    "gallery": [],
    "accent": "#daca83",
    "diagram": [
      [
        "Next.js",
        "React"
      ],
      [
        "Express",
        "Fases"
      ],
      [
        "Prisma",
        "PostgreSQL"
      ]
    ]
  },
  {
    "id": "tradeping",
    "name": "TradePing / TradingAlive",
    "logo": "/media/cases/tradeping-capa.webp",
    "category": {
      "pt": "Mobile · alertas de mercado",
      "en": "Mobile · market alerts"
    },
    "description": {
      "pt": "Aplicativo de alertas com watchlist, gráficos e notificações. TradingAlive é o nome exibido no app.",
      "en": "A market alert app with a watchlist, charts and notifications. TradingAlive is the in-app name."
    },
    "status": {
      "pt": "Registro do projeto",
      "en": "Project record"
    },
    "outcome": {
      "pt": "Este case documenta o trabalho e o código disponível.",
      "en": "This case documents the work and the available code."
    },
    "role": {
      "pt": "Engenharia de produto",
      "en": "Product engineering"
    },
    "stack": [
      "Flutter",
      "Dart",
      "Fastify",
      "Prisma",
      "WebSockets",
      "Firebase"
    ],
    "image": "/media/cases/tradeping-capa.webp",
    "source": "https://github.com/c7bc/tradeping",
    "challenge": {
      "pt": "Separar observação de mercado, configuração de alertas e notificações numa interface mobile.",
      "en": "Separate market watching, alert setup and notifications in a mobile interface."
    },
    "architecture": {
      "pt": "Cliente Flutter/Dart com WebSockets, gráficos e Firebase Cloud Messaging. O repositório inclui serviços Fastify com Prisma e integração com TradingView.",
      "en": "Flutter/Dart client with WebSockets, charts and Firebase Cloud Messaging. The repository includes Fastify services with Prisma and TradingView integration."
    },
    "built": {
      "pt": [
        "Watchlist, gráficos e configuração de alertas no app.",
        "Integrações de notificação e eventos de mercado."
      ],
      "en": [
        "Watchlist, charts and alert configuration in the app.",
        "Notification and market event integrations."
      ]
    },
    "gallery": [],
    "accent": "#a6b5f5",
    "diagram": [
      [
        "Flutter",
        "Dart"
      ],
      [
        "Fastify",
        "WebSockets"
      ],
      [
        "Prisma",
        "Firebase"
      ]
    ]
  },
];

// Temporarily omit this case from the public portfolio.
export const projects = allProjects.filter(project => project.id !== 'orvunia');
