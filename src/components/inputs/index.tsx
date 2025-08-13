'use client'

import { Search } from "lucide-react";
import { usePostStore } from "@/store/posts";

export function BarraPesquisa() {

    const { searchTerm, setFilteredPosts} = usePostStore();

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFilteredPosts(e.target.value);
    }

    return(
        <div className="hidden sm:flex items-center bg-white rounded-lg px-3 py-1 text-gray-800 w-64">
            <Search size={18} className="text-gray-500 mr-2" />
            <input
                value={searchTerm}
                type="text"
                placeholder="Buscar contato..."
                onChange={handleOnChange}
                className="flex-1 outline-none bg-transparent text-sm"
            />
        </div>
    )
}
