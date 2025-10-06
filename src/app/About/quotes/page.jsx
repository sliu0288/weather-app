"use client"
import QuoteCard from "@/app/Card/quotecard";
import { Parallax, ParallaxBanner } from 'react-scroll-parallax';

const quotesData = [
  { text: "An original is a creation motivated by desire. Any reproduction of an original is motivated by necessity. It is marvelous that we are the only species that creates gratuitous forms. To create is divine, to reproduce is human.", author: "Man Ray" },
  { text: "It has never been my object to record my dreams, just the determination to realize them.", author: "Man Ray" },
  { text: "A creator needs only one enthusiast to justify him.", author: "Man Ray" },
  { text: "Of course, there will always be those who look only at technique, who ask 'how', while others of a more curious nature will ask 'why'. Personally, I have always preferred inspiration to information.", author: "Man Ray" },
  { text: "I paint what cannot be photographed, that which comes from the imagination or from dreams, or from an unconscious drive.", author: "Man Ray" },
  { text: "I photograph the things that I do not wish to paint, the things which already have an existence.", author: "Man Ray" },
  { text: "One of the satisfactions of a genius is his will-power and obstinacy.", author: "Man Ray" },
  { text: "All critics should be assassinated.", author: "Man Ray" },
  { text: "Don't put my name on it. These are simply documents I make.", author: "Man Ray" },
  { text: "To me, a painter, if not the most useful, is the least harmful member of our society.", author: "Man Ray" }
];

export default function QuotesPage() {
  return (

    <><ParallaxBanner
      layers={[
        { image: 'https://timelessarthistory.wordpress.com/wp-content/uploads/2020/11/glasstears.jpg?w=1920&h=768&crop=1', speed: -15 }
      ]}
      className="h-[300] relative w-full flex items-center justify-center text-center bg-cover bg-center">
      <div className="absolute inset-0 flex items-center justify-center text-center p-4">
        <div className="p-8 max-w-3xl">
          <h1 className="text-2xl md:text-7xl font-medium text-black font-[montserrat] text-shadow-lg">
              Quotes
          </h1>
          <p className="mt-4 text-xl text-black font-[montserrat] font-medium text-shadow-lg">Wisdom and Musings from Man Ray</p>
        </div>
      </div>
    </ParallaxBanner>

      <div className="bg-[#F2F1ED] py-16 px-6">
        <div className="w-full max-w-4xl mx-auto">
          <div>
            {quotesData.map((quote, index) => (
              <QuoteCard key={index} quote={quote} />
            ))}
          </div>
        </div>
      </div></>
  );
}