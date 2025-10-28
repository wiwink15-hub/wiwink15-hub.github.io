import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CategoryPage from "./pages/CategoryPage";
import ArticlePage from "./pages/ArticlePage";
import SearchPage from "./pages/SearchPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import RedaksiPage from "./pages/RedaksiPage";
import PedomanPage from "./pages/PedomanPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/berita" element={<CategoryPage />} />
          <Route path="/science" element={<CategoryPage />} />
          <Route path="/gaya-hidup" element={<CategoryPage />} />
          <Route path="/hiburan" element={<CategoryPage />} />
          <Route path="/olahraga" element={<CategoryPage />} />
          <Route path="/ekonomi" element={<CategoryPage />} />
          <Route path="/otomotif" element={<CategoryPage />} />
          <Route path="/bale-warga" element={<CategoryPage />} />
          <Route path="/cek-fakta" element={<CategoryPage />} />
          <Route path="/artikel/:id" element={<ArticlePage />} />
          <Route path="/pencarian" element={<SearchPage />} />
          <Route path="/tentang" element={<AboutPage />} />
          <Route path="/kontak" element={<ContactPage />} />
          <Route path="/redaksi" element={<RedaksiPage />} />
          <Route path="/pedoman" element={<PedomanPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
