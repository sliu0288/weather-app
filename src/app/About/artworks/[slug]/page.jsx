// I have asked AI to help me explain the [slug] setting, but it did not work, so I gave up and tried other methods.

import Image from 'next/image';
import { worksData } from '@/app/slug library/data';


export default function ArtworkDetailPage({ params }) {
  
  const artwork = worksData.find(work => work.slug === params.slug);


  if (!artwork) {
    return (
      <main className="p-8 text-center">
        <h1 className="text-4xl font-bold">Bomn</h1>
        <p className="mt-4">I don't know why this slug cannot connect, I tried but I'm stupid.</p>
      </main>
    );
  }

  return (
    <main className="bg-white py-16">
      <div className="w-full max-w-4xl mx-auto px-6">

        <div className="mb-8">
          <img
            src={artwork.imgSrc}
            alt={artwork.title}
            width={800}
            height={1000}
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>

        <div>
          <h1 className="text-4xl md:text-5xl text-center font-bold text-black font-[montserrat]">{artwork.title}</h1>
          <p className="text-lg text-center font-[montserrat] text-black mt-4">{artwork.subtitle}</p>
          <p className="mt-4 text-xl text-center font-[montserrat] text-[#1E1E1E]">
            {artwork.description}
          </p>
        </div>
      </div>
    </main>
  );
}