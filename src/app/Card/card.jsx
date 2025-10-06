"use client"
import Image from 'next/image';
import Link from 'next/link';
import { Parallax } from 'react-scroll-parallax';

const Card = ({ title, subtitle, imgSrc, imgAlt, slug }) => {
    return (
        
         // I don't know how to use ainmation when the mouse move to the pic and hover. so i asked AI help me deal problem
        // and i asked AI to explain how to use slug//

        <Link href={`/About/artworks/${slug}`} className="group block text-center">
            <Parallax speed={5}>
                <div className="aspect-[3/4] overflow-hidden rounded-lg ">
                    
                    <img
                        src={imgSrc}
                        alt={imgAlt || title}
                        width={400}
                        height={500}
                        className="
                            w-full h-full object-cover 
                            transition-transform duration-300 ease-in-out
                            group-hover:scale-110 " />
                </div>

                <div className='p-4'>
                    <Parallax speed={2}>
                        <h3 className="text-xl text-black font-regular font-[montserrat]">{title}</h3>
                        {subtitle && <p className="text-sm text-black font-[montserrat]">{subtitle}</p>}
                    </Parallax>
                </div>
            </Parallax>
        </Link>
    );
};

export default Card;

