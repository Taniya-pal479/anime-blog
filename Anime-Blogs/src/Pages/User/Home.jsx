import RecentPost from "../../Components/RecentPost";
import { useGetRecentPostsQuery } from "../../services/apiSlice";

function Home() {
  const { data: posts, isLoading, isError } = useGetRecentPostsQuery();
 console.log(posts)
  return (
    <main className="home-wrapper">
      <div className="outerContainer">
        <div className="hero-content">
          <h1>Konichiiwa こんにちは to Burogu desu</h1>
          <p>
            (こんにちは) is a Japanese greeting that means "hello" or "good
            afternoon". It is used during the daytime, bringing a warm start to
            your reading journey.
          </p>
        </div>
      </div>

      {isError && (
        <p className="status-msg">Gomen nasai! Something went wrong.</p>
      )}

      <RecentPost posts={posts} isLoading={isLoading} />
    </main>
  );
}

export default Home;
