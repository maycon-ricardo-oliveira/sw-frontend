import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";
import { Navbar } from "./components/Navbar";
import Metrics from "./pages/Metrics";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/metrics" element={<Metrics />} />

        <Route path="/details/:type/:id" element={<Details />} />
      </Routes>
    </BrowserRouter>
  );
}
