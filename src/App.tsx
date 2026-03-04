import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import CaptionGenerator from "./pages/CaptionGenerator";
import PosterGenerator from "./pages/PosterGenerator";
import PriceCalculator from "./pages/PriceCalculator";
import CustomerReply from "./pages/CustomerReply";
import LearningCenter from "./pages/LearningCenter";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="captions" element={<CaptionGenerator />} />
          <Route path="posters" element={<PosterGenerator />} />
          <Route path="pricing" element={<PriceCalculator />} />
          <Route path="replies" element={<CustomerReply />} />
          <Route path="learn" element={<LearningCenter />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
