import { useParams } from "react-router-dom";
import { useGetSinglePostQuery, useCreateCommentMutation, useGetAllCommentsQuery } from "../../services/apiSlice";
import { useState } from "react";
import CommentItem from "../../Components/CommentItem";

function Post() {
    const { id } = useParams();
    const [commentText, setCommentText] = useState(""); 
    
    // API Hooks
    const { data, isLoading: isBlogLoading, isError } = useGetSinglePostQuery(id);
    const [createComment, { isLoading: isPosting }] = useCreateCommentMutation();
    const { data: commentsResponse, isLoading: isCommentsLoading } = useGetAllCommentsQuery({ 
        blogId: id, 
        pageSize: 5,
        isAscending: false, 
    });

    // Data Extraction
    const postData = data?.data?.data || data?.data || {};
    const commentsArray = commentsResponse?.data?.records || [];

    const buildTree = (flatComments) => {
    const map = {};
    const tree = [];
    flatComments.forEach(c => map[c.id] = { ...c, replies: [] });
    flatComments.forEach(c => {
      if (c.parentCommentId && map[c.parentCommentId]) {
        map[c.parentCommentId].replies.push(map[c.id]);
      } else {
        tree.push(map[c.id]);
      }
    });
    return tree;
  };

  // --- USE IT HERE ---
  const commentTree = buildTree(commentsArray);

    // --- IMAGE LOGIC INTEGRATION --
    
 
  const BASE_URL = "http://192.168.31.161:5023";
  const FALLBACK_IMG = "https://placehold.co/600x400/000000/ff0000?text=Burogu+Blog";

  // 2. Logic to handle the path
  let path = postData.blogImgagePath || "";

  // Remove leading slashes if any, to avoid //
  if (path.startsWith('/')) path = path.substring(1);

  // 3. Construct URL: 
  // If the path already has 'images/', don't add 'Images/' again.
  // Use lowercase 'images' to match your error log output.
  const imageSrc = (path === "string" || path === "stridfadfang" || !path) 
    ? FALLBACK_IMG 
    : `${BASE_URL}/${path}`;
     

    const handleCommentSubmit = async () => {
        if (!commentText.trim()) return;
        const payload = {
            commentContent: commentText,
            commentLiskes: 0,
            commentDislikes: 0,
            blogId: id,
            parentCommentId: null
        };
        try {
            await createComment(payload).unwrap();
            setCommentText(""); 
        } catch (err) {
            console.error("Submission failed:", err);
        }
    };

    if (isBlogLoading) return <div className="status-msg">Loading post...</div>;
    if (isError) return <div className="status-msg">Post not found.</div>;

    return (
        <div className="post-page"> 
          <header className="blog-hero">
                {/* The Main Background Image */}
                <div 
                    className="hero-image-layer" 
                    style={{ backgroundImage: `url(${imageSrc})` }} 
                />
                
                {/* Dark Gradient Overlay for Text Readability */}
                <div className="hero-overlay-dark" />

                <div className="hero-content-inner">
                    <span className="hero-timestamp">15 minutes ago</span>
                    <h1 className="hero-main-title">{postData.blogTitle}</h1>
                    
                    <div className="hero-button-row">
                        <button className="read-more-btn">Read More</button>
                        <button className="like-dislike-btn">
                            👍 {postData.blogLiskes || 0}
                        </button>
                        <button className="like-dislike-btn">
                            👎 {postData.blogDislikes || 0}
                        </button>
                    </div>
                </div>
            </header>

            <article className="post-article-container">
                <p className="article-author-line">By {postData.blogAuthor || "Admin"}</p>
                <div className="article-text-content">
                    {postData.blogDescription}
                </div>
            </article>

            {/* Comment Section remains below */}
            <div className="commentbox">
                <h2>Leave a Comment</h2>
                <div className="input-group">
                    <input 
                        type="text" 
                        placeholder={isPosting ? "Posting..." : "Write here..."}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        disabled={isPosting}
                    />
                    <button 
                        className="loginBtn" 
                        onClick={handleCommentSubmit}
                        disabled={isPosting || !commentText.trim()}
                    >
                        {isPosting ? "..." : "Submit"}
                    </button>
                </div>
                <hr className="red-line-hr"/>

                <div className="comment-section">
                    <h2>Comments ({commentsArray.length})</h2>
                    {isCommentsLoading ? (
                        <p>Loading comments...</p>
                    ) : (
                        <div className="comments-list">
                            {commentTree.map((comment) => (
                                <CommentItem comment={comment}/>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Post;