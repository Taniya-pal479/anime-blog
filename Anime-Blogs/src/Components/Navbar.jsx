import { Link, useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RemoveUser } from "../services/authSlice"; 

function Navbar({ toggleSidebar }) {
  const [open, setOpen] = useState(false);
  
  // RTK Query Update: Humne AuthSlice mein data 'user' object mein save kiya tha
  // State path: state.auth.user
  const user = useSelector((state) => state.auth?.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const dropRef = useRef(null);

  useEffect(() => {
    const handleDrop = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleDrop);
    return () => document.removeEventListener("mousedown", handleDrop);
  }, []);

  const handleLogout = () => {
    dispatch(RemoveUser());
    setOpen(false);
    navigate("/login");
  };

  return (
    <nav>
      <div className="menu-icon" onClick={toggleSidebar}>
        <span></span><span></span><span></span>
      </div>

      <div className="logo-section">
        <Link to="/" style={{ textDecoration: "none" }}>
          <h2 style={{ color: "red", fontStyle: "italic" }}>Burogu</h2>
        </Link>
        <p className="jp-text">ブログ</p>
      </div>

      <div ref={dropRef} className="profile">
        {/* Check if user exists in Redux State */}
        {user ? (
          <div className="avatar-wrapper" onClick={() => setOpen((prev) => !prev)}>
            <img
              src={
                user.profile 
                  ? `http://192.168.31.161:5023/Images/${user.profile}` 
                  : "/default-avatar.png"
              }
              alt="User"
            />
          </div>
        ) : (
          <Link to="/login">
            <button className="loginBtn">Sign in</button>
          </Link>
        )}

        {open && user && (
          <div className="dropdown">
            <div className="user-info">
              {/* Aapke backend response mein 'name' ki jagah claims ho sakte hain, 
                  agar login response mein name hai toh user.name chalega */}
              <p className="user-name">{user.userName || user.name || "User"}</p>
              <hr className="red-line-hr" style={{ width: "100%", margin: "5px 0" }} />
            </div>
            
            {/* Role check based on your Token claims */}
            {(user.role === "Admin" || user.userRole === "Admin") && (
              <Link to="/dashboard" onClick={() => setOpen(false)}>
                <p>Dashboard</p>
              </Link>
            )}
            
            <Link to="profile/:id" onClick={() => setOpen(false)}>
              <p>Profile</p>
            </Link>
            <p className="logout-text" onClick={handleLogout}>Sign out</p>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;