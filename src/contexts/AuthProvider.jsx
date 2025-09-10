import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const token = "mocked.jwt.token.1234567890";

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("token", token);
    }

    const logout = () => {
        setUser(null);
        localStorage.removeItem("token");
    }

    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        if(storedToken){
            setUser({token: storedToken});// In real app, decode token to get user info
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}