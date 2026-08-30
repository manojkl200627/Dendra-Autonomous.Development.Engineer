import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

    const [Analyzing, setAnalyzing] = useState(null);

    return (
        <AppContext.Provider
            value={{
                Analyzing,
                setAnalyzing
            }}
        >
            {children}
        </AppContext.Provider>
    );
};