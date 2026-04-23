import Navbar from "@/components/Navbar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Navbar />
            <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
            <footer className="text-center text-xs text-gray-400 py-6 mt-auto">
                © {new Date().getFullYear()} ProdutoFácil — Todos os direitos reservados
            </footer>
        </>
    );
}
