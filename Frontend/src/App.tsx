import { Routes, Route } from "react-router"
import RootLayout  from "./layouts/RootLayout.js"
import HomePage from "./pages/HomePage.js"
import LoginPage from "./pages/LoginPage.js"
import SignupPage from "./pages/SignupPage.js"
import NotFoundPage from "./pages/NotFoundPage.js"
import ContactPage from "./pages/ContactPage.js"
import AboutPage from "./pages/AboutPage.js"

const App = () => {
  return (
    <div>
      <Routes>

        <Route element={<RootLayout/>}>
          <Route index element={<HomePage/>}/>
          <Route path="about" element={<AboutPage/>}/>
          <Route path="contact" element={<ContactPage/>}/>
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="login" element={<LoginPage/>}/>
        <Route path="signup" element={<SignupPage/>}/>
        
      </Routes>
    </div>
  )
}

export default App
