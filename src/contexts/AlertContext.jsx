import React, { createContext, useContext, useState, useCallback } from "react";
import AlertBox from "../components/AlertBox";

const AlertContext = createContext();

export function AlertProvider({ children }) {
  const [alert, setAlert] = useState({
    open: false,
    type: "info",
    message: "",
  });

  const showAlert = useCallback((type, message) => {
    setAlert({ open: true, type, message });
  }, []);

  const closeAlert = useCallback(() => {
    setAlert((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}
      <AlertBox
        open={alert.open}
        type={alert.type}
        message={alert.message}
        onClose={closeAlert}
      />
    </AlertContext.Provider>
  );
}

export function useAlert() {
  return useContext(AlertContext);
}
