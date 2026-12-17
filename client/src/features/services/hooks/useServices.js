import { createContext, useContext } from "react";

export const DirectoryContext = createContext(null);

export function useDirectory() {
  return useContext(DirectoryContext);
}
