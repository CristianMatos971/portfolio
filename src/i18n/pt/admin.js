export default {
  meta: {
    title: 'Admin de Projetos (Dev) | Meu Portfólio',
  },
  header: {
    devBadge: 'Modo Dev',
    title: 'Gerenciador de Projetos',
    subtitle:
      'Edite os projetos em memória e exporte o projects.json para commitar no repositório.',
    backToHome: 'Início',
    newProject: 'Novo projeto',
    reset: 'Restaurar original',
    exportJson: 'Exportar projects.json',
  },
  banners: {
    dirtyTitle: 'Alterações não exportadas na sessão',
    dirtyDescription:
      'Exporte o projects.json e substitua src/data/projects.json antes de fazer o commit.',
    exportedMessage:
      'Arquivo projects.json baixado! Substitua src/data/projects.json no projeto e faça o commit.',
    savedMessage: 'Projeto salvo na sessão.',
  },
  list: {
    title: 'Catálogo de projetos',
    emptyTitle: 'Nenhum projeto cadastrado',
    emptyDescription:
      'Crie seu primeiro projeto para estruturar os dados e exportar o arquivo JSON.',
    createFirst: 'Criar primeiro projeto',
    untitled: 'Projeto sem título',
    orderLabel: 'Ordem',
    clientPrefix: 'Cliente:',
    noCover: 'Sem capa',
    imagesLabel: 'img',
    linksLabel: 'links',
    missingEnBadge: 'EN pendente',
    moveUp: 'Mover projeto para cima',
    moveDown: 'Mover projeto para baixo',
    edit: 'Editar',
    delete: 'Excluir',
  },
  editor: {
    backToList: 'Projetos',
    emptySelectionTitle: 'Selecione ou crie um projeto',
    emptySelectionDescription:
      'Escolha um projeto na lista ao lado para editar ou clique em "Novo projeto".',
    createTitle: 'Novo projeto',
    editTitle: 'Editar projeto',
    contentLocaleLabel: 'Idioma dos campos traduzíveis',
    localePt: 'Português (PT)',
    localeEn: 'Inglês (EN)',
    localeIncomplete: 'incompleto',
    sections: {
      identity: 'Identificação e classificação',
      localizedCopy: 'Textos do projeto',
      media: 'Imagens locais (PNG)',
      technologies: 'Tecnologias utilizadas',
      links: 'Links externos',
    },
    fields: {
      id: {
        label: 'Slug (id)',
        placeholder: 'ex: meu-jogo-2d',
        hint: 'Identificador único em kebab-case usado nas URLs e na pasta public/projects/{id}/.',
        suggestAction: 'Gerar do título',
        renamedNotice:
          'Caminhos de imagem atualizados para o novo id. Renomeie também a pasta correspondente em public/projects/.',
      },
      category: {
        label: 'Categoria',
      },
      status: {
        label: 'Status de publicação',
      },
      client: {
        label: 'Cliente (opcional)',
        placeholder: 'ex: Acme Corp',
        hint: 'Deixe em branco para projetos pessoais.',
      },
      order: {
        label: 'Ordem manual',
        hint: 'Números menores aparecem primeiro na exportação.',
      },
      featured: {
        label: 'Projeto em destaque',
        description: 'Marca o projeto para destaque na vitrine principal.',
      },
      title: {
        label: 'Título',
        placeholderPt: 'Nome do projeto em português',
        placeholderEn: 'Nome do projeto em inglês',
      },
      subtitle: {
        label: 'Subtítulo',
        placeholderPt: 'Resumo curto em uma frase',
        placeholderEn: 'Resumo curto em inglês',
      },
      description: {
        label: 'Descrição (Markdown)',
        placeholderPt:
          '## Visão geral\nDescreva o contexto, desafios e resultados...',
        placeholderEn:
          '## Overview\nDescribe the context, challenges, and outcomes...',
        hint: 'Aceita formatação Markdown (títulos, listas, ênfase e links).',
      },
      cover: {
        label: 'Imagem de capa (opcional)',
        addAction: 'Definir imagem de capa',
        removeAction: 'Remover capa',
        emptyHint: 'Nenhuma capa definida (será salvo como null no JSON).',
      },
      gallery: {
        label: 'Galeria de imagens',
        addAction: 'Adicionar imagem à galeria',
        emptyHint: 'Nenhuma imagem adicionada à galeria.',
        itemPrefix: 'Imagem',
      },
      image: {
        srcLabel: 'Caminho local (PNG)',
        srcPlaceholder: '/projects/meu-projeto/cover.png',
        useSuggestedPath: 'Usar caminho sugerido',
        altLabel: 'Texto alternativo (alt)',
        altPlaceholderPt: 'Descreva a imagem em português',
        altPlaceholderEn: 'Descreva a imagem em inglês',
        removeImage: 'Remover',
        missingFileWarning:
          'Arquivo PNG ainda não encontrado em public/. Você pode salvar mesmo assim e adicionar o arquivo depois.',
      },
      technologies: {
        placeholder: 'Buscar tecnologia (ex: React, Godot, Docker)...',
        noResults: 'Nenhuma tecnologia encontrada no catálogo.',
        emptyHint:
          'Pesquise e selecione as tecnologias utilizadas neste projeto.',
        removeAria: 'Remover tecnologia',
      },
      links: {
        addAction: 'Adicionar link externo',
        emptyHint:
          'Adicione links como repositório GitHub, demo ao vivo ou itch.io.',
        labelField: 'Rótulo do botão',
        labelPlaceholderPt: 'ex: Código-fonte',
        labelPlaceholderEn: 'ex: Source code',
        urlField: 'URL (http/https)',
        urlPlaceholder: 'https://github.com/...',
        removeAction: 'Remover link',
      },
    },
    actions: {
      saveCreate: 'Adicionar projeto',
      saveUpdate: 'Salvar alterações',
      cancel: 'Cancelar',
      savedFeedback: 'Projeto salvo na lista da sessão.',
    },
  },
  validation: {
    summary: 'Corrija os campos destacados antes de salvar o projeto.',
    idRequired: 'Informe um identificador (slug) para o projeto.',
    idInvalid:
      'Use apenas letras minúsculas, números e hífens simples (ex: meu-projeto).',
    idDuplicate: 'Já existe outro projeto com este id.',
    titlePtRequired: 'O título em português é obrigatório.',
    subtitlePtRequired: 'O subtítulo em português é obrigatório.',
    descriptionPtRequired: 'A descrição em português é obrigatória.',
    categoryInvalid: 'Selecione uma categoria válida.',
    statusInvalid: 'Selecione um status válido.',
    orderInvalid: 'Informe um número válido para a ordem.',
    technologyInvalid:
      'Uma ou mais tecnologias não existem no catálogo suportado.',
    coverSrcRequired:
      'Informe o caminho PNG da capa ou limpe o texto alternativo para removê-la.',
    imagePathInvalid:
      'Use um caminho PNG local válido dentro de /projects/ (ex: /projects/meu-projeto/cover.png).',
    linkLabelPtRequired: 'O rótulo em português do link é obrigatório.',
    linkUrlInvalid: 'Informe uma URL válida iniciando com http:// ou https://.',
  },
  warnings: {
    missingEnglishTranslations:
      'Projeto marcado como publicado, mas ainda há campos em inglês não preenchidos.',
  },
  dialogs: {
    delete: {
      title: 'Excluir projeto?',
      description:
        'Esta ação remove o projeto da sessão atual. O arquivo original no repositório só muda quando você exportar e substituir o JSON.',
      confirm: 'Sim, excluir',
      cancel: 'Cancelar',
    },
    reset: {
      title: 'Descartar alterações da sessão?',
      description:
        'Todas as edições não exportadas serão perdidas e a lista voltará ao estado atual de src/data/projects.json.',
      confirm: 'Restaurar original',
      cancel: 'Cancelar',
    },
  },
}
