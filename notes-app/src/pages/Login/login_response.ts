import type { ErrorResponse } from "../../utils/constants";

export interface LoginSuccessResponse{
error: false;
  message: string;
  email: string;
  accessToken: string;
}

export type LoginApiResponse=LoginSuccessResponse|ErrorResponse

