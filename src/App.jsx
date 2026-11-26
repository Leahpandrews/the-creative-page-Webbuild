import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider } from '@/lib/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import Home from '@/pages/Home';
import About from '@/pages/About';
import WorkWithMe from '@/pages/WorkWithMe';
import Portfolio from '@/pages/Portfolio';
import Books from '@/pages/Books';
import ColorYourHappy from '@/pages/books/ColorYourHappy';
import LetsTravel from '@/pages/books/LetsTravel';
import HobbyJournal from '@/pages/books/HobbyJournal';
import Shop from '@/pages/Shop';
import ComplimentaryCollection from '@/pages/ComplimentaryCollection';
import Travel from '@/pages/Travel';
import Contact from '@/pages/Contact';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsConditions from '@/pages/TermsConditions';
import Layout from '@/components/Layout';

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/work-with-me" element={<WorkWithMe />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/books" element={<Books />} />
              <Route path="/books/color-your-happy" element={<ColorYourHappy />} />
              <Route path="/books/lets-travel" element={<LetsTravel />} />
              <Route path="/books/the-hobby-journal" element={<HobbyJournal />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/complimentary-collection" element={<ComplimentaryCollection />} />
              <Route path="/travel" element={<Travel />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-conditions" element={<TermsConditions />} />
            </Route>
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;