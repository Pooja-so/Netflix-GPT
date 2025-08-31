import GPTSearchBar from "./GPTSearchBar";
import GPTMovieSuggestions from "./GPTMovieSuggestions";

const GPTSearchPage = () => {
  return (
    <div className="relative h-full">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/FilmBackground.png')] bg-cover bg-center "></div>
      <div className="absolute bg-black/60 h-full w-full"> </div>
      <GPTSearchBar />
      <GPTMovieSuggestions />
    </div>
  );
};

export default GPTSearchPage;
