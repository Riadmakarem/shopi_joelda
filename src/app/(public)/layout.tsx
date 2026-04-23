import Navbar from "@/components/Navbar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />
            <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">{children}</main>
            <footer className="border-t border-slate-100 mt-12">
                <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
                    <span>© {new Date().getFullYear()} ProdutoFácil — Todos os direitos reservados</span>
                    <a href="/admin/login" className="text-slate-300 hover:text-violet-500 transition-colors text-xs">
                        Área Administrativa
                    </a>
                </div>
            </footer>
        </div>
    );
}
