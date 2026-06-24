import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Home } from "@/pages/Home";
import { Watch } from "@/pages/Watch";

export function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watch/:videoId" element={<Watch />} />
        {/* Tanımsız rotaları ana sayfaya yönlendir */}
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
