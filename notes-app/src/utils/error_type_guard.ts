import type { ErrorResponse } from "./constants";
import { AxiosError } from "axios";

// Extended error type for frontend handling
interface FrontendApiError {
  message: string;
  statusCode?: number;
  isAxiosError?: boolean;
  originalError?: unknown;
}


export function isApiErrorResponse(error: any): error is ErrorResponse {
  return (
    typeof error === "object" &&
    error !== null &&
    "error" in error &&
    error.error === true &&
    "message" in error
  );
}

// Convert any error to standardized frontend error
export function normalizeError(error: unknown): FrontendApiError {
  if (isApiErrorResponse(error)) {
    return {
      message: error.message,
    };
  }
  
  if (error instanceof AxiosError) {
    // Handle Axios errors (network errors or HTTP errors)
    if (error.response) {
      // The request was made and the server responded
      if (isApiErrorResponse(error.response.data)) {
        return {
          message: error.response.data.message,
          statusCode: error.response.status,
          isAxiosError: true,
        };
      }
      return {
        message: error.response.data?.message || error.message,
        statusCode: error.response.status,
        isAxiosError: true,
      };
    }
    return {
      message: error.message,
      isAxiosError: true,
    };
  }
  
  if (error instanceof Error) {
    return { message: error.message };
  }
  
  return { message: 'An unexpected error occurred' };
}