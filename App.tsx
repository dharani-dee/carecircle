import { useState } from 'react';
import AuthScreen from './components/AuthScreen';
import Layout from './components/Layout';
import { AppProvider, useApp } from './context/AppContext';
import HomePage from './pages/HomePage';
import PatientPage from './pages/PatientPage';
import AddPatientPage from './pages/AddPatientPage';
import FamilyPage from './pages/FamilyPage';
import ReportsPage from './pages/ReportsPage';
import AppointmentsPage from './pages/AppointmentsPage';
import MedicinesPage from './pages/MedicinesPage';
import MessagesPage from './pages/MessagesPage';
import TimelinePage from './pages/TimelinePage';
import NotificationsPage from './pages/NotificationsPage';
import ProfilePage from './pages/ProfilePage';
import SosPage from './pages/SosPage';
import type { NavId } from './navIds';

function Shell() {
  const [signedIn, setSignedIn] = useState(false);
  const [page, setPage] = useState<NavId>('home');
  const { sosTriggered, resetSos } = useApp();

  const navigate = (id: string) => {
    if (sosTriggered) resetSos();
    setPage(id as NavId);
  };

  if (!signedIn) return <AuthScreen onEnter={() => setSignedIn(true)} />;

  const render = () => {
    switch (page) {
      case 'home': return <HomePage onNavigate={navigate} />;
      case 'patient': return <PatientPage onAddPatient={() => setPage('patient-add')} />;
      case 'patient-add': return <AddPatientPage onDone={() => setPage('patient')} onBack={() => setPage('patient')} />;
      case 'family': return <FamilyPage />;
      case 'reports': return <ReportsPage />;
      case 'appointments': return <AppointmentsPage />;
      case 'medicines': return <MedicinesPage />;
      case 'messages': return <MessagesPage />;
      case 'timeline': return <TimelinePage />;
      case 'notifications': return <NotificationsPage onNavigate={navigate} />;
      case 'profile': return <ProfilePage onLogout={() => setSignedIn(false)} onSos={() => setPage('sos')} />;
      case 'sos': return <SosPage />;
      default: return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <Layout active={page} onNavigate={navigate} onSos={() => setPage('sos')} onLogout={() => setSignedIn(false)}>
      {render()}
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
