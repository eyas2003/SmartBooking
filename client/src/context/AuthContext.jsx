import { createContext, useState, useEffect, useContext } from "react";
import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem("token");

            if (token) {
                try {
                    const res = await API.get("/auth/me");
                    setUser(res.data.user);
                } catch (error) {
                    if (error.response?.status === 401) {
                        localStorage.removeItem("token");
                    }
                }
            }

            setLoading(false);
        };

        fetchUser();
    }, []);

    const register = async (userData) => {
        const res = await API.post("/auth/register", userData);
        return res.data;
    };

    const login = async (userData) => {
        const res = await API.post("/auth/login", userData);

        localStorage.setItem("token", res.data.token);
        setUser(res.data.user);

        return res.data;
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
