import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import AppLayout from '@/components/AppLayout';
import Home from '@/pages/Home';
import Tools from '@/pages/Tools';
import Guides from '@/pages/Guides';
import GuideDetail from '@/pages/GuideDetail';
import Recycling from '@/pages/Recycling';
import Progress from '@/pages/Progress';
import Inspiration from '@/pages/Inspiration';
import Settings from '@/pages/Settings';
import { useLectura } from '@/lib/lectura';

const AuthenticatedApp = () => {
  useLectura(); // al cambiar idioma o ajustes se vuelve a dibujar toda la app
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/herramientas" element={<Tools />} />
        <Route path="/guias" element={<Guides />} />
        <Route path="/guias/:id" element={<GuideDetail />} />
        <Route path="/reciclaje" element={<Recycling />} />
        <Route path="/progreso" element={<Progress />} />
        <Route path="/inspiracion" element={<Inspiration />} />
        <Route path="/ajustes" element={<Settings />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App