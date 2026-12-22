export default {
  meta: {
    title: '[SEU NOME] — Portfólio',
  },
  brand: {
    name: '[SEU NOME]',
    monogram: 'SN',
    location: '[SUA CIDADE, BR]',
    status: 'Disponível para novos projetos',
  },
  nav: {
    home: 'Início',
    about: 'Sobre',
    projects: 'Projetos',
    contact: 'Contato',
    cta: 'Vamos conversar',
    openMenu: 'Abrir menu de navegação',
    closeMenu: 'Fechar menu de navegação',
    adminDev: 'Admin',
  },
  hero: {
    eyebrow: 'OLÁ, EU SOU',
    name: '[SEU NOME]',
    lead: 'Desenvolvedor focado em criar experiências digitais funcionais, modernas e bem construídas.',
    supporting: 'Transformando ideias em soluções digitais com atenção à experiência, qualidade e detalhes.',
    primaryCta: 'Ver projetos',
    secondaryCta: 'Sobre mim',
  },
  about: {
    eyebrow: '01 / SOBRE',
    heading: 'Um pouco sobre mim.',
    body: 'Sou um desenvolvedor interessado em tecnologia, desenvolvimento de software e criação de experiências digitais. Gosto de transformar ideias em soluções práticas, explorando novas ferramentas e buscando melhorar continuamente a qualidade do que construo.',
    secondaryBody:
      'Valorizo código legível, interfaces claras e decisões simples que envelhecem bem — equilibrando engenharia sólida com cuidado visual.',
    focusTitle: 'Áreas de interesse & stack',
    groups: [
      {
        title: 'Interfaces & Web',
        items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Next.js'],
      },
      {
        title: 'Sistemas & Back-End',
        items: ['Node.js', 'REST API', 'PostgreSQL', 'Git', 'Docker'],
      },
      {
        title: 'Experimentos & Jogos',
        items: ['Godot', 'GDScript', 'WebGL', 'Figma'],
      },
    ],
  },
  projects: {
    eyebrow: '02 / PROJETOS',
    heading: 'Projetos selecionados.',
    supporting: 'Uma seleção de projetos, experimentos e soluções que desenvolvi.',
    featuredLabel: 'Destaque',
    exploreCta: 'Explorar projeto',
    empty: 'Nenhum projeto publicado ainda.',
    modal: {
      close: 'Fechar detalhes do projeto',
      client: 'Contexto',
      technologies: 'Tecnologias',
      links: 'Links',
      gallery: 'Galeria',
    },
  },
  contact: {
    eyebrow: '03 / CONTATO',
    heading: 'Vamos construir algo juntos?',
    supporting: 'Estou aberto a conversar sobre oportunidades, projetos e ideias interessantes.',
    channels: [
      {
        id: 'email',
        label: 'Email',
        value: 'seu.email@exemplo.com',
        href: 'mailto:seu.email@exemplo.com',
        external: false,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/seu-usuario',
        href: 'https://github.com/seu-usuario',
        external: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/seu-usuario',
        href: 'https://linkedin.com/in/seu-usuario',
        external: true,
      },
    ],
  },
  footer: {
    backToTop: 'Voltar ao topo',
    rights: 'Todos os direitos reservados.',
  },
  // Kept for compatibility with existing keys
  title: '[SEU NOME]',
  description: 'Desenvolvedor focado em criar experiências digitais funcionais, modernas e bem construídas.',
  badge: 'Disponível para novos projetos',
  adminLink: 'Gerenciar projetos (Dev)',
}
