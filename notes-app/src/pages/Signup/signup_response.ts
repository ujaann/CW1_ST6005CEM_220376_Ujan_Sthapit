import type { ErrorResponse } from "react-router-dom";

export interface SignupResponse{
     error: false;
            // Send access token in response body
            email:string;
            message: string;
}

export type SignupApiResponse=SignupResponse|ErrorResponse