"use client"
import Image from 'next/image';
import { worksData } from '@/app/slug library/data';
import { Parallax } from 'react-scroll-parallax';

export default function Charlotte() {

    return (
        <><div className="relative min-h-screen flex items-center justify-center ">
            <img
                className="absolute inset-0 w-full h-full object-cover -z-10 blur-[5px]"
                src="https://media.showstudio.com/original_images/145350010698.gif"
                alt="Abstract background animation" />
            <div className="flex flex-col items-center">
                <h1 className="text-5xl text-center md:text-7xl font-medium text-shadow-lg text-white font-[montserrat]">
                    <Parallax speed={10}>
                        Charlotte, Liu
                    </Parallax>
                </h1>
                <p className="text-2xl text-white mt-2 font-[montserrat] "> Monash University</p>
                <p className="text-2xl text-white mt-2 font-[montserrat]">Master of Design</p>
                <p className="text-2xl text-white mt-2 font-[montserrat]">35091835</p>
                <p className="text-xl text-white mt-2 font-[montserrat]">sliu0288@student.monash.edu</p>
                <a href='https://youtu.be/YQZEoZ4W0ac?si=1IPWP9bTeG26Fmyq' className="block  text-xl text-white mt-2 font-[montserrat] underline hover:bg-[#1E1E1E] transition-colors">
                    Welcome to contact!</a>
            </div>
        </div>

                {/*This template is from teailwind.css website as a reference*/}        
                <form className="mx-auto mt-16 mb-16 max-w-xl">
                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 ">
                        <div>
                            <label htmlFor="first-name" className="block text-sm font-[montserrat] text-white">First name</label>
                            <div className="mt-2.5">
                                <input type="text" id="first-name" className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="last-name" className="block text-sm font-[montserrat] text-white">Last name</label>
                            <div className="mt-2.5">
                                <input type="text" id="last-name" className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500" />
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="email" className="block text-sm font-[montserrat] text-white">Email</label>
                            <div className="mt-2.5">
                                <input type="email" id="email" className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500" />
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="message" className="block text-sm font-[montserrat] text-white">Message</label>
                            <div className="mt-2.5">
                                <textarea id="message" rows="4" className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500"></textarea>
                            </div>
                        </div>
                    </div>
                    <div className="mt-10">
                        <button type="submit" className="block w-full rounded-md bg-gray-700 px-3.5 py-2.5 text-center text-sm font-[montserrat] text-white shadow-sm hover:bg-indigo-400 transition-colors">
                            Let's talk
                        </button>
                    </div>
                </form>

        </>

    );
}
