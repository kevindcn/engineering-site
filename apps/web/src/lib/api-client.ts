import type { ApiResponse } from "@repo/shared";
import { webEnv } from "@/env";

export async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<ApiResponse<T>> {
  const url = `${webEnv.NEXT_PUBLIC_API_URL}${path}`;
  const response = await fetch(url, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  return (await response.json()) as ApiResponse<T>;
}

