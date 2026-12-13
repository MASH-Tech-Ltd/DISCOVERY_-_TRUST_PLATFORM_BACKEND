import { Complaint } from './complaint.model';
import { AppError } from '../../helpers/globalErrorHandler';
import { calculatePagination, IPaginationOptions } from '../../helpers/pagination';

const submitComplaint = async (payload: any, reporterId?: string) => {
  const complaint = new Complaint({
    ...payload,
    reporterId: reporterId || undefined,
    status: 'open',
  });

  await complaint.save();
  return complaint;
};

const getComplaints = async (options: IPaginationOptions & { status?: string; targetType?: string; search?: string }) => {
  const pagination = calculatePagination(options);
  const query: any = {};

  if (options.status && options.status !== 'all') query.status = options.status;
  if (options.targetType && options.targetType !== 'all') query.targetType = options.targetType;
  if (options.search) {
    query.$or = [
      { reason: { $regex: options.search, $options: 'i' } },
      { description: { $regex: options.search, $options: 'i' } },
      { reporterEmail: { $regex: options.search, $options: 'i' } },
    ];
  }

  const sortCriteria: any = {};
  if (options.sortBy === 'oldest') {
    sortCriteria.createdAt = 1;
  } else {
    sortCriteria.createdAt = options.sortOrder === 'asc' ? 1 : -1;
  }

  const [complaints, total] = await Promise.all([
    Complaint.find(query)
      .sort(sortCriteria)
      .skip(pagination.skip)
      .limit(pagination.limit),
    Complaint.countDocuments(query),
  ]);

  return {
    complaints,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
  };
};

const updateComplaintStatus = async (
  complaintId: string,
  status: string,
  moderatorNotes?: string,
  moderatorId?: string
) => {
  const complaint = await Complaint.findById(complaintId);
  if (!complaint) {
    throw new AppError('Complaint record not found', 404);
  }

  complaint.status = status as any;
  if (moderatorNotes) complaint.moderatorNotes = moderatorNotes;
  if (moderatorId) complaint.assignedModeratorId = moderatorId as any;

  await complaint.save();
  return complaint;
};

export const ComplaintService = {
  submitComplaint,
  getComplaints,
  updateComplaintStatus,
};
