import { useSelector } from "react-redux";
import lang from "../utils/languageConstants";

const GPTSearchBar = () => {
  const langKey = useSelector((state) => state.config.lang);
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <div className="w-[40%] h-[20%] absolute z-10 top-1/5 left-2/8 bg-black rounded-xl">
      <form onSubmit={handleSubmit} className="p-5 flex ">
        <input
          type="text"
          className=" w-full bg-gray-100 px-3 py-1 rounded-full rounded-r-none"
          placeholder={lang[langKey].gptSearchPlaceholder}
        />
        <button
          type="submit"
          className="py-2 px-2 bg-red-600 text-white rounded-full rounded-l-none cursor-pointer"
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GPTSearchBar;
