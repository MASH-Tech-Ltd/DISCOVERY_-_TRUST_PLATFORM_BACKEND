import { Router } from 'express';
import { ComplaintController } from './complaint.controller';
import { authMiddleware, optionalAuthMiddleware } from '../../middleware/authMiddleware';
import { validateRequest } from '../../middleware/validateRequest';
import {
  createComplaintValidationSchema,
  updateComplaintStatusValidationSchema,
} from './complaint.validation';

const router = Router();

// Public complaint / report submission
router.post(
  '/create-complaint',
  optionalAuthMiddleware,
  validateRequest(createComplaintValidationSchema),
  ComplaintController.submitComplaint
);

// Admin / Moderator investigation desk
router.get('/get-all-complaints', authMiddleware('super_admin', 'moderator'), ComplaintController.getComplaints);
router.patch(
  '/update-complaint-status/:id',
  authMiddleware('super_admin', 'moderator'),
  validateRequest(updateComplaintStatusValidationSchema),
  ComplaintController.updateComplaintStatus
);

export const ComplaintRoutes = router;
