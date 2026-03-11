import "./App.css";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/User/Home.jsx";
import Dashboard from "./Pages/Admin/Dashboard.jsx";
import AdminLayout from "./Pages/Admin/AdminLayout.jsx";
import UserLayout from "./Pages/User/UserLayout.jsx";
import Post from "./Pages/User/Post.jsx";
import Profile from "./Pages/User/Profile.jsx";
import AddPost from "./Pages/Admin/AddPost.jsx";
import ViewUser from "./Pages/Admin/ViewUser.jsx";
import AllPost from "./Pages/Admin/AllPost.jsx";
import Login from "./Pages/Auth/Login.jsx";
import Register from "./Pages/Auth/Register.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/dashboard" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="addpost" element={<AddPost />} />
            <Route path="users" element={<ViewUser />} />
            <Route path="allpost" element={<AllPost />} />
          </Route>
          <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />} />
            <Route path="post/:id" element={<Post />} />
            <Route path="profile/:id" element={<Profile />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
