import { Route, Routes } from "react-router-dom";
// import of default pages
import IndexPage from "@/pages/index";
import DocsPage from "@/pages/docs";
import PricingPage from "@/pages/pricing";
import BlogPage from "@/pages/blog";
import AboutPage from "@/pages/about";
import DefaultLayout from "@/layouts/default";
//
// Import of login pages
import Login from "./components/Login/login";
import PasswordReset from "./components/Login/passwordreset";
import PasswordRecovery from "./components/Login/passwordresettoken";

function App() {
  return (
    <DefaultLayout>
    <Routes>
      <Route element={<IndexPage />} path="/" />
      <Route element={<DocsPage />} path="/docs" />
      <Route element={<PricingPage />} path="/pricing" />
      <Route element={<BlogPage />} path="/blog" />
      <Route element={<AboutPage />} path="/about" />
      <Route element={<Login />} path="/login" />
      <Route element={<PasswordReset />} path="/passwordreset" />
      <Route element={<PasswordRecovery />} path="/recovery-password/:token" />
      
    </Routes>
    </DefaultLayout>
  );
}

export default App;
