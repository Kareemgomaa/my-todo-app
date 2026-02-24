
import { createContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem("token") || null);


    let login = (newToken) => {

        localStorage.setItem("token", newToken);

        setToken(newToken)
    }


    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
    };

    return (
        <UserContext.Provider value={{ token, login, logout }}>
            {children}
        </UserContext.Provider>
    );
}