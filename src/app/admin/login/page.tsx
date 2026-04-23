"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { mockSignIn, isMockAuthEnabled } from "@/lib/mockAuth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            // Tenta usar mock auth primeiro (se habilitado)
            if (isMockAuthEnabled()) {
                await mockSignIn(email, password);
            } else {
                // Caso contrário usa Firebase
                await signInWithEmailAndPassword(auth, email, password);
            }
            router.replace("/admin");
        } catch {
            setError("Email ou senha incorretos. Verifique suas credenciais.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex">
            {/* Left panel — decorative */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-violet-700 via-violet-600 to-indigo-700 relative overflow-hidden flex-col justify-between p-12">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(255,255,255,0.08)_0%,_transparent_60%)]"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-900/40 rounded-full translate-x-24 translate-y-24 blur-3xl"></div>

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-16">
                        <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                            <span className="text-white font-black text-lg">P</span>
                        </div>
                        <span className="text-white font-black text-2xl tracking-tight">ProdutoFácil</span>
                    </div>
                    <h2 className="text-white text-5xl font-black leading-tight mb-5 tracking-tight">
                        Painel de<br />Controle
                    </h2>
                    <p className="text-white/60 text-base leading-relaxed max-w-xs">
                        Gerencie seus produtos, controle o estoque e atualize seu catálogo com facilidade.
                    </p>
                </div>

                <div className="relative z-10 flex flex-col gap-3">
                    {[
                        { icon: "📦", text: "Adicionar e editar produtos" },
                        { icon: "📊", text: "Controle de estoque em tempo real" },
                        { icon: "⭐", text: "Destaque seus melhores produtos" },
                    ].map((item) => (
                        <div key={item.text} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
                            <span className="text-lg">{item.icon}</span>
                            <span className="text-white/80 font-medium text-sm">{item.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right panel — form */}
            <div className="flex-1 flex items-center justify-center bg-slate-50 px-6 py-12">
                <div className="w-full max-w-sm">
                    {/* Mobile branding */}
                    <div className="lg:hidden flex items-center gap-2.5 mb-10 justify-center">
                        <div className="w-9 h-9 bg-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/30">
                            <span className="text-white font-black">P</span>
                        </div>
                        <span className="text-xl font-black text-slate-900">Produto<span className="text-violet-600">Fácil</span></span>
                    </div>

                    <h1 className="text-3xl font-black text-slate-900 mb-1.5 tracking-tight">Bem-vindo de volta</h1>
                    <p className="text-slate-500 text-sm font-medium mb-8">Entre com suas credenciais de administrador</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-white border-2 border-slate-200 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 rounded-xl px-4 py-3 text-sm outline-none transition-all placeholder:text-slate-400 font-medium shadow-sm"
                                placeholder="admin@exemplo.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Senha</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-white border-2 border-slate-200 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 rounded-xl px-4 py-3 pr-11 text-sm outline-none transition-all placeholder:text-slate-400 font-medium shadow-sm"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                                >
                                    {showPassword ? (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                                    ) : (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="flex items-start gap-2.5 bg-red-50 text-red-600 text-sm font-medium p-3.5 rounded-xl border border-red-100">
                                <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-violet-500/20 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:hover:translate-y-0 disabled:shadow-none mt-2"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Entrando...
                                </span>
                            ) : "Entrar no Painel"}
                        </button>
                    </form>

                    {/* Demo credentials hint */}
                    {process.env.NEXT_PUBLIC_DEMO_ADMIN_EMAIL && (
                        <button
                            type="button"
                            onClick={() => {
                                setEmail(process.env.NEXT_PUBLIC_DEMO_ADMIN_EMAIL!);
                                setPassword(process.env.NEXT_PUBLIC_DEMO_ADMIN_PASSWORD!);
                            }}
                            className="w-full mt-3 text-sm font-medium text-violet-600 hover:text-violet-700 hover:bg-violet-50 py-2 rounded-lg transition-colors border border-violet-200"
                        >
                            💡 Usar credenciais de teste
                        </button>
                    )}

                    <div className="mt-6 p-3 bg-amber-50 border border-amber-200 rounded-xl">
                        <p className="text-xs font-semibold text-amber-800 mb-1.5">📝 Credenciais de teste (desenvolvimento):</p>
                        <code className="text-xs text-amber-700 block font-mono leading-relaxed">
                            Email: {process.env.NEXT_PUBLIC_DEMO_ADMIN_EMAIL || "admin@teste.com"}<br />
                            Senha: {process.env.NEXT_PUBLIC_DEMO_ADMIN_PASSWORD || "123456"}
                        </code>
                    </div>

                    <p className="text-center text-xs text-slate-400 mt-6">
                        <a href="/" className="hover:text-violet-500 transition-colors">← Voltar à loja</a>
                    </p>
                </div>
            </div>
        </div>
    );
}
