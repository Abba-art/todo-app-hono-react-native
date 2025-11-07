import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NotFound404 from "./pages/notFound/NotFound";
import FormSignUp from "./pages/FormSignUp";
import Todos from "./pages/Todos";
import ProtectedRoute from "./components/ProtectedRoute";
import FormSignIn from "./pages/FormSinIn";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/signup" element={<FormSignUp />} />
        <Route path="/signin" element={<FormSignIn />} />
        <Route
          path="/todos"
          element={
            <ProtectedRoute>
              <Todos />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound404 />} />
      </Routes>
    </Router>
  );
};

export default App;
