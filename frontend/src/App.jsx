import { Routes, Route, Navigate } from 'react-router-dom';
import { Login } from "./pages/Login.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";
import { PublicRoute } from "./components/PublicRoute.jsx";


export const App = () => {
  return (
    <div>
       <Routes>
          <Route element={<PublicRoute/>}>
        <Route path="/login" element={<Login/>}/>
      </Route>

      <Route element={<ProtectedRoute/>}>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace/>}/>
       </Routes>
    </div>
  )
}