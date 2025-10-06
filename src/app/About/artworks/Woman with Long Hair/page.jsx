import Image from "next/image";

export default function WomanWithLongHairPage() {
  return (
    <main className="bg-white py-16">
      <div className="w-full max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <img
            src="https://www.arthistoryproject.com/site/assets/files/8458/man_ray_-_woman_with_long_hair_1929_dada_photograph_small.webp"
            alt="Woman with Long Hair"
            width={800}
            height={1000}
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold font-montserrat">Woman with Long Hair</h1>
          <p className="text-lg text-gray-500 mt-2">Man Ray, 1929</p>
          <p className="mt-6 text-xl text-gray-700">
            這是一張超現實主義的經典照片，透過負片效果和獨特的構圖，展現了頭髮如瀑布般流動的夢幻景象。
          </p>
        </div>
      </div>
    </main>
  );
}