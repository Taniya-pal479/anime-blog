import React from 'react';
import { useState } from 'react';

const CommentItem = ({ comment }) => {
  const [isReplying, setIsReplying] = useState(false);

  return (
    <div style={{ marginLeft: comment.parentCommentId ? '30px' : '0px', padding: '10px' }}>
      <p>{comment.commentContent}</p>
      
      {/* The Reply Button */}
      <button onClick={() => setIsReplying(!isReplying)} style={{    cursor: 'pointer', fontSize:" 12px",
    color: "red",
    padding: "5px 10px",
    border:" 1px solid red",
    borderRadius: "6px"}}>
        {isReplying ? "Cancel" : "Reply"}
      </button>

      {/* Reply Input Box */}
      {isReplying && (
        <div style={{ marginTop: '10px' }}>
          <input type="text" placeholder="Write a reply..." />
          <button style={{    cursor: 'pointer', fontSize:" 12px",
    color: "red",
    padding: "5px 10px",
    border:" 1px solid red",
    borderRadius: "6px"}}>Submit</button>
        </div>
      )}

      {/* Recursive rendering of replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="nested-replies">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentItem;