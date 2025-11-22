"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { Loader } from "./Loader";

const protectedRoutes = ["/about"];

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );

  useEffect(() => {
    if (!isLoading && !isAuthenticated && isProtectedRoute) {
      router.push("/");
    }
  }, [isAuthenticated, isLoading, isProtectedRoute, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <Loader />
      </div>
    );
  }

  if (!isProtectedRoute || isAuthenticated) {
    return <>{children}</>;
  }
};
