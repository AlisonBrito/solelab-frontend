"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

const AuthContext = createContext(null);
const STORAGE_KEY = "solelab-auth";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loaded, setLoaded] = useState(false);

    // Ao abrir o site, restaura a sessão e confirma que o token ainda vale
    useEffect(() => {
        async function restore() {
            try {
                const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

                if (saved?.token) {
                    const freshUser = await apiRequest("/user", { token: saved.token });
                    setToken(saved.token);
                    setUser(freshUser);
                }
            } catch (error) {
                if (error.status === 401) {
                    localStorage.removeItem(STORAGE_KEY);
                }
            }

            setLoaded(true);
        }

        restore();
    }, []);

    function saveSession(newUser, newToken) {
        setUser(newUser);
        setToken(newToken);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: newToken }));
    }

    async function login(email, password) {
        const data = await apiRequest("/login", {
            method: "POST",
            body: { email, password },
        });
        saveSession(data.user, data.token);
    }

    async function register(name, email, password) {
        const data = await apiRequest("/register", {
            method: "POST",
            body: { name, email, password },
        });
        saveSession(data.user, data.token);
    }

    async function logout() {
        try {
            await apiRequest("/logout", { method: "POST", token });
        } catch {
            // mesmo que a API falhe, a sessão local é encerrada
        }

        setUser(null);
        setToken(null);
        localStorage.removeItem(STORAGE_KEY);
    }

    return (
        <AuthContext.Provider
            value={{ user, token, loaded, login, register, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth deve ser usado dentro de <AuthProvider>");
    }
    return context;
}