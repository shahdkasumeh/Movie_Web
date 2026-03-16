import "./App.css";
import Header from "./components/Header";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import MyList from "./components/MyWatchList";
import Trending from "./components/Trending";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/MyList" element={<MyList />} />
        <Route path="/Trending" element={<Trending />} />
      </Routes>
    </>
  );
}

export default App;
