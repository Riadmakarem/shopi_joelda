"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { getMockUser, isMockAuthEnabled } from "@/lib/mockAuth";

interface AuthContextType {
    user: User | null;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true });

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Se mock auth está habilitado, usa localStorage
        if (isMockAuthEnabled()) {
            const mockUser = getMockUser();
            if (mockUser) {
                // Cria um objeto User fake para compatibilidade
                setUser({
                    uid: mockUser.uid,
                    email: mockUser.email,
                } as User);
            }
            setLoading(false);
        } else {
            // Caso contrário usa Firebase normalmente
            const unsub = onAuthStateChanged(auth, (u) => {
                setUser(u);
                setLoading(false);
            });
            return unsub;
        }
    }, []);

    return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}
