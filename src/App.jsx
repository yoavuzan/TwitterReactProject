import PostTweet from "./Pages/PostTweet";
import Profile from "./Pages/Profile";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SimpleNavbar from "./components/SimpleNavbar";
import { useState } from "react";
import UserContext from "./context/UserContext";

function App() {
  const [username, setUsername] = useState("DEFAULT_USER");
  return (
    <BrowserRouter>
      <SimpleNavbar />
      <UserContext.Provider value={{ username, setUsername }}>
        <Routes>
          <Route path="/tweet" element={<PostTweet />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </UserContext.Provider>
    </BrowserRouter>
  );
}

export default App;
