export type Role = 'STUDENT' | 'ADMIN';
export type CourseLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | string;
export type EnrollmentStatus =
  | 'PENDING_PAYMENT'
  | 'PAYMENT_SUBMITTED'
  | 'ACTIVE'
  | 'PAYMENT_REJECTED'
  | 'CANCELLED'
  | string;
export type PaymentStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | string;

export interface User {
  id?: string;
  name?: string;
  fullName?: string;
  email: string;
  mobileNumber?: string;
  dateOfBirth?: string;
  address?: string;
  role?: Role | string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  description?: string;
  price: number;
  durationWeeks?: number;
  level?: CourseLevel;
  language?: string;
  thumbnailUrl?: string;
  active?: boolean;
  createdAt?: string;
}

export interface Enrollment {
  id: string;
  bookingReference: string;
  studentName?: string;
  studentEmail?: string;
  courseTitle?: string;
  courseSlug?: string;
  course?: { id?: string; title?: string; slug?: string };
  amount: number;
  status: EnrollmentStatus;
  enrolledAt?: string;
}

export interface PaymentSubmissionResponse {
  id: string;
  enrollmentId: string;
  bookingReference: string;
  transactionReference: string;
  amount: number;
  status: PaymentStatus;
  submittedAt: string;
}

export interface StudentPaymentStatus {
  paymentId: string;
  bookingReference: string;
  courseTitle: string;
  amount: number;
  transactionReference: string;
  paymentStatus: PaymentStatus;
  submittedAt: string;
  verifiedAt?: string | null;
  adminRemarks?: string | null;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  mobileNumber: string;
  password: string;
  dateOfBirth: string;
  address: string;
}
