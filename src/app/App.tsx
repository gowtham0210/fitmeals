import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Plans } from "./pages/Plans";
import { Menu } from "./pages/Menu";
import { Nutrition } from "./pages/Nutrition";
import { Results } from "./pages/Results";
import { FAQ } from "./pages/FAQ";
import { Checkout } from "./pages/Checkout";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/results" element={<Results />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}