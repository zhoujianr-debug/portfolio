import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/contexts/AppContext";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import ProjectList from "@/pages/Project";
import ProjectDetail from "@/pages/Project/Detail";
import Research from "@/pages/Project/Research";
import Prototype from "@/pages/Project/Prototype";
import Data from "@/pages/Project/Data";
import Review from "@/pages/Project/Review";
import Competitive from "@/pages/Competitive";
import CompetitiveDetail from "@/pages/Competitive/Detail";
import Thoughts from "@/pages/Thoughts";
import ThoughtDetail from "@/pages/Thoughts/Detail";
import Admin from "@/pages/Admin";

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route
            path="/*"
            element={
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/project" element={<ProjectList />} />
                  <Route path="/project/:projectId" element={<ProjectDetail />} />
                  <Route path="/project/:projectId/research" element={<Research />} />
                  <Route path="/project/:projectId/prototype" element={<Prototype />} />
                  <Route path="/project/:projectId/data" element={<Data />} />
                  <Route path="/project/:projectId/review" element={<Review />} />
                  <Route path="/competitive" element={<Competitive />} />
                  <Route path="/competitive/:id" element={<CompetitiveDetail />} />
                  <Route path="/thoughts" element={<Thoughts />} />
                  <Route path="/thoughts/:id" element={<ThoughtDetail />} />
                </Routes>
              </Layout>
            }
          />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}
