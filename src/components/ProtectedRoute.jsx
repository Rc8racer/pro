// src/components/ProtectedRoute.jsx
import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ redirectTo = "/" }) {
  const token = useSelector((state) => {
    console.log(state);
    return state.auth.token
  });
  return token ? <Outlet /> : <Navigate to={redirectTo} replace />;
}
