import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Learning from "./pages/Learning";
import Stories from "./pages/Stories";
import Game from "./pages/Game";
import Conan from "./pages/Conan";

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/learning">Learning</Link> |{" "}
        <Link to="/stories">Stories</Link> | <Link to="/game">Game</Link> |{" "}
        <Link to="/conan">Conan</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learning" element={<Learning />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/game" element={<Game />} />
        <Route path="/conan" element={<Conan />} />
      </Routes>
    </>
  );
}