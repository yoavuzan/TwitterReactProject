import "./App.css";
import PostTweet from "./components/PostTweet";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/tweet" element={<PostTweet />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
