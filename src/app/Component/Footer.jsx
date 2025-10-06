import Nav from "@/app/Component/Nav";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-[#1E1E1E] text-white">
            <div className=" flex flex-col md:flex-row md:justify-between items-center gap-8w-full max-w-[1440px] mx-auto px-14 py-20"  >
                <div className="text-center md:text-left">
                    <h2 className="text-5xl font-bold font-[montserrat]">
                        <a href="https://en.wikipedia.org/wiki/Man_Ray" className="mt-4 inline-block underline hover:text-white transition-colors">
                            Man Ray
                        </a>
                    </h2>
                </div>

                <div className="flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-right text-gray-300">
                    <div className="md:mr-8 font-[montserrat]">
                        <p>Shao-Jin, Liu</p>
                        <p>Charlotte</p>
                        <p>35019835</p>
                        <p>s.liu0288@student.monash.edu</p>
                        <a href="https://youtu.be/dQw4w9WgXcQ?si=sWNMwMkHZvPCIHmk" className="block mt-4 underline hover:text-white transition-colors">
                            Click here to CHECK
                        </a>
                        
                        <a href="https://youtu.be/YQZEoZ4W0ac?si=jgy8XEXbRXGI1odk" className="block mt-4 underline hover:text-white transition-colors">
                            Have a nice day!
                        </a>
                    </div>
                </div>
            </div>

        </footer>
    );
}
