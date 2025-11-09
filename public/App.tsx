import React, { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import TeacherOnboarding from './components/TeacherOnboarding';
import LandingPage from './components/LandingPage';
import ScheduleView from './components/ScheduleView';
import StudentListView from './components/StudentListView';
import TeacherListView from './components/TeacherListView';
import AdminCalendarView from './components/AdminCalendarView';

type ViewType = 'landing' | 'schedule' | 'students' | 'teachers' | 'admin-calendar';

// Get initial view from URL
const getInitialView = (): ViewType => {
  const path = window.location.pathname.substring(1) || 'landing';
  const validViews: ViewType[] = ['landing', 'schedule', 'students', 'teachers', 'admin-calendar'];
  return validViews.includes(path as ViewType) ? (path as ViewType) : 'landing';
};

const App: React.FC = () => {
  const { currentUser, needsOnboarding, completeOnboarding, loading } = useAuth();
  const [currentView, setCurrentView] = useState<ViewType>(getInitialView());

  // Update URL and state
  const navigateTo = (view: ViewType) => {
    setCurrentView(view);
    window.history.pushState({ view }, '', `/${view === 'landing' ? '' : view}`);
  };

  const navigateToSchedule = () => {
    navigateTo('schedule');
  };

  const navigateToLanding = () => {
    navigateTo('landing');
  };

  const navigateToStudents = () => {
    navigateTo('students');
  };

  const navigateToTeachers = () => {
    navigateTo('teachers');
  };

  const navigateToAdminCalendar = () => {
    navigateTo('admin-calendar');
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state?.view) {
        setCurrentView(event.state.view);
      } else {
        setCurrentView(getInitialView());
      }
    };

    window.addEventListener('popstate', handlePopState);
    
    // Set initial state
    window.history.replaceState({ view: currentView }, '', `/${currentView === 'landing' ? '' : currentView}`);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Show loading screen while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-red-100">
        <div className="text-center">
          <img 
            src="https://www.appsheet.com/template/gettablefileurl?appName=Upcode-325045268&tableName=D%E1%BB%B1%20%C3%A1n&fileName=D%E1%BB%B1%20%C3%A1n_Images%2F305fbfb4.%E1%BA%A2nh%20Logo.025506.png" 
            alt="Logo" 
            className="h-32 w-auto mx-auto mb-6 animate-pulse"
          />
          <h2 className="text-2xl font-bold text-[#6D171B]">Loading...</h2>
        </div>
      </div>
    );
  }

  // Show login if not authenticated
  if (!currentUser) {
    return <Login />;
  }

  // Show onboarding for new teachers
  if (needsOnboarding) {
    return <TeacherOnboarding onSubmit={completeOnboarding} userEmail={currentUser.email || ''} />;
  }

  // Show app content for authenticated users
  if (currentView === 'schedule') {
    return <ScheduleView 
      onNavigateToLanding={navigateToLanding}
      onNavigateToStudents={navigateToStudents}
      onNavigateToTeachers={navigateToTeachers}
    />;
  } else if (currentView === 'students') {
    return <StudentListView 
      onNavigateToLanding={navigateToLanding} 
      onNavigateToSchedule={navigateToSchedule}
      onNavigateToTeachers={navigateToTeachers}
    />;
  } else if (currentView === 'teachers') {
    return <TeacherListView 
      onNavigateToLanding={navigateToLanding}
      onNavigateToSchedule={navigateToSchedule}
      onNavigateToStudents={navigateToStudents}
    />;
  } else if (currentView === 'admin-calendar') {
    return <AdminCalendarView 
      onNavigateToLanding={navigateToLanding}
      onNavigateToSchedule={navigateToSchedule}
      onNavigateToStudents={navigateToStudents}
      onNavigateToTeachers={navigateToTeachers}
    />;
  } else {
    return <LandingPage onNavigate={navigateToSchedule} onNavigateToStudents={navigateToStudents} onNavigateToTeachers={navigateToTeachers} />;
  }
};

export default App;
