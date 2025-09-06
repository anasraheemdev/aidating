import React, { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import Auth from './pages/Auth';
import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Profile from './pages/Profile';
import Layout from './components/Layout';
import { Profile as ProfileType } from './types';

type AppState = 'auth' | 'onboarding' | 'app';
type AppPage = 'home' | 'messages' | 'followers' | 'likes' | 'search' | 'profile';

const App = () => {
  const [appState, setAppState] = useState<AppState>('auth');
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [selectedProfile, setSelectedProfile] = useState<ProfileType | null>(null);
  const [selectedChatId, setSelectedChatId] = useState<string | undefined>();

  const handleAuthSuccess = (isNewUser: boolean) => {
    if (isNewUser) {
      setAppState('onboarding');
    } else {
      setAppState('app');
    }
  };

  const handleOnboardingComplete = () => {
    setAppState('app');
  };

  const handleNavigation = (page: AppPage) => {
    setCurrentPage(page);
    setSelectedChatId(undefined);
  };

  const handleProfileClick = (profile: ProfileType) => {
    setSelectedProfile(profile);
  };

  const handleCloseProfile = () => {
    setSelectedProfile(null);
  };

  const handleChatBack = () => {
    setCurrentPage('messages');
    setSelectedChatId(undefined);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onProfileClick={handleProfileClick} />;
      case 'messages':
        return <Chat selectedChatId={selectedChatId} onBack={handleChatBack} />;
      case 'profile':
        return <Profile onEditProfile={() => {}} />;
      case 'followers':
        return (
          <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Followers</h2>
              <p className="text-muted-foreground">View your followers and who you're following</p>
              <p className="text-sm text-muted-foreground mt-4">Feature coming soon!</p>
            </div>
          </div>
        );
      case 'likes':
        return (
          <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Likes</h2>
              <p className="text-muted-foreground">See who liked your profile</p>
              <p className="text-sm text-muted-foreground mt-4">Feature coming soon!</p>
            </div>
          </div>
        );
      case 'search':
        return (
          <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Search</h2>
              <p className="text-muted-foreground">Find matches with advanced filters</p>
              <p className="text-sm text-muted-foreground mt-4">Feature coming soon!</p>
            </div>
          </div>
        );
      default:
        return <Home onProfileClick={handleProfileClick} />;
    }
  };

  if (appState === 'auth') {
    return (
      <TooltipProvider>
        <Toaster />
        <Auth onAuthSuccess={handleAuthSuccess} />
      </TooltipProvider>
    );
  }

  if (appState === 'onboarding') {
    return (
      <TooltipProvider>
        <Toaster />
        <Onboarding onComplete={handleOnboardingComplete} />
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider>
      <Toaster />
      <Layout
        currentPage={currentPage}
        onNavigate={handleNavigation}
        selectedProfile={selectedProfile}
        onCloseProfile={handleCloseProfile}
      >
        {renderCurrentPage()}
      </Layout>
    </TooltipProvider>
  );
};

export default App;