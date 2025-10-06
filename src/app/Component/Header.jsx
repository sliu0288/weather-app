import Nav from "@/app/Component/Nav";
import Link from "next/link";

export default function Header() {
    return (
        <header className="w-full h-20 bg-[#F2F1ED] border-b flex justify-center items-center px-6 lg:px-6">
            <div className="w-full max-w-7xl h-full mx-auto p-6 flex justify-between items-center">
                <Link href="/" className="text-black font-bold lg:text-2xl font-[montserrat]">
                    Man Ray
                </Link>
                <Nav />
            </div>
        </header>
    );
}

