
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthProvider";
import { useAuth } from "./auth/AuthContext";

import SignIn from "./Pages/SignIn";
import PostTweet from "./Pages/PostTweet";
import Profile from "./Pages/Profile";
import SimpleNavbar from "./components/SimpleNavbar";

import "bootstrap/dist/css/bootstrap.min.css";

// ✅ Protected route wrapper
function ProtectedRoute({ children }) {
  const { activeUser, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!activeUser) {
    return <SignIn />; // redirect to login if not signed in
  }

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NavbarWrapper />
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route
            path="/tweet"
            element={
              <ProtectedRoute>
                <PostTweet />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

//  Wrapper to conditionally show Navbar
function NavbarWrapper() {
  const { activeUser } = useAuth();
  return activeUser ? <SimpleNavbar /> : null;
}
