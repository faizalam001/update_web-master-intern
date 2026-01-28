import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from './shared/Navigation';
import { Footer } from './shared/Footer';
import { ScrollToTop } from './shared/ScrollToTop';
import IndustryInternship from './pages/Solutions/IndustryInternship.jsx';
import CoHostedPrograms from './pages/Solutions/CoHostedPrograms.jsx';
import CustomTrainingPrograms from './pages/Solutions/CustomTrainingPrograms.jsx';
import IndustrialCourses from './pages/Solutions/IndustrialCourses.jsx';
import WorkShops from './pages/Solutions/WorkShops.jsx';
import BootChamps from './pages/Solutions/BootChamps.jsx';
import CareerMentorship from './pages/Solutions/CareerMentorship.jsx';
import HomePage from './pages/HomePage';
import CompaniesPage from './pages/CompaniesPage';
import EducatorsPage from './pages/EducatorsPage';
import UniversitiesPage from './pages/UniversitiesPage';
import BootcampsPage from './pages/Solutions/BootcampsPage.jsx';
import GovernmentsPage from './pages/GovernmentsPage';
import AffiliatesPage from './pages/AffiliatesPage';
import InternsPage from './pages/InternsPage';
import OurMissionPage from './pages/OurMissionPage';
import OurTeamPage from './pages/OurTeamPage';
import JoinUsPage from './pages/JoinUsPage';
import ContactPage from './pages/ContactPage';
import ResourcesPage from './pages/ResourcesPage';
import SuccessStoriesPage from './pages/SuccessStoriesPage';
import EventsPage from './pages/EventsPage';
import BlogPage from './pages/BlogPage';
import FAQPage from './pages/FAQPage';
import PricingPage from './pages/PricingPage';

// Page transition animation variants
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98
  },
  in: {
    opacity: 1,
    y: 0,
    scale: 1
  },
  out: {
    opacity: 0,
    y: -20,
    scale: 1.02
  }
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.6
};

// Animated page wrapper component
const AnimatedPage = ({ children }) => (
  <motion.div
    initial="initial"
    animate="in"
    exit="out"
    variants={pageVariants}
    transition={pageTransition}
    className="min-h-screen"
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <Router>
      <Navigation />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={
            <AnimatedPage>
              <HomePage />
            </AnimatedPage>
          } />
          <Route path="/industry-internships" element={
            <AnimatedPage>
              <IndustryInternship />
            </AnimatedPage>
          } />
          <Route path="/co-hosted-programs" element={
            <AnimatedPage>
              <CoHostedPrograms />
            </AnimatedPage>
          } />
          <Route path="/custom-training" element={
            <AnimatedPage>
              <CustomTrainingPrograms />
            </AnimatedPage>
          } />
          <Route path="/industrial-courses" element={
            <AnimatedPage>
              <IndustrialCourses />
            </AnimatedPage>
          } />
          <Route path="/workshops-masterclasses" element={
            <AnimatedPage>
              <WorkShops />
            </AnimatedPage>
          } />
          <Route path="/bootcamps" element={
            <AnimatedPage>
              <BootChamps />
            </AnimatedPage>
          } />
          <Route path="/career-mentorship" element={
            <AnimatedPage>
              <CareerMentorship />
            </AnimatedPage>
          } />
          <Route path="/companies" element={
            <AnimatedPage>
              <CompaniesPage />
            </AnimatedPage>
          } />
          <Route path="/educators" element={
            <AnimatedPage>
              <EducatorsPage />
            </AnimatedPage>
          } />
          <Route path="/universities" element={
            <AnimatedPage>
              <UniversitiesPage />
            </AnimatedPage>
          } />
          <Route path="/governments" element={
            <AnimatedPage>
              <GovernmentsPage />
            </AnimatedPage>
          } />
          <Route path="/affiliates" element={
            <AnimatedPage>
              <AffiliatesPage />
            </AnimatedPage>
          } />
          <Route path="/interns" element={
            <AnimatedPage>
              <InternsPage />
            </AnimatedPage>
          } />
          <Route path="/our-mission" element={
            <AnimatedPage>
              <OurMissionPage />
            </AnimatedPage>
          } />
          <Route path="/our-team" element={
            <AnimatedPage>
              <OurTeamPage />
            </AnimatedPage>
          } />
          <Route path="/join-us" element={
            <AnimatedPage>
              <JoinUsPage />
            </AnimatedPage>
          } />
          <Route path="/contact" element={
            <AnimatedPage>
              <ContactPage />
            </AnimatedPage>
          } />
          <Route path="/resources" element={
            <AnimatedPage>
              <ResourcesPage />
            </AnimatedPage>
          } />
          <Route path="/success-stories" element={
            <AnimatedPage>
              <SuccessStoriesPage />
            </AnimatedPage>
          } />
          <Route path="/events" element={
            <AnimatedPage>
              <EventsPage />
            </AnimatedPage>
          } />
          <Route path="/blog" element={
            <AnimatedPage>
              <BlogPage />
            </AnimatedPage>
          } />
          <Route path="/faq" element={
            <AnimatedPage>
              <FAQPage />
            </AnimatedPage>
          } />
          <Route path="/pricing" element={
            <AnimatedPage>
              <PricingPage />
            </AnimatedPage>
          } />
          <Route path="/educators/contact" element={
            <AnimatedPage>
              <ContactPage />
            </AnimatedPage>
          } />
          <Route path="/universities/contact" element={
            <AnimatedPage>
              <ContactPage />
            </AnimatedPage>
          } />
        </Routes>
      </AnimatePresence>
      <ScrollToTop />
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1A4D4D',
            color: '#FFFFFF',
            border: '1px solid #00B8A9',
            borderRadius: '12px',
            fontSize: '14px',
            padding: '12px 16px'
          },
          success: {
            iconTheme: {
              primary: '#00B8A9',
              secondary: '#FFFFFF'
            }
          },
          error: {
            iconTheme: {
              primary: '#FF8C42',
              secondary: '#FFFFFF'
            }
          }
        }}
      />
    </Router>
  );
}
