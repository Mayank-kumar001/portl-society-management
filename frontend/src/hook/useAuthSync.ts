import { useEffect } from "react";
import { authClient } from "@/utils/auth-client";
import { useAuthStore } from "@/store/auth-store";
import type { Role } from "@/types/auth";

const isRole = (value: string | null | undefined): value is Role => {
  return value === "RESIDENT" || value === "SECURITY_GUARD" || value === "SOCIETY_ADMIN";
};

const normalizeRole = (value: string | null | undefined): Role => {
  return isRole(value) ? value : "RESIDENT";
};

export const useAuthSync = () => {
  const { data, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) useAuthStore.setState({ isLoading: true });

    if (data?.user) {
      console.log("User data:", data.user); 
      useAuthStore.setState({
        user: {
          id: data.user.id,
          email: data.user.email,
          name: data.user.name,
          role: normalizeRole(data.user.role),
          image: null,
        },
        isLoading: false,
      });
    } else {
      useAuthStore.setState({
        user: null,
        isLoading: false,
      });
    }
  }, [data, isPending]);
};

