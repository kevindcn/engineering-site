export interface ApiError {
  code: string;
  message: string;
}

export interface ApiResponse<T> {
  data: T | null;
  error: ApiError | null;
}

export type UserRole = "visitor" | "editor" | "admin";
export type Locale = "id" | "en";

