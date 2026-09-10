import { lazy, Suspense } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// Navbar, Footer and Loader are part of every page, so they stay in the entry
// chunk. They are imported directly rather than through ./components so the
// barrel does not pull the rest of the components into it.
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Loader from "./components/Loader/Loader";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import BackToTop from "./components/BackToTop/BackToTop";
import ScrollToTop from "./components/Scrolltotop";

// Routes are code split so a visitor only downloads the page they asked for.
const Home = lazy(() => import("./pages/Home/Home"));
const Team = lazy(() => import("./pages/Team/Team"));
const Events = lazy(() => import("./pages/Events/Events"));
const Youth = lazy(() => import("./pages/Youth/Youth"));
const Mockmun = lazy(() => import("./pages/Mockmun/Mockmun"));
const Annual = lazy(() => import("./pages/Annual/First"));
const Contact = lazy(() => import("./pages/Contact/Contact"));
const Faqs = lazy(() => import("./components/Faqs/FaqSection"));
const About = lazy(() => import("./pages/About/About"));
const Error = lazy(() => import("./pages/Error/Error"));
const Achievement = lazy(() => import("./pages/Achievement/Achievement"));
const Register = lazy(() => import("./pages/Register/Register"));
const Gallery = lazy(() => import("./pages/Gallery/Gallery"));
const Blog = lazy(() => import("./pages/Blog/Blog"));
const ApplicationSuccessfull = lazy(
  () => import("./pages/Register/ApplicationSuccessfull"),
);
const AdminPanel = lazy(() => import("./pages/Admin/Admin"));
const Login = lazy(() => import("./pages/Auth/Login"));
const Signup = lazy(() => import("./pages/Auth/Signup"));

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <ScrollProgress />
        <main className="pageShell">
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/team" element={<Team />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/youth" element={<Youth />} />
              <Route path="/events/mockmun" element={<Mockmun />} />
              <Route path="/events/annual" element={<Annual />} />
              <Route path="/contact" element={<Contact />} />
              <Route
                path="/faqs"
                element={
                  <div className="pageBg">
                    <Faqs />
                  </div>
                }
              />
              <Route path="/about" element={<About />} />
              <Route path="/error" element={<Error />} />
              <Route path="/achievement" element={<Achievement />} />
              <Route path="/register" element={<Register />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/successfull" element={<ApplicationSuccessfull />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <BackToTop />
      </BrowserRouter>
    </>
  );
}

export default App;
