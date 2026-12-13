import { Router } from 'express';
import { SearchController } from './search.controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { validateRequest } from '../../middleware/validateRequest';
import {
  searchValidationSchema,
  createDictionaryValidationSchema,
  resolveUnknownTermValidationSchema,
} from './search.validation';

const router = Router();

// Public search endpoints
router.get('/search-products', validateRequest(searchValidationSchema), SearchController.search);
router.get('/get-search-suggestions', SearchController.getSuggestions);

// Admin dictionary management endpoints
router.get('/get-search-dictionary', authMiddleware('super_admin', 'moderator'), SearchController.getDictionary);
router.post(
  '/create-search-dictionary',
  authMiddleware('super_admin', 'moderator'),
  validateRequest(createDictionaryValidationSchema),
  SearchController.upsertDictionary
);

// Admin unknown search terms queue
router.get('/get-unknown-search-terms', authMiddleware('super_admin', 'moderator'), SearchController.getUnknownTerms);
router.patch(
  '/resolve-unknown-search-term/:id',
  authMiddleware('super_admin', 'moderator'),
  validateRequest(resolveUnknownTermValidationSchema),
  SearchController.resolveUnknownTerm
);

export const SearchRoutes = router;
