// src/components/Header.jsx
import { BookUser, Menu } from "lucide-react";
import { BarraPesquisa } from "../inputs"; 

export function Header() {
  return (
    <header className="bg-blue-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        
        {/* Logo + Nome do App */}
        <div className="flex items-center space-x-2">
          <BookUser size={28} className="text-white" />
          <span className="font-bold text-xl tracking-wide">Minha Agenda</span>
        </div>

        {/* Ícone Menu (mobile) */}
        <button className="sm:hidden p-2 rounded-md hover:bg-blue-500 focus:outline-none">
          <Menu size={22} />
        </button>

        <BarraPesquisa />
      </div>
    </header>
  );
}
