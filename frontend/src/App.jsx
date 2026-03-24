import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import LoginPage from './components/LoginPage'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import GestionParc from './pages/GestionParc'
import Utilisateurs from './pages/Utilisateurs'
import AjouterUtilisateur from './pages/AjouterUtilisateur'
import Etablissements from './pages/Etablissements'
import Anomalies from './pages/Anomalies'
import AjouterAnomalie from './pages/AjouterAnomalie'
import ControleReception from './pages/ControleReception'
import EffectuerReleve from './pages/EffectuerReleve'
import Fournisseurs from './pages/Fournisseurs'
import Categories from './pages/Categories'
import Produits from './pages/Produits'
import Conformite from './pages/Conformite'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true'
  })

  useEffect(() => {
    localStorage.setItem('isAuthenticated', isAuthenticated)
  }, [isAuthenticated])

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginPage onLogin={() => {
                setIsAuthenticated(true)
              }} />
            )
          } 
        />
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <DashboardLayout onLogout={() => {
                setIsAuthenticated(false)
                localStorage.removeItem('isAuthenticated')
              }} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="gestion-parc" element={<GestionParc />} />
          <Route path="utilisateurs" element={<Utilisateurs />} />
          <Route path="utilisateurs/ajouter" element={<AjouterUtilisateur />} />
          <Route path="etablissements" element={<Etablissements />} />
          <Route path="anomalies" element={<Anomalies />} />
          <Route path="anomalies/ajouter" element={<AjouterAnomalie />} />
          <Route path="reception" element={<ControleReception />} />
          <Route path="reception/effectuer-releve" element={<EffectuerReleve />} />
          <Route path="reception/fournisseurs" element={<Fournisseurs />} />
          <Route path="reception/categories" element={<Categories />} />
          <Route path="reception/produits" element={<Produits />} />
          <Route path="reception/conformite" element={<Conformite />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
