import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useSelector, useDispatch } from "react-redux";
import { removeUser } from "../store/userSlice";
import { changeLanguage } from "../store/configSlice";
import { toggleGPTSearchView } from "../store/gptSlice";
import { toast } from "react-toastify";
import { Globe, Home, SearchCode } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "../utils/constants";

const Header = () => {
  const [showUsername, setShowUsername] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);
  const showGPTSearchPage = useSelector(
    (state) => state.gpt?.showGPTSearchPage
  );

  const handleGPTSearch = () => {
    dispatch(toggleGPTSearchView());
  };

  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  const handleSignOut = async () => {
    try {
      // Step 1: Attempt to sign out the user
      await signOut(auth);
      // Step 2: Clear user from Redux store
      dispatch(removeUser());
      // Step 3: Navigate to home page
      navigate("/");
      // Step 4: Show success message
      toast.success("You have been signed out successfully.");
    } catch (error) {
      // Step 5: Handle error if sign-out fails
      console.error("Error during sign out", error.message);
      toast.error("Sign Out failed. Try again later.");

      // Step 6: Optional - navigate to a fallback error page
      navigate("/error"); // TODO: Build an error page
    }
  };

  return (
    <nav className="w-screen fixed z-10 px-5 py-1 bg-white/90 flex items-center justify-between">
      {/* 1. Left-side of the nav-bar */}
      <div className="flex gap-3">
        <img
          src="/logo.png"
          alt="Cinemate logo"
          className="self-center h-10 w-10 border rounded-full p-1 bg-white"
        />
        <span className="font-bold text-red-600 text-2xl font-sans">
          Cinemate GPT
        </span>
      </div>

      {/* 2. Right-side of the nav-bar */}
      <div className="flex gap-6 items-center text-white text-sm font-medium ">
        {/* 2.1 Multi-language Support Option */}
        {showGPTSearchPage && (
          <div className="flex  px-2 py-1  bg-black text-white cursor-pointer rounded-sm ">
            <span className="rounded-sm cursor-pointer">
              <Globe size={20} />
            </span>
            <select
              className="cursor-pointer outline-0 tracking-wide"
              onChange={handleLanguageChange}
              defaultValue={"en"}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option
                  key={lang.identifier}
                  value={lang.identifier}
                  className=" bg-black"
                >
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        )}
        {/* 2.2 GPT Search bar  */}
        <button
          className="bg-red-700 px-3 py-1 font-serif flex items-center justify-between gap-2 
          tracking-wide cursor-pointer rounded-2xl hover:opacity-80 border border-red-700
          active:bg-red-500 active:scale-96 transition-all duration-150"
          onClick={handleGPTSearch}
        >
          {showGPTSearchPage ? (
            <>
              <Home size={20} />
              Go to Home Page
            </>
          ) : (
            <>
              <SearchCode size={20} />
              Search movies with GPT
            </>
          )}
        </button>
        {/* 2.3 user Icon */}
        <div>
          <img
            src="/UserIcon.png"
            alt="User icon"
            className="bg-white rounded-full cursor-pointer border"
            height={10}
            width={30}
            onMouseOver={() => setShowUsername(true)}
            onMouseOut={() => setShowUsername(false)}
          />
          {showUsername && (
            <span
              className="absolute z-10 mt-1 px-4 py-0.5 rounded-4xl font-serif tracking-wider
              border border-blue-900/40 bg-blue-950/60 text-amber-300"
            >
              {user?.displayName}
            </span>
          )}
        </div>
        {/* 2.4 Sign out Button */}
        <button
          className=" text-white font-semibold bg-red-700 px-3 py-1 rounded-2xl cursor-pointer 
           active:bg-red-800 active:scale-95 transition-all duration-150"
          onClick={handleSignOut}
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
};

export default Header;
