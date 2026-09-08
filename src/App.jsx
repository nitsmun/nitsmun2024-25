import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import * as pages from "./pages/index";
import { Navbar, Footer, Faqs } from "./components";
import ScrollToTop from "./components/Scrolltotop";

// import { createBrowserRouter } from 'react-router-dom';

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <main className="pageShell">
          <Routes>
            <Route path="/" element={<pages.Home />} />
            <Route path="/team" element={<pages.Team />} />
            <Route path="/events" element={<pages.Events />} />
            <Route path="/events/youth" element={<pages.Youth />} />
            <Route path="/events/mockmun" element={<pages.Mockmun />} />
            <Route path="/events/annual" element={<pages.Annual />} />
            <Route path="/contact" element={<pages.Contact />} />
            <Route path="/faqs" element={<Faqs />} />
            <Route path="/about" element={<pages.About />} />
            <Route path="/error" element={<pages.Error />} />
            <Route path="/achievement" element={<pages.Achievement />} />
            <Route path="/register" element={<pages.Register />} />
            <Route path="/gallery" element={<pages.Gallery />} />
            <Route path="/blog" element={<pages.Blog />} />
            <Route
              path="/successfull"
              element={<pages.ApplicationSuccessfull />}
            />
            <Route path="/admin" element={<pages.AdminPanel />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
