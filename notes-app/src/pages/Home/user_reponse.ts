// types/user.ts
export interface UserProfile {
  _id: string;
  fullName: string;
  email: string;
  createdOn: Date | string;
}

interface UserSuccessResponse {
  error:false,
  user: UserProfile;
  message: string;
}

// Reuse your existing error types
import type { ErrorResponse } from "../../utils/constants";

export type UserApiResponse = UserSuccessResponse | ErrorResponse;
