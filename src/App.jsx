import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "./pages/home";
import Cidade from "./pages/cidade";
import Sobre from "./pages/sobre";
import NavBar from "./components/navbar";

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cidade/:nome" element={<Cidade />} />
          <Route path="/sobre" element={<Sobre />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
