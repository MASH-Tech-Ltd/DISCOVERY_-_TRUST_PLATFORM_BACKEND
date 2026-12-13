import { Request, Response, NextFunction } from 'express';
import { ComplaintService } from './complaint.service';
import { sendResponse } from '../../helpers/apiResponse';

const submitComplaint = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const reporterId = req.user?.userId;
    const complaint = await ComplaintService.submitComplaint(req.body, reporterId);

    sendResponse({
      res,
      statusCode: 201,
      message: 'Report submitted successfully. Our trust and safety team will investigate.',
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

const getComplaints = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await ComplaintService.getComplaints(req.query);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Complaints retrieved',
      data: result.complaints,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

const updateComplaintStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const moderatorId = req.user!.userId;
    const { status, moderatorNotes } = req.body;
    const updated = await ComplaintService.updateComplaintStatus(
      req.params.id,
      status,
      moderatorNotes,
      moderatorId
    );

    sendResponse({
      res,
      statusCode: 200,
      message: `Complaint updated to ${status}`,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const ComplaintController = {
  submitComplaint,
  getComplaints,
  updateComplaintStatus,
};
