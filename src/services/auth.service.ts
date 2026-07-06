import { apiClient } from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type { ApiResponse } from "@/types/api";
import type { User, LoginPayload, SignupPayload, AuthResponse } from "@/types/user";

export const authService = {
  login: (payload: LoginPayload) =>
    apiClient.post<ApiResponse<AuthResponse>>(ENDPOINTS.AUTH.LOGIN, payload),

  signup: (payload: SignupPayload) =>
    apiClient.post<ApiResponse<AuthResponse>>(ENDPOINTS.AUTH.SIGNUP, payload),

  logout: () =>
    apiClient.post<ApiResponse<null>>(ENDPOINTS.AUTH.LOGOUT),

  getMe: () =>
    apiClient.get<ApiResponse<User>>(ENDPOINTS.AUTH.ME),

  refreshToken: (refreshToken: string) =>
    apiClient.post<ApiResponse<{ accessToken: string }>>(
      ENDPOINTS.AUTH.REFRESH,
      { refreshToken }
    ),
};
