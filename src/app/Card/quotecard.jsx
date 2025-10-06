
const QuoteCard = ({ quote }) => {
  return (
    <blockquote className="selection:bg-[#a0a0a0] selection:text-white border-l-4 border-[#a0a0a0] pl-6 py-4 mb-8 ">
      <p className="text-xl md:text-2xl font-[montserrat] italic text-black">
        “{quote.text}”
      </p>
      <footer className="text-right mt-4 font-[montserrat] text-black">
        - {quote.author}
      </footer>
    </blockquote>
  );
};

export default QuoteCard;
