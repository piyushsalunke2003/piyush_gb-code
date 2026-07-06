import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/stores/useAuthStore";
import type { LoginPayload, SignupPayload } from "@/types/user";

export function useCurrentUser() {
  const { setUser } = useAuthStore();

  return useQuery({
    queryKey: ["currentUser"],
    queryFn: async () => {
      const { data } = await authService.getMe();
      setUser(data.data);
      return data.data;
    },
    enabled:
      typeof window !== "undefined" && !!localStorage.getItem("accessToken"),
    retry: false,
  });
}

export function useLogin() {
  const { setUser } = useAuthStore();
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const { data } = await authService.login(payload);
      return data.data;
    },
    onSuccess: (data) => {
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      setUser(data.user);
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      router.push("/");
    },
  });
}

export function useSignup() {
  const { setUser } = useAuthStore();
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (payload: SignupPayload) => {
      const { data } = await authService.signup(payload);
      return data.data;
    },
    onSuccess: (data) => {
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      setUser(data.user);
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      router.push("/");
    },
  });
}

export function useLogout() {
  const { logout } = useAuthStore();
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSettled: () => {
      logout();
      queryClient.clear();
      router.push("/");
    },
  });
}
