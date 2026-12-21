export default {
  meta: {
    title: 'Projects Admin (Dev) | My Portfolio',
  },
  header: {
    devBadge: 'Dev Mode',
    title: 'Projects Manager',
    subtitle:
      'Edit projects in memory and export projects.json to commit to the repository.',
    backToHome: 'Home',
    newProject: 'New project',
    reset: 'Reset to bundled',
    exportJson: 'Export projects.json',
  },
  banners: {
    dirtyTitle: 'Unexported changes in this session',
    dirtyDescription:
      'Export projects.json and replace src/data/projects.json before committing.',
    exportedMessage:
      'Downloaded projects.json! Replace src/data/projects.json in the repo and commit.',
    savedMessage: 'Project saved to session.',
  },
  list: {
    title: 'Projects catalog',
    emptyTitle: 'No projects yet',
    emptyDescription:
      'Create your first project to structure your data and export the JSON file.',
    createFirst: 'Create first project',
    untitled: 'Untitled project',
    orderLabel: 'Order',
    clientPrefix: 'Client:',
    noCover: 'No cover',
    imagesLabel: 'img',
    linksLabel: 'links',
    missingEnBadge: 'EN incomplete',
    moveUp: 'Move project up',
    moveDown: 'Move project down',
    edit: 'Edit',
    delete: 'Delete',
  },
  editor: {
    backToList: 'Projects',
    emptySelectionTitle: 'Select or create a project',
    emptySelectionDescription:
      'Pick a project from the list to edit it, or click "New project".',
    createTitle: 'New project',
    editTitle: 'Edit project',
    contentLocaleLabel: 'Translatable fields language',
    localePt: 'Portuguese (PT)',
    localeEn: 'English (EN)',
    localeIncomplete: 'incomplete',
    sections: {
      identity: 'Identity and classification',
      localizedCopy: 'Project copy',
      media: 'Local images (PNG)',
      technologies: 'Technologies used',
      links: 'External links',
    },
    fields: {
      id: {
        label: 'Slug (id)',
        placeholder: 'e.g. my-2d-game',
        hint: 'Unique kebab-case identifier used in URLs and public/projects/{id}/.',
        suggestAction: 'Generate from title',
        renamedNotice:
          'Updated matching image paths to the new id. Remember to rename the local folder under public/projects/ as well.',
      },
      category: {
        label: 'Category',
      },
      status: {
        label: 'Publication status',
      },
      client: {
        label: 'Client (optional)',
        placeholder: 'e.g. Acme Corp',
        hint: 'Leave blank for personal projects.',
      },
      order: {
        label: 'Manual order',
        hint: 'Lower numbers appear first in the exported JSON.',
      },
      featured: {
        label: 'Featured project',
        description: 'Highlights this project on the main portfolio showcase.',
      },
      title: {
        label: 'Title',
        placeholderPt: 'Project title in Portuguese',
        placeholderEn: 'Project title in English',
      },
      subtitle: {
        label: 'Subtitle',
        placeholderPt: 'Short one-sentence summary in Portuguese',
        placeholderEn: 'Short one-sentence summary in English',
      },
      description: {
        label: 'Description (Markdown)',
        placeholderPt:
          '## Visão geral\nDescreva o contexto, desafios e resultados...',
        placeholderEn:
          '## Overview\nDescribe the context, challenges, and outcomes...',
        hint: 'Supports Markdown formatting (headings, lists, emphasis, and links).',
      },
      cover: {
        label: 'Cover image (optional)',
        addAction: 'Set cover image',
        removeAction: 'Remove cover',
        emptyHint: 'No cover image set (will be saved as null in JSON).',
      },
      gallery: {
        label: 'Image gallery',
        addAction: 'Add gallery image',
        emptyHint: 'No gallery images added yet.',
        itemPrefix: 'Image',
      },
      image: {
        srcLabel: 'Local PNG path',
        srcPlaceholder: '/projects/my-project/cover.png',
        useSuggestedPath: 'Use suggested path',
        altLabel: 'Alt text',
        altPlaceholderPt: 'Describe the image in Portuguese',
        altPlaceholderEn: 'Describe the image in English',
        removeImage: 'Remove',
        missingFileWarning:
          'PNG file not found in public/ yet. You can still save and place the file later.',
      },
      technologies: {
        placeholder: 'Search technology (e.g. React, Godot, Docker)...',
        noResults: 'No matching technologies in the catalog.',
        emptyHint: 'Search and select technologies used in this project.',
        removeAria: 'Remove technology',
      },
      links: {
        addAction: 'Add external link',
        emptyHint: 'Add links such as GitHub repo, live demo, or itch.io page.',
        labelField: 'Button label',
        labelPlaceholderPt: 'e.g. Código-fonte',
        labelPlaceholderEn: 'e.g. Source code',
        urlField: 'URL (http/https)',
        urlPlaceholder: 'https://github.com/...',
        removeAction: 'Remove link',
      },
    },
    actions: {
      saveCreate: 'Add project',
      saveUpdate: 'Save changes',
      cancel: 'Cancel',
      savedFeedback: 'Project saved to session list.',
    },
  },
  validation: {
    summary: 'Please fix the highlighted fields before saving the project.',
    idRequired: 'Enter a slug identifier for the project.',
    idInvalid:
      'Use lowercase letters, digits, and single hyphens only (e.g. my-project).',
    idDuplicate: 'Another project already uses this id.',
    titlePtRequired: 'Portuguese title is required.',
    subtitlePtRequired: 'Portuguese subtitle is required.',
    descriptionPtRequired: 'Portuguese description is required.',
    categoryInvalid: 'Select a valid category.',
    statusInvalid: 'Select a valid status.',
    orderInvalid: 'Enter a valid numeric order.',
    technologyInvalid:
      'One or more selected technologies are not in the supported catalog.',
    coverSrcRequired:
      'Enter a local PNG path for the cover image or clear its alt text to remove it.',
    imagePathInvalid:
      'Use a valid local PNG path under /projects/ (e.g. /projects/my-project/cover.png).',
    linkLabelPtRequired: 'Portuguese link label is required.',
    linkUrlInvalid: 'Enter a valid URL starting with http:// or https://.',
  },
  warnings: {
    missingEnglishTranslations:
      'Project is marked as published, but some English translation fields are still empty.',
  },
  dialogs: {
    delete: {
      title: 'Delete project?',
      description:
        'This removes the project from the current session. Your repository file only changes after you export and replace the JSON.',
      confirm: 'Yes, delete',
      cancel: 'Cancel',
    },
    reset: {
      title: 'Discard session changes?',
      description:
        'All unexported edits will be lost and the list will revert to the bundled src/data/projects.json state.',
      confirm: 'Reset to bundled',
      cancel: 'Cancel',
    },
  },
}
