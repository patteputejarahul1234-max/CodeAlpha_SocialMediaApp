import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
function App() {
  const [page, setPage] = useState("home");
  return (
    <div>
      <Navbar setPage={setPage} />
      {page === "home" && <Home />}
      {page === "login" && <Login />}
    </div>
  );
}
export default App;