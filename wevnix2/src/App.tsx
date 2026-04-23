import { AppProvider, useApp } from './context';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import Home from './pages/Home';
import Services from './pages/Services';
import Solutions from './pages/Solutions';
import Projects from './pages/Projects';
import Pricing from './pages/Pricing';
import FAQPage from './pages/FAQ';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

function Router() {
  const { route } = useApp();
  const r = route.split('?')[0];

  let Page = Home;
  if (r === '/services') Page = Services;
  else if (r === '/solutions') Page = Solutions;
  else if (r === '/projects') Page = Projects;
  else if (r === '/pricing') Page = Pricing;
  else if (r === '/faq') Page = FAQPage;
  else if (r === '/contact') Page = Contact;
  else if (r === '/admin') Page = Admin;

  const isAdmin = r === '/admin';

  return (
    <div className="min-h-screen flex flex-col">
      {!isAdmin && <Navbar />}
      {isAdmin && <Navbar />}
      <main className={`flex-1 ${isAdmin ? '' : ''}`}>
        <Page />
      </main>
      {!isAdmin && <Footer />}
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
