import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import './App.css'
import Posts from './pages/Posts';
import CreatePost from './pages/CreatePost';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/posts" element={<Posts />} />    {/* Posts page */}
      <Route path="/create-post" element={<CreatePost />} />
    </Routes>
  );
}

export default App;
