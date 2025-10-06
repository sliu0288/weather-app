import Card from "@/app/Card/card";
import Image from 'next/image';
import { worksData } from '@/app/slug library/data';
import Link from "next/link";



export default function ArtworkPage() {
    return (
        <section className="w-full py-16 bg-[#F2F1ED]">
            <div className="w-full max-w-[1440px] mx-auto px-14">
                <h2 className="text-black text-5xl lg:text-6xl text-center font-[montserrat] font-normal mb-12">
                    Man Ray's Famous works
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <Card title={"Woman with Long Hair"}
                        subtitle={"Man Ray, 1929"}
                        imgSrc={"https://www.arthistoryproject.com/site/assets/files/8458/man_ray_-_woman_with_long_hair_1929_dada_photograph_small.webp"}                       
                        slug={"woman-with-long-hair"}
                    />
                    <Card title={"Ingres' Violin"}
                        subtitle={"Man Ray, 1924"}
                        imgSrc={"https://cdn.europosters.eu/image/1300/le-violon-d-ingres-ingres-s-violin-1924-i20033.jpg"}
                        slug={"ingres-violin"}
                    />
                    <Card title={"André Breton"}
                        subtitle={"Man Ray, 1930"}
                        imgSrc={"https://uploads5.wikiart.org/images/man-ray/andr%C3%A9-breton-1930.jpg!Large.jpg"}
                        slug={"andré-breton"}
                    />
                    <Card title={"Dora Maar"}
                        subtitle={"Man Ray, 1936"}
                        imgSrc={"https://galleryintell.com/wp-content/uploads/2012/12/ManRay_DoraMaar-e1429541697394.jpg"}
                        slug={"dora-maar"}
                    />
                    <Card title={"Lee Miller"}
                        subtitle={"Man Ray, 1929"}
                        imgSrc={"https://uploads6.wikiart.org/images/man-ray/lee-miller.jpg"}
                        slug={"lee-miller"}
                    />
                    <Card title={"Self-Portrait with Gun"}
                        subtitle={"Man Ray, 1922"}
                        imgSrc={"https://uploads6.wikiart.org/images/man-ray/self-portrait-with-gun-1922.jpg!Large.jpg"}
                        slug={"self-portrait-with-gun"}
                    />
                    <Card title={"Erotique Voilée"}
                        subtitle={"Man Ray, 1933"}
                        imgSrc={"https://uploads4.wikiart.org/images/man-ray/veiled-erotic-meret-oppenheim-1933.jpg!Large.jpg"}
                        slug={"erotique-voilée"}
                    />
                    <Card title={"The Coat Stand"}
                        subtitle={"Man Ray, 1920"}
                        imgSrc={"https://uploads7.wikiart.org/images/man-ray/the-coat-stand-1920.jpg!Large.jpg"}
                        slug={"the-coat-standthe"} />
                </div>

            </div>
        </section>
    )
}