/// <mls fileReference="_100554_/l2/tour/tourMessages.ts" enhancement="_blank" />
// The words of the tours of this project's panels (tours.ts), per language. The engine (102027 l2/tour) picks the
// language and falls back to English; the words of the engine itself (Next, Back…) live with the engine.
//
// English first: it is the language the engine falls back to.

import type { TourMessages } from '/_102027_/l2/tour/tourCore.js';

/// **collab_i18n_start**
export const TOUR_MESSAGES: TourMessages = {
  en: {
    'tour.save.kicker': 'Save · first time here',
    'tour.save.welcomeTitle': 'Here your changes become a pull request',
    'tour.save.welcome1': 'The files you changed show up grouped by project and by level.',
    'tour.save.welcome2': 'Choose the project, check what goes and write a comment.',
    'tour.save.welcome3': 'Nothing leaves until you save, and any file can be undone before that.',
    'tour.save.emptyTitle': 'Nothing to save',
    'tour.save.emptyText': 'Files you change in a project with a GitHub repository show up here.',
    'tour.save.selectTitle': 'Choose the project',
    'tour.save.selectText': 'A save covers one project: select which one here. Only its files can be checked.',
    'tour.save.repoTitle': 'Repository and branch',
    'tour.save.repoText': 'Where the project comes from. The save creates a new branch on your fork and asks for the pull request here.',
    'tour.save.filesTitle': 'Check what goes',
    'tour.save.filesText': 'Check a whole level or file by file. M edited, N new, D deleted, R renamed; every file has its history and undo.',
    'tour.save.othersTitle': 'Other projects',
    'tour.save.othersText': 'Projects with local changes that are not the open one. Those it depends on can be selected to save.',
    'tour.save.commentTitle': 'The comment',
    'tour.save.commentText': 'Describe what changed, up to 50 characters: it becomes the pull request title. Ctrl+Enter saves.',
    'tour.save.buttonTitle': 'Save',
    'tour.save.buttonText': 'Sends the checked files and opens the pull request, step by step on screen. Files with errors ask for confirmation first.',
  },
  pt: {
    'tour.save.kicker': 'Salvar · primeira vez aqui',
    'tour.save.welcomeTitle': 'Aqui suas alterações viram um pull request',
    'tour.save.welcome1': 'Os arquivos que você alterou aparecem agrupados por projeto e por nível.',
    'tour.save.welcome2': 'Escolha o projeto, marque o que vai e escreva um comentário.',
    'tour.save.welcome3': 'Nada sai antes de você salvar, e qualquer arquivo pode ser desfeito antes disso.',
    'tour.save.emptyTitle': 'Nada para salvar',
    'tour.save.emptyText': 'Quando você alterar arquivos de um projeto com repositório no GitHub, eles aparecem aqui.',
    'tour.save.selectTitle': 'Escolha o projeto',
    'tour.save.selectText': 'Um save vale para um projeto só: selecione aqui qual. Só os arquivos dele podem ser marcados.',
    'tour.save.repoTitle': 'Repositório e branch',
    'tour.save.repoText': 'De onde vem o projeto. O save cria um branch novo no seu fork e pede o pull request para cá.',
    'tour.save.filesTitle': 'Marque o que vai',
    'tour.save.filesText': 'Marque o nível inteiro ou arquivo por arquivo. M editado, N novo, D deletado, R renomeado; cada arquivo tem histórico e desfazer.',
    'tour.save.othersTitle': 'Outros projetos',
    'tour.save.othersText': 'Projetos com alterações locais que não são o projeto aberto. Os que são dependências dele podem ser selecionados para salvar.',
    'tour.save.commentTitle': 'O comentário',
    'tour.save.commentText': 'Descreva o que mudou, em até 50 caracteres: vira o título do pull request. Ctrl+Enter salva.',
    'tour.save.buttonTitle': 'Salvar',
    'tour.save.buttonText': 'Envia os arquivos marcados e abre o pull request, passo a passo na tela. Arquivos com erro pedem confirmação antes.',
  },
};
/// **collab_i18n_end**
