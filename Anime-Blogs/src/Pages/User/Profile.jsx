import { AiFillPlusCircle } from "react-icons/ai";
import { useSelector } from "react-redux";
import { jwtDecode } from "jwt-decode";
import { useGetRecentPostsQuery } from "../../services/apiSlice";
import PostCard from "../../Components/PostCard";
function Profile() {

const { user } = useSelector((state) => state.auth);
   // Decode the token to see the hidden data inside!
  const decoded = user?.accessToken ? jwtDecode(user.accessToken) : null;
 console.log("Decoded Token Claims:", decoded);

 const userName = decoded?.["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];
const userEmail = decoded?.["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"];

const { data: allPosts, isLoading } = useGetRecentPostsQuery({pageSize: 30});

  // 2. Filter posts by author
  const myBlogs = allPosts?.data?.records?.filter((post) => post.blogAuthor === userName) || [];
  console.log("post",myBlogs)

  if (isLoading) return <div>Loading your blogs...</div>;

  return (
    <div className="profile-page">
      {/* Hero Section */}
      <div className="profile-hero">
        <div className="profile-avatar-container">
          <img className="proImgDiv" src="https://media.craiyon.com/2025-07-19/umO9xNDXSpyB5H5v4OzGcw.webp" alt="Profile" />
          <label htmlFor="fileInput" className="plus-label">
            <AiFillPlusCircle className="plus" />
          </label>
          <input id="fileInput" type="file" style={{ display: "none" }} />
        </div>
        <h1 className="profile-name">{userName}</h1>
        <div className="profile-stats">
         <div className="profile-stats">
      <span>{userEmail}</span>
    </div>
        </div>

      </div>

      {/* Navigation Replaced with 'My Blogs' */}
      <div className="profile-tabs">
        <h2 className="active-tab">My Blogs</h2>
      </div>

      {/* Grid container for blogs */}
      <div className="my-blogs-grid">
        {myBlogs.length > 0 ? (
          myBlogs.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <p>You haven't posted any blogs yet.</p>
        )}
      </div>
    </div>
  );
}
export default Profile;