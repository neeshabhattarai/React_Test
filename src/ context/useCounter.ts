import { useContext } from "react";
import { CountContext } from "./CountContext";

export const useCounter = () => {
    const context = useContext(CountContext);
    if (context==null) {
      throw new Error("useCounter must be used within CounterProvider");
    }
    return context;
  };