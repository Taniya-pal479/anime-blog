import { useNavigate } from "react-router-dom";
import { useGetRecentPostsQuery } from "../../services/apiSlice"; //

function AllPost() {
  const navigate = useNavigate();
  
  // Fetching data from the backend
  const { data, isLoading, isError } = useGetRecentPostsQuery();

  const handleClick = (id) => {
    navigate(`/post/${id}`); // Dynamic navigation based on post ID
  };

  if (isLoading) return <div className="loading">Loading posts...</div>;
  if (isError) return <div className="error">Error loading posts. Please check your connection.</div>;

  // Accessing the array from the "data" property of your backend response
  const posts = data?.data?.records || [];
  console.log(posts)

  return (
    <div className="allpost">
      {posts.map((post) => (
        <div className="postCard" key={post.id}>
          {/* Using blogImgagePath from your API response */}
          <img 
            src={post.blogImgagePath || "https://via.placeholder.com/300"} 
            alt={post.blogTitle} 
          />
          
          {/* Using blogTitle from your API response */}
          <h3>{post.blogTitle}</h3>
          
          <button onClick={() => handleClick(post.id)}>
            Read More
          </button>
        </div>
      ))}

      {posts.length === 0 && <p>No posts found.</p>}
    </div>
  );
}

export default AllPost;