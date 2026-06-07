// ============================================================
//  App.tsx – główny komponent + routing
// ============================================================

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/global.css';

import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import TasksPage from './pages/TasksPage';
import CreateTaskPage from './pages/CreateTaskPage';
import EditTaskPage from './pages/EditTaskPage';
import NotFoundPage from './pages/NotFoundPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="app-layout">
        {/* Sidebar */}
        <Sidebar />

        {/* Prawa strona */}
        <div className="main-content">
          <Topbar />

          <Routes>
            <Route path="/"                    element={<TasksPage />} />
            <Route path="/tasks/new"           element={<CreateTaskPage />} />
            <Route path="/tasks/:id/edit"      element={<EditTaskPage />} />
            <Route path="*"                    element={<NotFoundPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
