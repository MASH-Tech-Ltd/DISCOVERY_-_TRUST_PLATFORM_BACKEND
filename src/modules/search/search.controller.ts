import { Request, Response, NextFunction } from 'express';
import { SearchService } from './search.service';
import { sendResponse } from '../../helpers/apiResponse';

const search = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await SearchService.executeSearch(req.query as any);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Search results retrieved',
      data: {
        results: result.results,
        sponsored: result.sponsored,
        detectedQuery: result.detectedQuery,
      },
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

const getSuggestions = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const prefix = (req.query.q as string) || '';
    const suggestions = await SearchService.getSuggestions(prefix);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Suggestions retrieved',
      data: suggestions,
    });
  } catch (error) {
    next(error);
  }
};

const getDictionary = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await SearchService.getDictionaryEntries(req.query);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Search dictionary retrieved',
      data: result.entries,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

const upsertDictionary = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user?.userId;
    const entry = await SearchService.upsertDictionaryEntry(req.body, userId);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Search dictionary entry saved',
      data: entry,
    });
  } catch (error) {
    next(error);
  }
};

const getUnknownTerms = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await SearchService.getUnknownTerms(req.query);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Unknown search terms retrieved',
      data: result.terms,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

const resolveUnknownTerm = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status, resolvedDictionaryId } = req.body;
    const updated = await SearchService.resolveUnknownTerm(req.params.id, status, resolvedDictionaryId);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Unknown term updated',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const SearchController = {
  search,
  getSuggestions,
  getDictionary,
  upsertDictionary,
  getUnknownTerms,
  resolveUnknownTerm,
};
