/// <mls fileReference="_100554_/l2/tour/tours.ts" enhancement="_blank" />
// The guided tours of this project's Studio panels, as data for the common engine (102027 l2/tour). Each step points
// at an element by a `data-tour` mark the panels carry, so the tour follows the layout instead of positions; the
// words live in tourMessages.ts, next to this file.

import type { TourDef } from '/_102027_/l2/tour/tourCore.js';
import { TOUR_MESSAGES } from '/_100554_/l2/tour/tourMessages.js';

/**
 * Save (serviceSave2): the projects with changes, choosing the one to save, the files, the comment, the pull request.
 * One tour for every state of the panel: the steps of a state not on screen — the empty list, the repository before a
 * project is chosen, the other projects — are skipped.
 */
export const SAVE_TOUR: TourDef = {
  id: '100554-save',
  version: 1,
  messages: TOUR_MESSAGES,
  welcome: {
    kickerKey: 'tour.save.kicker',
    titleKey: 'tour.save.welcomeTitle',
    lineKeys: ['tour.save.welcome1', 'tour.save.welcome2', 'tour.save.welcome3'],
  },
  steps: [
    { anchor: '[data-tour="save-empty"]', titleKey: 'tour.save.emptyTitle', textKey: 'tour.save.emptyText' },
    { anchor: '[data-tour="save-select"]', titleKey: 'tour.save.selectTitle', textKey: 'tour.save.selectText' },
    { anchor: '[data-tour="save-repo"]', titleKey: 'tour.save.repoTitle', textKey: 'tour.save.repoText' },
    { anchor: '[data-tour="save-files"]', titleKey: 'tour.save.filesTitle', textKey: 'tour.save.filesText' },
    { anchor: '[data-tour="save-others"]', titleKey: 'tour.save.othersTitle', textKey: 'tour.save.othersText' },
    { anchor: '[data-tour="save-comment"]', titleKey: 'tour.save.commentTitle', textKey: 'tour.save.commentText' },
    { anchor: '[data-tour="save-button"]', titleKey: 'tour.save.buttonTitle', textKey: 'tour.save.buttonText' },
  ],
};
