"use client"
import Image from "next/image";
import { Parallax, ParallaxBanner } from 'react-scroll-parallax'; 

export default function Home() {
  return (
    <>
      <ParallaxBanner
        layers={[
          { image: 'https://cdn.prod.website-files.com/5d813fb808863e1c167f6576/65071bdc451eb2fd8bbcfec1_60586fc02aff0f23e0047a5a_manray-noireetblanche-1926.jpeg', speed: -15 }
        ]}
        className="h-screen relative w-full flex items-center justify-center text-center bg-cover bg-center" >

        {/* Herosection */}
        <div className="absolute inset-0 flex items-center justify-center text-center text-white p-4">
          <div className="p-8 max-w-3xl">
            <h1 className="text-2xl md:text-4xl font-[montserrat]">
              "It has never been my object to record my dreams, just the determination to realize them."
            </h1>
            <p className="mt-4 text-xl font-[montserrat]">- Man Ray</p>
          </div>
        </div>
      </ParallaxBanner>


        <div className="bg-[#F2F1ED]">

          {/*Section 1*/}
          <section className="flex flex-col lg:flex-row  items-center gap-10 lg:gap-10 w-full max-w-[1440px] mx-auto py-2 px-2 ">
            <div className=" w-full lg:w-1/2 text-center lg:text-left ">
              <Parallax speed={20}>
                <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold m-12 font-[montserrat] text-black">
                  WHO IS
                </h1>
                <h1 className="text-5xl sm:text-6xl lg:text-8xl font-normal m-12 text-black font-[montserrat]">
                  Man Ray?
                </h1>
              </Parallax>
            </div>

            <div className="w-full lg:w-1/2 flex">
              <Parallax speed={20}>
                <img
                  className=" h-auto object-cover rounded-lg shadow-xl"
                  src="https://cdn.britannica.com/17/68417-050-016921D3/Man-Ray.jpg"
                  alt="A portrait of Man Ray"
                  width={600}
                  height={800}
                />
              </Parallax>
            </div>
          </section>

          {/*Section 2 */}
          <section className="w-full p-24">
            <div className="flex flex-col lg:flex-row items-center w-full max-w-[1440px] ">
              <div className=" flex w-full  lg:w-1/2">
                <Parallax speed={10}>
                  <img
                    className=" h-auto object-cover rounded-lg drop-shadow-lg "
                    src="https://gagosian.com/media/images/artists/man-ray/o4MXzIx78di8_4800x4800.jpg"
                    alt="A portrait of Man Ray"
                    width={600}
                    height={484}
                  />
                </Parallax>
              </div>

              <div className="w-full lg:w-1/2 text-center lg:text-left p-[24px]">
                <Parallax speed={20}>
                  <h2 className="text-5xl lg:text-6xl font-medium text-black font-[montserrat]">
                    Man Ray
                  </h2>
                  <p className="text-lg font-[montserrat] text-black mt-2 mb-4">
                    Born Emmanuel Radnitzky, August 27, 1890 – November 18, 1976
                  </p>
                  <div className="text-base text-black space-y-4 font-[montserrat]">
                    <p>
                      He was an American visual artist who spent most of his career in Paris. He was a significant contributor to the Dada and Surrealist movements, although his ties to each were informal. He produced major works in a variety of media but considered himself a painter above all.</p>
                    <p>
                      He was a photography innovator as well as a fashion and portrait photographer, and is noted for his work with photograms, which he called "rayographs" in reference to himself.
                    </p>
                  </div>
                </Parallax>
              </div>


            </div>
          </section >

          {/*Section 3 */}
          <section className="w-full ">
            <div className="flex flex-col lg:flex-row items-center gap-16 w-full max-w-[1440px] mx-auto p-6 lg:p-14">
              <div className="w-full lg:w-1/2 text-center lg:text-left ">
                <Parallax speed={20}>
                  <h2 className="text-5xl lg:text-6xl font-normal text-black font-[montserrat] mb-8 align-middle">
                    Later life
                  </h2>
                  <div className="lg:flex-row text-base text-black font-[montserrat] space-y-5 ">
                    <p>
                      In 1951, Man Ray returned to Paris with his wife, continuing his creative work until his death in 1976. During this period, he reinterpreted his early works and published an autobiography.
                    </p>
                    <p>
                      He is buried with his wife in the Montparnasse Cemetery, with an epitaph reading, "Unconcerned, but not indifferent." His wife established a trust for his work and donated generously, with most of his studio's contents now housed at the Centre Pompidou.
                    </p>
                  </div>
                </Parallax>
              </div>
              <div className=" max-h-[400px]:w-1/2 max-w-[700px]">
                <Parallax speed={20}>
                  <img className="w-full h-auto object-cover rounded-lg drop-shadow-lg"
                    src="https://proedu.com/cdn/shop/articles/Man_Ray.jpg?v=1732393076&width=1400"
                    alt="Artwork"
                    width={800}
                    height={600}
                  />
                </Parallax>
              </div>
            </div>
          </section>

          {/*Section 4 */}
          <section className="w-full py-16">
            <div className="flex flex-col lg:flex-row items-start gap-6 w-full max-w-[1440px] mx-auto px-14">
              <div className="w-full lg:w-1/2 flex flex-col">
                <Parallax speed={10}>
                  <img src="https://i0.wp.com/fraenkelgallery.com/wp-content/uploads/2012/07/MR-0233.jpg?fit=1380%2C1078&quality=90&strip=all&ssl=1" alt="Noire et Blanche by Man Ray, 1926"
                    width={600}
                    height={450}
                    className="w-full h-auto object-cover rounded-lg drop-shadow-lg" />
                  <div className="mt-22">
                    <h2 className="text-5xl lg:text-6xl font-normal text-black font-[montserrat] mb-6">
                      Hollywood
                    </h2>
                    <div className="text-base text-black font-[montserrat] space-y-5">
                      <p>
                        Forced to return to the United States by World War II, Man Ray lived in Los Angeles from 1940 to 1951, where he focused his creative energy on painting. Shortly after arriving, he met Juliet Browner, a dancer, and they married in 1946 in a double wedding with their friends Max Ernst and Dorothea Tanning. During this period, they were also friends with George Hodel, a suspect in the "Black Dahlia" murder case. In 1948, Man Ray had a major solo exhibition in Beverly Hills, which featured a diverse range of work, including his newly completed Shakespearean Equations series.
                      </p>
                    </div>
                  </div>
                </Parallax>
              </div>
              <div className="w-full lg:w-1/2">
                <Parallax speed={20}>
                  <img src="https://upload.wikimedia.org/wikipedia/en/thumb/8/89/Man_Ray%2C_Lampshade%2C_391%2C_n._13%2C_July_1920.jpg/330px-Man_Ray%2C_Lampshade%2C_391%2C_n._13%2C_July_1920.jpg" alt="Le Violon d'Ingres by Man Ray"
                    width={600}
                    height={800}
                    className="w-full h-auto object-cover rounded-lg drop-shadow-lg" />
                </Parallax>
              </div>
            </div>
          </section >

        </div>
      </>
      );
}
