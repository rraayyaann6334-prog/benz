import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { EditorialFooter } from './components/EditorialFooter';
import { EditorialHeader } from './components/EditorialHeader';
import { AmgExperiencePage } from './pages/AmgExperiencePage';
import { CollectionPage } from './pages/CollectionPage';
import { DetailsPage } from './pages/DetailsPage';
import { HeritagePage } from './pages/HeritagePage';
import { HomePage } from './pages/HomePage';
import { InteriorsPage } from './pages/InteriorsPage';
import { VehicleStudyPage } from './pages/VehicleStudyPage';

function ScrollReset() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <>
      <ScrollReset />
      {!isHome && <EditorialHeader />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/amg-experience" element={<AmgExperiencePage />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/collection/:id" element={<VehicleStudyPage />} />
        <Route path="/interiors" element={<InteriorsPage />} />
        <Route path="/details" element={<DetailsPage />} />
        <Route path="/heritage" element={<HeritagePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <EditorialFooter />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
