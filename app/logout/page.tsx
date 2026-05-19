"use client";
import { useRouter } from "next/navigation";

function handleLogout() {
  const router = useRouter();
  localStorage.removeItem("auth_token");
  router.push("/login");
}
