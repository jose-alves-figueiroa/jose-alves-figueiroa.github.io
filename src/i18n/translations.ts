export const translations = {
  en: {
    title: "Tech Lead",
    about: "Backend-focused software engineer and platform tech lead. I build and operate business-critical workflows for billing and legal automation, and lead platform integrations and authentication work.",
    sections: {
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      skills: "Skills",
      languages: "Languages",
      interests: "Interests",
    },
    scheduling: {
      title: "Schedule a Call",
      cta: "Schedule a call",
      options: [
        { label: "Quick chat", description: "15min" },
        { label: "Conversation", description: "30min" },
        { label: "Meeting", description: "1h" },
      ],
    },
    skillsSearch: "Search my experience",
    skillsSearchMobile: "Search for a tech...",
    skillsSearchNoResults: "Didn't find the tech you were looking for? Check my LinkedIn, my résumé, or send me a message. I may have forgotten to list it here.",
    cvDownload: "Resume",
    location: "Recife, Brazil",
    months: {
      "Jan": "Jan", "Feb": "Feb", "Mar": "Mar", "Apr": "Apr", "May": "May", "Jun": "Jun",
      "Jul": "Jul", "Aug": "Aug", "Sep": "Sep", "Oct": "Oct", "Nov": "Nov", "Dec": "Dec",
    },
    institutions: {
      "Federal University of Pernambuco": "Federal University of Pernambuco",
      "Polytech Côte D'Azur": "Polytech Côte D'Azur",
    },
    countries: {
      "Brazil": "Brazil",
      "France": "France",
    },
    languageNames: {
      "Portuguese": "Portuguese",
      "English": "English",
      "French": "French",
    },
    languageLevels: {
      "Native": "Native",
      "Advanced": "Advanced",
      "Fluent": "Fluent",
    },
    present: "Present",
    experience: {
      jusfy: {
        positions: [
          {
            role: "Tech Lead, Platform Squad",
            highlights: [
              "Contribute to B2B and B2B2B from the Platform team. Designed the tenant architecture, implemented account administration workflows, and helped build credit accounting and consumption.",
              "Designed and led the migration to centralized single sign-on (SSO) using OAuth 2.0 and JWKS, and built dashboards to measure login completion by cohort and identify drop-off by step across more than 10,600 daily logins.",
              "Designed and led the rollout of endpoint-level authorization with new roles, replacing a two-role access model in the fintech operation.",
              "Led the data lake to CRM integration, which synchronizes hundreds of thousands of records per day.",
              "Lead a platform team of four engineers working on a legal technology product with approximately 15,000 monthly active users.",
            ],
          },
          {
            role: "Senior Software Engineer",
            highlights: [
              "Built a churn recovery campaign system with dynamic offers, reactivating thousands of paying users",
              "Led migration of the invoicing provider to a queue-driven architecture, scaling to thousands of invoices per day",
              "Contributed to system design discussions focused on reliability and scalability of event-driven workflows",
            ],
          },
        ],
      },
      beyond: {
        role: "Backend Developer",
        highlights: [
          "Technical owner of legal automation platform, as it grew from 10 to nearly 200 client contracts",
          "Built and maintained legal automation flows with Node.js, Puppeteer and BullMQ, achieving 2,000+ daily runs",
          "Fixed critical failures increasing automation success rate by 10+ percentage points",
          "Modernized NodeJS codebase, tripling startup speed and improving developer experience",
          "Implemented observability features (metrics and alerts), reducing incident detection and resolution time",
        ],
      },
      navalport1: {
        role: "Fullstack Developer",
        highlights: [
          "Led development of mooring monitoring system, reducing maneuvering risks and equipment wear",
          "Built AIS-based vessel tracking system for real-time port operations and logistics",
          "Developed interactive dashboards with D3.js improving security team efficiency",
          "Introduced Swagger and AWS SAM, standardizing APIs and implementing Infrastructure as Code",
        ],
      },
      ausy: {
        role: "IoT Engineer",
        highlights: [
          "Consultant at Orange working on Test as a Service platform for SmartTV end-to-end testing",
          "Proposed architectures, data models and network configurations for existing infrastructure",
          "Fullstack development with AWS, Angular, Java and Node.js",
        ],
      },
      navalport2: {
        role: "Fullstack Developer",
        highlights: [
          "Developed and deployed software and physical systems for port security and intelligence",
          "Built vessel arrival detection using AIS, mooring monitoring, and maneuver planning features",
        ],
      },
      navalport3: {
        role: "Fullstack Developer",
        type: "Internship",
        highlights: [
          "Backend and frontend development for port management systems",
        ],
      },
    },
    projects: {
      cargosight: {
        description: "B2B SaaS using computer vision to monitor industrial areas and detect operational risks in real time: missing PPE, hazardous zones, suspended load movement.",
        highlights: [
          "Won 2nd place in University of Pernambuco's innovation program",
          "Validated PoC at Gerdau's steel plant, later sold to two ports",
          "Integrated IP cameras, CNNs, and IoT layers for automated alerts",
        ],
      },
    },
    education: {
      master: {
        degree: "Master's in Computer Engineering",
        highlights: [
          "Exchange Program",
          "Research on Simulation and Testing for Autonomous Vehicles with Inria",
        ],
      },
      bachelor: {
        degree: "Bachelor's in Computer Engineering",
        highlights: [
          "Teaching Assistant in Logic and Computation Theory",
          "Scientific Research in Logic",
        ],
      },
    },
    interests: {
      title: "Personal Interests",
      items: [
        "Theology (Reformed Christian)",
        "Jiu Jitsu, Boxing and Judo",
        "Languages and linguistics",
        "Cooking",
      ],
    },
  },
  pt: {
    title: "Tech Lead",
    about: "Engenheiro de software com foco em backend e líder técnico de plataforma. Desenvolvo e opero fluxos críticos de faturamento e automação jurídica, além de liderar integrações e iniciativas de autenticação.",
    sections: {
      experience: "Experiência",
      projects: "Projetos",
      education: "Formação",
      skills: "Habilidades",
      languages: "Idiomas",
      interests: "Interesses",
    },
    scheduling: {
      title: "Agende uma Conversa",
      cta: "Agendar conversa",
      options: [
        { label: "Conversa rápida", description: "15min" },
        { label: "Conversa", description: "30min" },
        { label: "Reunião", description: "1h" },
      ],
    },
    skillsSearch: "Procure por minhas experiências",
    skillsSearchMobile: "Busque uma tecnologia...",
    skillsSearchNoResults: "Não achou a tecnologia que está procurando? Verifique meu LinkedIn, meu currículo ou me mande uma mensagem. Posso ter deixado algo de fora aqui.",
    cvDownload: "Currículo",
    location: "Recife, Brasil",
    months: {
      "Jan": "Jan", "Feb": "Fev", "Mar": "Mar", "Apr": "Abr", "May": "Mai", "Jun": "Jun",
      "Jul": "Jul", "Aug": "Ago", "Sep": "Set", "Oct": "Out", "Nov": "Nov", "Dec": "Dez",
    },
    institutions: {
      "Federal University of Pernambuco": "Universidade Federal de Pernambuco",
      "Polytech Côte D'Azur": "Polytech Côte D'Azur",
    },
    countries: {
      "Brazil": "Brasil",
      "France": "França",
    },
    languageNames: {
      "Portuguese": "Português",
      "English": "Inglês",
      "French": "Francês",
    },
    languageLevels: {
      "Native": "Nativo",
      "Advanced": "Avançado",
      "Fluent": "Fluente",
    },
    present: "Atual",
    experience: {
      jusfy: {
        positions: [
          {
            role: "Tech Lead, Squad de Plataforma",
            highlights: [
              "Atuo nas frentes B2B e B2B2B pelo time de Plataforma. Arquitetei o sistema de tenants, implementei fluxos de administração de contas e contribuí para a contabilização e o consumo de créditos.",
              "Arquitetei e liderei a migração para um login único (SSO) centralizado, com OAuth 2.0 e validação de tokens via JWKS. Construí painéis para medir a conclusão do login por coorte e identificar etapas de abandono em um volume superior a 10,6 mil logins por dia.",
              "Arquitetei e liderei a migração de um modelo de acesso com dois papéis para autorização por endpoint com novos papéis, em uso na operação de fintech.",
              "Liderei a integração entre o data lake e o CRM, que sincroniza centenas de milhares de registros por dia.",
              "Lidero um time de plataforma com quatro engenheiros em um produto jurídico com cerca de 15 mil usuários ativos mensais.",
            ],
          },
          {
            role: "Engenheiro de Software Sênior",
            highlights: [
              "Construí um sistema de campanhas de recuperação de churn com ofertas dinâmicas, reativando milhares de usuários pagantes",
              "Liderei a migração do provedor de notas fiscais para uma arquitetura orientada a filas, escalando para milhares de notas por dia",
              "Contribuí em discussões de arquitetura focadas em confiabilidade e escalabilidade de fluxos orientados a eventos",
            ],
          },
        ],
      },
      beyond: {
        role: "Desenvolvedor Backend",
        highlights: [
          "Responsável técnico da plataforma de automação jurídica, durante o crescimento de 10 para quase 200 contratos de clientes",
          "Desenvolvi e mantive fluxos de automação com Node.js, Puppeteer e BullMQ, alcançando mais de 2.000 execuções diárias",
          "Corrigi falhas críticas que aumentaram a taxa de sucesso das automações em mais de 10 pontos percentuais",
          "Modernizei a base Node.js, triplicando o tempo de inicialização e melhorando significativamente a experiência dos desenvolvedores",
          "Implementei métricas, logs e alertas, reduzindo o tempo de detecção e resolução de incidentes",
        ],
      },
      navalport1: {
        role: "Desenvolvedor Fullstack",
        highlights: [
          "Liderei o desenvolvimento do sistema de monitoramento de atracação, reduzindo riscos operacionais e desgaste de equipamentos",
          "Criei um sistema de rastreamento de embarcações baseado em AIS, otimizando operações portuárias e previsibilidade logística",
          "Desenvolvi dashboards interativos com D3.js, aumentando a eficiência da equipe de segurança",
          "Introduzi Swagger e AWS SAM, padronizando APIs e estabelecendo Infrastructure as Code",
        ],
      },
      ausy: {
        role: "Engenheiro de IoT",
        highlights: [
          "Consultor na Orange trabalhando em uma plataforma de Test as a Service para testes end-to-end de apps SmartTV",
          "Propus arquiteturas, modelos de dados e configurações de rede alinhadas à infraestrutura existente",
          "Atuação fullstack com AWS, Angular, Java e Node.js",
        ],
      },
      navalport2: {
        role: "Desenvolvedor Fullstack",
        highlights: [
          "Desenvolvimento e implantação de sistemas de software e hardware para segurança e inteligência portuária",
          "Funcionalidades incluíam detecção de chegada de navios via AIS, monitoramento de atracação e suporte ao planejamento de manobras",
        ],
      },
      navalport3: {
        role: "Desenvolvedor Fullstack",
        type: "Estágio",
        highlights: [
          "Desenvolvimento backend e frontend para sistemas de gestão portuária",
        ],
      },
    },
    projects: {
      cargosight: {
        description: "SaaS B2B que utiliza visão computacional para monitoramento de áreas industriais e detecção de riscos operacionais em tempo real, como ausência de EPI, zonas perigosas e movimentação de carga suspensa.",
        highlights: [
          "2º lugar no programa de inovação da Universidade de Pernambuco",
          "PoC validada na usina da Gerdau e posteriormente comercializada para dois portos",
          "Integração de câmeras IP, CNNs e camada IoT para geração de alertas automáticos",
        ],
      },
    },
    education: {
      master: {
        degree: "Mestrado em Engenharia de Computação",
        highlights: [
          "Programa de intercâmbio",
          "Pesquisa em simulação e testes para veículos autônomos em parceria com o Inria",
        ],
      },
      bachelor: {
        degree: "Bacharelado em Engenharia de Computação",
        highlights: [
          "Monitoria em Lógica e Teoria da Computação",
          "Pesquisa científica na área de Lógica",
        ],
      },
    },
    interests: {
      title: "Interesses Pessoais",
      items: [
        "Teologia (Cristão Reformado)",
        "Jiu Jitsu, Boxe e Judô",
        "Idiomas e linguística",
        "Cozinhar",
      ],
    },
  },
  fr: {
    title: "Tech Lead",
    about: "Ingénieur logiciel spécialisé en backend et tech lead plateforme. Je développe et exploite des systèmes de facturation et d’automatisation juridique, et je pilote des intégrations et des projets d’authentification.",
    sections: {
      experience: "Expérience",
      projects: "Projets",
      education: "Formation",
      skills: "Compétences",
      languages: "Langues",
      interests: "Centres d'intérêt",
    },
    scheduling: {
      title: "Planifier un Appel",
      cta: "Planifier un appel",
      options: [
        { label: "Échange rapide", description: "15min" },
        { label: "Échange", description: "30min" },
        { label: "Réunion", description: "1h" },
      ],
    },
    skillsSearch: "Recherchez parmi mes expériences",
    skillsSearchMobile: "Rechercher une technologie...",
    skillsSearchNoResults: "Vous n'avez pas trouvé la technologie que vous cherchiez ? Consultez mon LinkedIn, mon CV ou envoyez-moi un message. J'ai peut-être oublié de l'ajouter ici.",
    cvDownload: "Curriculum Vitæ",
    location: "Recife, Brésil",
    months: {
      "Jan": "Janv", "Feb": "Févr", "Mar": "Mars", "Apr": "Avr", "May": "Mai", "Jun": "Juin",
      "Jul": "Juil", "Aug": "Août", "Sep": "Sept", "Oct": "Oct", "Nov": "Nov", "Dec": "Déc",
    },
    institutions: {
      "Federal University of Pernambuco": "Université Fédérale de Pernambuco",
      "Polytech Côte D'Azur": "Polytech Côte D'Azur",
    },
    countries: {
      "Brazil": "Brésil",
      "France": "France",
    },
    languageNames: {
      "Portuguese": "Portugais",
      "English": "Anglais",
      "French": "Français",
    },
    languageLevels: {
      "Native": "Natif",
      "Advanced": "Avancé",
      "Fluent": "Courant",
    },
    present: "Présent",
    experience: {
      jusfy: {
        positions: [
          {
            role: "Tech Lead, Équipe Plateforme",
            highlights: [
              "Je contribue aux initiatives B2B et B2B2B au sein de l’équipe plateforme. J’ai conçu l’architecture multi-tenant, développé des parcours de gestion des comptes et contribué à la comptabilisation et à la consommation des crédits.",
              "J’ai conçu et piloté la migration vers une authentification unique (SSO) centralisée avec OAuth 2.0 et la validation des jetons via JWKS. J’ai créé des tableaux de bord pour mesurer la finalisation de la connexion par cohorte et repérer les étapes d’abandon sur plus de 10 600 connexions par jour.",
              "J’ai conçu et piloté le passage d’un modèle d’accès à deux rôles à des autorisations par endpoint avec de nouveaux rôles, en service dans l’activité fintech.",
              "J’ai piloté l’intégration entre le data lake et le CRM, qui synchronise plusieurs centaines de milliers d’enregistrements par jour.",
              "Je dirige une équipe plateforme de quatre ingénieurs qui travaille sur un produit juridique comptant environ 15 000 utilisateurs actifs mensuels.",
            ],
          },
          {
            role: "Ingénieur Logiciel Senior",
            highlights: [
              "Conception d'un système de campagnes de réactivation avec offres dynamiques, réactivant des milliers d'utilisateurs payants",
              "Pilotage de la migration du fournisseur de facturation vers une architecture pilotée par files d'attente, permettant de traiter des milliers de factures par jour",
              "Contribution aux discussions d'architecture axées sur la fiabilité et la scalabilité des flux événementiels",
            ],
          },
        ],
      },
      beyond: {
        role: "Développeur Backend",
        highlights: [
          "Responsable technique de la plateforme d'automatisation juridique, lors du passage de 10 à près de 200 contrats clients",
          "Conception et maintenance de flux d'automatisation avec Node.js, Puppeteer et BullMQ, atteignant plus de 2 000 exécutions par jour",
          "Correction de pannes critiques, augmentant le taux de réussite des automatisations de plus de 10 points",
          "Modernisation de la base Node.js, triplant la vitesse de démarrage et améliorant l'expérience développeur",
          "Mise en place de métriques et d'alertes, réduisant fortement le temps de détection et de résolution d'incidents",
        ],
      },
      navalport1: {
        role: "Développeur Fullstack",
        highlights: [
          "Piloté le développement d'un système de surveillance d'amarrage, réduisant les risques opérationnels et l'usure d'équipements essentiels",
          "Créé un système de suivi des navires basé sur l'AIS pour optimiser les opérations portuaires et la logistique",
          "Développé des tableaux de bord interactifs avec D3.js, améliorant l'efficacité de l'équipe de sécurité",
          "Introduit Swagger et AWS SAM, standardisant les API et établissant l'Infrastructure as Code",
        ],
      },
      ausy: {
        role: "Ingénieur IoT",
        highlights: [
          "Consultant chez Orange sur une plateforme de Test as a Service pour les tests end-to-end d'applications SmartTV",
          "Proposition d'architectures, de modèles de données et de configurations réseau adaptées à l'infrastructure existante",
          "Développement fullstack avec AWS, Angular, Java et Node.js",
        ],
      },
      navalport2: {
        role: "Développeur Fullstack",
        highlights: [
          "Développement et déploiement de systèmes logiciels et matériels pour la sécurité et l'intelligence portuaire",
          "Fonctionnalités incluant détection d'arrivée des navires via AIS, surveillance d'amarrage et planification des manœuvres",
        ],
      },
      navalport3: {
        role: "Développeur Fullstack",
        type: "Stage",
        highlights: [
          "Développement backend et frontend pour des systèmes de gestion portuaire",
        ],
      },
    },
    projects: {
      cargosight: {
        description: "SaaS B2B utilisant la vision par ordinateur pour surveiller des zones industrielles et détecter des risques opérationnels en temps réel : absence d'EPI, zones dangereuses, déplacement de charges suspendues.",
        highlights: [
          "2ᵉ place au programme d'innovation de l'Université de Pernambuco",
          "PoC validée dans une usine de Gerdau, puis vendue à deux ports",
          "Intégration de caméras IP, de réseaux neuronaux (CNN) et de couches IoT pour générer des alertes automatisées",
        ],
      },
    },
    education: {
      master: {
        degree: "Master en Génie Informatique",
        highlights: [
          "Programme d'échange international",
          "Recherche sur la simulation et les tests pour véhicules autonomes en partenariat avec l'Inria",
        ],
      },
      bachelor: {
        degree: "Licence en Génie Informatique",
        highlights: [
          "Assistant d'enseignement en Logique et Théorie de la Computation",
          "Recherche scientifique dans le domaine de la Logique",
        ],
      },
    },
    interests: {
      title: "Centres d'intérêt personnels",
      items: [
        "Théologie (Chrétien réformé)",
        "Jiu Jitsu, Boxe et Judo",
        "Langues et linguistique",
        "Cuisine",
      ],
    },
  },
} as const;

export type Language = keyof typeof translations;
export type Translations = typeof translations.en;
