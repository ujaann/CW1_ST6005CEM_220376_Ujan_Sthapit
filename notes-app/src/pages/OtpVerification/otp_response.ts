import type { ErrorResponse } from "../../utils/constants";

export interface OtpResponse {
  error: false;
  // Send access token in response body
  user: { email: string; fullName: string };
  message: string;
}
export interface VerifyOtpResponse {
  error: false;
  accessToken: string;
  user: { email: string; fullName: string };
  message: string;
}

export type ResendOtpApiResponse = OtpResponse | ErrorResponse;
export type VerifyOtpApiResponse = VerifyOtpResponse | ErrorResponse;
