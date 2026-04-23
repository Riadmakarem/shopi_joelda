/**
 * Mock Authentication para desenvolvimento
 * Permite logar sem precisar criar usuário no Firebase
 * Usa login anônimo do Firebase para garantir request.auth nas regras do Firestore
 */

import { signInAnonymously, signOut as firebaseSignOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export interface MockUser {
    uid: string;
    email: string;
}

const MOCK_USERS = [
    {
        uid: "mock-admin-1",
        email: process.env.NEXT_PUBLIC_DEMO_ADMIN_EMAIL || "admin@teste.com",
        password: process.env.NEXT_PUBLIC_DEMO_ADMIN_PASSWORD || "123456",
    },
];

export async function mockSignIn(email: string, password: string): Promise<MockUser> {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const user = MOCK_USERS.find((u) => u.email === email && u.password === password);

    if (!user) {
        throw new Error("Invalid email or password");
    }

    // Faz login anônimo no Firebase para satisfazer as regras do Firestore
    await signInAnonymously(auth);

    // Salva no localStorage para simular sessão
    if (typeof window !== "undefined") {
        localStorage.setItem(
            "mock-auth-user",
            JSON.stringify({
                uid: user.uid,
                email: user.email,
            })
        );
    }

    return {
        uid: user.uid,
        email: user.email,
    };
}

export async function mockSignOut(): Promise<void> {
    if (typeof window !== "undefined") {
        localStorage.removeItem("mock-auth-user");
    }
    await firebaseSignOut(auth);
}

export function getMockUser(): MockUser | null {
    if (typeof window === "undefined") return null;

    const stored = localStorage.getItem("mock-auth-user");
    return stored ? JSON.parse(stored) : null;
}

export function isMockAuthEnabled(): boolean {
    return process.env.NEXT_PUBLIC_MOCK_AUTH === "true";
}
