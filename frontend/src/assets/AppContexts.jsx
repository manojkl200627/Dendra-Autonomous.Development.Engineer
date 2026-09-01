import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

    const [Analyzing, setAnalyzing] = useState(null);
    const [highdata,sethighdata] = useState(0)
    const [lowData,setlowData] = useState(0)
    const [NormalData,setNormalData] = useState(0)

    return (
        <AppContext.Provider
            value={{
                Analyzing,setAnalyzing,
                highdata,sethighdata,
                lowData,setlowData,
                NormalData,setNormalData
            }}
        >
            {children}
        </AppContext.Provider>
    );
};