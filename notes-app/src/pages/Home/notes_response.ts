import type { ErrorResponse } from "../../utils/constants";
export interface Note {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  isPinned: boolean;
  createdOn: string; // or Date if you parse it
}

export interface AllNotesSuccessResponse {
  error: false;
  notes: Note[];
  message: string;
}
export interface NoteSuccessResponse {
  error: false;
  note: Note;
  message: string;
}
export interface DeleteNoteSuccessResponse {
  error: false;
  message: string;
}

export type GetAllNotesApiResponse = AllNotesSuccessResponse | ErrorResponse;
