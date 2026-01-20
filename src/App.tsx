import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";
import { Navbar } from "./components/Navbar";
import Metrics from "./pages/Metrics";
import { MemoryRouter } from "react-router-dom";


export default function App() {
  return (
    <MemoryRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/metrics" element={<Metrics />} />

        <Route path="/details/:type/:id" element={<Details />} />
      </Routes>
    </MemoryRouter>
  );
}
