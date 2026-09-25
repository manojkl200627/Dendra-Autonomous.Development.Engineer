import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

    const [Analyzing, setAnalyzing] = useState(null);
    const [highdata,sethighdata] = useState(0)
    const [lowData,setlowData] = useState(0)
    const [NormalData,setNormalData] = useState(0)
    const [totalContextttt,settotalContextttt] = useState(0)
    const [selectedId,setSelectedId] = useState("")
    const [positionofnav,setpositionofnav] = useState("home")

    return (
        <AppContext.Provider
            value={{
                Analyzing,setAnalyzing,
                highdata,sethighdata,
                lowData,setlowData,
                NormalData,setNormalData,
                totalContextttt,settotalContextttt,
                selectedId,setSelectedId,
                positionofnav,setpositionofnav
            }}
        >
            {children}
        </AppContext.Provider>
    );
};