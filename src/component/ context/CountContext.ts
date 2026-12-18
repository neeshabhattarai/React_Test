import { createContext } from "react";
import type { CountContextType } from "../../types/CounterType.types";

export const CountContext = createContext<CountContextType | null>(null);
