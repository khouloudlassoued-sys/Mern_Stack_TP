import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      {/* Route parente : tout ce qui est dedans utilise RootLayout */}
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Accueil />} />                          {/* URL : / */}
        <Route path="articles" element={<ArticleList />} />            {/* URL : /articles */}
        <Route path="articles/:id" element={<ArticleDetail />} />      {/* :id = paramètre dynamique */}
        
        {/* Route protégée */}
        <Route path="nouveau" element={
          <ProtectedRoute>
            <ArticleCreate />
          </ProtectedRoute>
        } />           

        <Route path="login" element={<Login />} />              {/* toute autre URL : 404 */}

        <Route path="register" element={<Register />} />

        {/* Page introuvable */}
        <Route path="*" element={<NotFound />} />     
        
      </Route>
    </Routes>
  );
}