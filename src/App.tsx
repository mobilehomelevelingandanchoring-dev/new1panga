import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ServicesIndex from "./pages/ServicesIndex";
import ServicePage from "./pages/ServicePage";
import AreasIndex from "./pages/AreasIndex";
import AreaPage from "./pages/AreaPage";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import LocationPage from "./pages/LocationPage";
import LocationsIndex from "./pages/LocationsIndex";
import ProblemPage from "./pages/ProblemPage";
import ProblemsIndex from "./pages/ProblemsIndex";
import SurfacePage from "./pages/SurfacePage";
import SurfacesIndex from "./pages/SurfacesIndex";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsConditions } from "./pages/TermsConditions";
import { GutterNewtonLeWillows } from "./pages/gutter/GutterNewtonLeWillows";
import { GutterStHelens } from "./pages/gutter/GutterStHelens";
import { GutterWarrington } from "./pages/gutter/GutterWarrington";
import { GutterWidnes } from "./pages/gutter/GutterWidnes";
import { GutterLiverpool } from "./pages/gutter/GutterLiverpool";
import { GutterManchester } from "./pages/gutter/GutterManchester";
import { GutterLymm } from "./pages/gutter/GutterLymm";
import { GutterGolborne } from "./pages/gutter/GutterGolborne";
import { GutterHuyton } from "./pages/gutter/GutterHuyton";
import { GutterWigan } from "./pages/gutter/GutterWigan";
import { GutterSkelmersdale } from "./pages/gutter/GutterSkelmersdale";
import { RoofNewtonLeWillows } from "./pages/roof/RoofNewtonLeWillows";
import { RoofStHelens } from "./pages/roof/RoofStHelens";
import { RoofWarrington } from "./pages/roof/RoofWarrington";
import { RoofWidnes } from "./pages/roof/RoofWidnes";
import { RoofLiverpool } from "./pages/roof/RoofLiverpool";
import { RoofManchester } from "./pages/roof/RoofManchester";
import { RoofLymm } from "./pages/roof/RoofLymm";
import { RoofGolborne } from "./pages/roof/RoofGolborne";
import { RoofHuyton } from "./pages/roof/RoofHuyton";
import { RoofWigan } from "./pages/roof/RoofWigan";
import { RoofSkelmersdale } from "./pages/roof/RoofSkelmersdale";
import { PressureNewtonLeWillows } from "./pages/pressure/PressureNewtonLeWillows";
import { PressureStHelens } from "./pages/pressure/PressureStHelens";
import { PressureWarrington } from "./pages/pressure/PressureWarrington";
import { PressureWidnes } from "./pages/pressure/PressureWidnes";
import { PressureLiverpool } from "./pages/pressure/PressureLiverpool";
import { PressureManchester } from "./pages/pressure/PressureManchester";
import { PressureLymm } from "./pages/pressure/PressureLymm";
import { PressureGolborne } from "./pages/pressure/PressureGolborne";
import { PressureHuyton } from "./pages/pressure/PressureHuyton";
import { PressureWigan } from "./pages/pressure/PressureWigan";
import { PressureSkelmersdale } from "./pages/pressure/PressureSkelmersdale";
import { ExteriorCleaningNewtonLeWillows } from "./pages/exterior/ExteriorCleaningNewtonLeWillows";
import { ExteriorCleaningStHelens } from "./pages/exterior/ExteriorCleaningStHelens";
import { ExteriorCleaningWarrington } from "./pages/exterior/ExteriorCleaningWarrington";
import { ExteriorCleaningWidnes } from "./pages/exterior/ExteriorCleaningWidnes";
import { ExteriorCleaningLiverpool } from "./pages/exterior/ExteriorCleaningLiverpool";
import { ExteriorCleaningManchester } from "./pages/exterior/ExteriorCleaningManchester";
import { ExteriorCleaningLymm } from "./pages/exterior/ExteriorCleaningLymm";
import { ExteriorCleaningGolborne } from "./pages/exterior/ExteriorCleaningGolborne";
import { ExteriorCleaningHuyton } from "./pages/exterior/ExteriorCleaningHuyton";
import { ExteriorCleaningWigan } from "./pages/exterior/ExteriorCleaningWigan";
import { ExteriorCleaningSkelmersdale } from "./pages/exterior/ExteriorCleaningSkelmersdale";
import { RenderCleaning } from "./pages/RenderCleaning";
import { RenderNewtonLeWillows } from "./pages/render/RenderNewtonLeWillows";
import { RenderStHelens } from "./pages/render/RenderStHelens";
import { RenderWarrington } from "./pages/render/RenderWarrington";
import { RenderWidnes } from "./pages/render/RenderWidnes";
import { RenderLiverpool } from "./pages/render/RenderLiverpool";
import { RenderManchester } from "./pages/render/RenderManchester";
import { RenderLymm } from "./pages/render/RenderLymm";
import { RenderGolborne } from "./pages/render/RenderGolborne";
import { RenderHuyton } from "./pages/render/RenderHuyton";
import { RenderWigan } from "./pages/render/RenderWigan";
import { RenderSkelmersdale } from "./pages/render/RenderSkelmersdale";
import { CladdingCleaning } from "./pages/CladdingCleaning";
import { CladdingNewtonLeWillows } from "./pages/cladding/CladdingNewtonLeWillows";
import { CladdingStHelens } from "./pages/cladding/CladdingStHelens";
import { CladdingWarrington } from "./pages/cladding/CladdingWarrington";
import { CladdingWidnes } from "./pages/cladding/CladdingWidnes";
import { CladdingLiverpool } from "./pages/cladding/CladdingLiverpool";
import { CladdingManchester } from "./pages/cladding/CladdingManchester";
import { CladdingLymm } from "./pages/cladding/CladdingLymm";
import { CladdingGolborne } from "./pages/cladding/CladdingGolborne";
import { CladdingHuyton } from "./pages/cladding/CladdingHuyton";
import { CladdingWigan } from "./pages/cladding/CladdingWigan";
import { CladdingSkelmersdale } from "./pages/cladding/CladdingSkelmersdale";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<ServicesIndex />} />
          <Route path="/services/:serviceSlug" element={<ServicePage />} />
          <Route path="/locations" element={<LocationsIndex />} />
          <Route path="/locations/:locationSlug" element={<LocationPage />} />
          <Route path="/problems" element={<ProblemsIndex />} />
          <Route path="/problems/:problemSlug" element={<ProblemPage />} />
          <Route path="/surfaces" element={<SurfacesIndex />} />
          <Route path="/surfaces/:surfaceSlug" element={<SurfacePage />} />
          <Route path="/areas" element={<AreasIndex />} />
          <Route path="/areas/:areaSlug" element={<AreaPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          {/* Gutter Cleaning Location Pages */}
          <Route path="/services/gutter-cleaning/newton-le-willows" element={<GutterNewtonLeWillows />} />
          <Route path="/services/gutter-cleaning/st-helens" element={<GutterStHelens />} />
          <Route path="/services/gutter-cleaning/warrington" element={<GutterWarrington />} />
          <Route path="/services/gutter-cleaning/widnes" element={<GutterWidnes />} />
          <Route path="/services/gutter-cleaning/liverpool" element={<GutterLiverpool />} />
          <Route path="/services/gutter-cleaning/manchester" element={<GutterManchester />} />
          <Route path="/services/gutter-cleaning/lymm" element={<GutterLymm />} />
          <Route path="/services/gutter-cleaning/golborne" element={<GutterGolborne />} />
          <Route path="/services/gutter-cleaning/huyton" element={<GutterHuyton />} />
          <Route path="/services/gutter-cleaning/wigan" element={<GutterWigan />} />
          <Route path="/services/gutter-cleaning/skelmersdale" element={<GutterSkelmersdale />} />
          {/* Roof Cleaning Location Pages */}
          <Route path="/services/roof-cleaning/newton-le-willows" element={<RoofNewtonLeWillows />} />
          <Route path="/services/roof-cleaning/st-helens" element={<RoofStHelens />} />
          <Route path="/services/roof-cleaning/warrington" element={<RoofWarrington />} />
          <Route path="/services/roof-cleaning/widnes" element={<RoofWidnes />} />
          <Route path="/services/roof-cleaning/liverpool" element={<RoofLiverpool />} />
          <Route path="/services/roof-cleaning/manchester" element={<RoofManchester />} />
          <Route path="/services/roof-cleaning/lymm" element={<RoofLymm />} />
          <Route path="/services/roof-cleaning/golborne" element={<RoofGolborne />} />
          <Route path="/services/roof-cleaning/huyton" element={<RoofHuyton />} />
          <Route path="/services/roof-cleaning/wigan" element={<RoofWigan />} />
          <Route path="/services/roof-cleaning/skelmersdale" element={<RoofSkelmersdale />} />
          {/* Pressure Washing Location Pages */}
          <Route path="/services/pressure-washing/newton-le-willows" element={<PressureNewtonLeWillows />} />
          <Route path="/services/pressure-washing/st-helens" element={<PressureStHelens />} />
          <Route path="/services/pressure-washing/warrington" element={<PressureWarrington />} />
          <Route path="/services/pressure-washing/widnes" element={<PressureWidnes />} />
          <Route path="/services/pressure-washing/liverpool" element={<PressureLiverpool />} />
          <Route path="/services/pressure-washing/manchester" element={<PressureManchester />} />
          <Route path="/services/pressure-washing/lymm" element={<PressureLymm />} />
          <Route path="/services/pressure-washing/golborne" element={<PressureGolborne />} />
          <Route path="/services/pressure-washing/huyton" element={<PressureHuyton />} />
          <Route path="/services/pressure-washing/wigan" element={<PressureWigan />} />
          <Route path="/services/pressure-washing/skelmersdale" element={<PressureSkelmersdale />} />
          {/* Exterior Cleaning Location Pages */}
          <Route path="/services/exterior-cleaning/newton-le-willows" element={<ExteriorCleaningNewtonLeWillows />} />
          <Route path="/services/exterior-cleaning/st-helens" element={<ExteriorCleaningStHelens />} />
          <Route path="/services/exterior-cleaning/warrington" element={<ExteriorCleaningWarrington />} />
          <Route path="/services/exterior-cleaning/widnes" element={<ExteriorCleaningWidnes />} />
          <Route path="/services/exterior-cleaning/liverpool" element={<ExteriorCleaningLiverpool />} />
          <Route path="/services/exterior-cleaning/manchester" element={<ExteriorCleaningManchester />} />
          <Route path="/services/exterior-cleaning/lymm" element={<ExteriorCleaningLymm />} />
          <Route path="/services/exterior-cleaning/golborne" element={<ExteriorCleaningGolborne />} />
          <Route path="/services/exterior-cleaning/huyton" element={<ExteriorCleaningHuyton />} />
          <Route path="/services/exterior-cleaning/wigan" element={<ExteriorCleaningWigan />} />
          <Route path="/services/exterior-cleaning/skelmersdale" element={<ExteriorCleaningSkelmersdale />} />
          {/* Render Cleaning Location Pages */}
          <Route path="/services/render-cleaning/newton-le-willows" element={<RenderNewtonLeWillows />} />
          <Route path="/services/render-cleaning/st-helens" element={<RenderStHelens />} />
          <Route path="/services/render-cleaning/warrington" element={<RenderWarrington />} />
          <Route path="/services/render-cleaning/widnes" element={<RenderWidnes />} />
          <Route path="/services/render-cleaning/liverpool" element={<RenderLiverpool />} />
          <Route path="/services/render-cleaning/manchester" element={<RenderManchester />} />
          <Route path="/services/render-cleaning/lymm" element={<RenderLymm />} />
          <Route path="/services/render-cleaning/golborne" element={<RenderGolborne />} />
          <Route path="/services/render-cleaning/huyton" element={<RenderHuyton />} />
          <Route path="/services/render-cleaning/wigan" element={<RenderWigan />} />
          <Route path="/services/render-cleaning/skelmersdale" element={<RenderSkelmersdale />} />
          <Route path="/services/render-cleaning" element={<RenderCleaning />} />
          {/* Cladding Cleaning Location Pages */}
          <Route path="/services/cladding-cleaning/newton-le-willows" element={<CladdingNewtonLeWillows />} />
          <Route path="/services/cladding-cleaning/st-helens" element={<CladdingStHelens />} />
          <Route path="/services/cladding-cleaning/warrington" element={<CladdingWarrington />} />
          <Route path="/services/cladding-cleaning/widnes" element={<CladdingWidnes />} />
          <Route path="/services/cladding-cleaning/liverpool" element={<CladdingLiverpool />} />
          <Route path="/services/cladding-cleaning/manchester" element={<CladdingManchester />} />
          <Route path="/services/cladding-cleaning/lymm" element={<CladdingLymm />} />
          <Route path="/services/cladding-cleaning/golborne" element={<CladdingGolborne />} />
          <Route path="/services/cladding-cleaning/huyton" element={<CladdingHuyton />} />
          <Route path="/services/cladding-cleaning/wigan" element={<CladdingWigan />} />
          <Route path="/services/cladding-cleaning/skelmersdale" element={<CladdingSkelmersdale />} />
          <Route path="/services/cladding-cleaning" element={<CladdingCleaning />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
