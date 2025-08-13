import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-center font-bold mt-9 text-5xl"> 404 - Página não encontrada! </h1>
            <p> Essa página não está disponível. </p>
            <Link href='/' className="underline hover:text-blue-600 dark:hover:text-blue-400"> Página Inicial </Link>
        </div>
    )
}