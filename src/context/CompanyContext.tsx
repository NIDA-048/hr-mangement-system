"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

type Company = {
  id: string;
  name: string;
};

type CompanyContextType = {
  selectedCompany: Company | null;
  setSelectedCompany: (company: Company) => void;
};


const CompanyContext = createContext<CompanyContextType | undefined>(
  undefined
);


export function CompanyProvider({
  children,
}: {
  children: ReactNode;
}) {

  const [selectedCompany, setSelectedCompany] =
    useState<Company | null>(null);


  return (
    <CompanyContext.Provider
      value={{
        selectedCompany,
        setSelectedCompany,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
}


export function useCompany() {

  const context = useContext(CompanyContext);

  if (!context) {
    throw new Error(
      "useCompany must be used inside CompanyProvider"
    );
  }

  return context;
}