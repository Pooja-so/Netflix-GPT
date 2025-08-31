import Header from "./Header";
import { useSelector } from "react-redux";
import VideoContainer from "./VideoContainer";
import MovieListContainer from "./MovieListContainer";
import GPTSearchPage from "./GPTSearchPage";
import useFetchAllMovies from "../hooks/useFetchAllMovies";

const Browse = () => {
  const showGPTSearchPage = useSelector(
    (state) => state.gpt?.showGPTSearchPage
  );

  const { isLoadingAny } = useFetchAllMovies();
  if (isLoadingAny) return <p>Loading all movies..</p>;

  //TODO: return isLoadingAny ? <Loader /> : <MoviesDashboard />;

  return (
    <div className="h-screen overflow-y-auto scrollbar-hide">
      <Header />
      {showGPTSearchPage ? (
        <GPTSearchPage />
      ) : (
        <>
          <VideoContainer />
          <MovieListContainer />
        </>
      )}
    </div>
  );
};

export default Browse;
