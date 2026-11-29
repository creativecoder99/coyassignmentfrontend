'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Header } from '@/components/Header';
import { TabNavigation } from '@/components/TabNavigation';
import { FullLandingPage } from '@/components/FullLandingPage';
import { FullRegisterPage } from '@/components/FullRegisterPage';
import { FullLoginPage } from '@/components/FullLoginPage';
import { HomeView } from '@/components/HomeView';
import { DiscoverView } from '@/components/DiscoverView';
import { MatchesView } from '@/components/MatchesView';
import { ChatsView } from '@/components/ChatsView';
import { ProfileView, UserAccountData } from '@/components/ProfileView';
import { MatchModal } from '@/components/MatchModal';
import { AddCrushModal } from '@/components/AddCrushModal';
import { ExtraSlotsModal } from '@/components/ExtraSlotsModal';
import { CirclesDirectoryModal } from '@/components/CirclesDirectoryModal';
import { ExpiryReminderModal } from '@/components/ExpiryReminderModal';
import { Profile, MatchRecord, Nomination } from '@/types';
import { fetchFeed, sendSwipe, fetchMatches, resetDemo, fetchNominations, createNomination } from '@/services/api';

export default function App() {
  // Navigation states: 'landing' | 'register' | 'login' | 'app'
  const [currentView, setCurrentView] = useState<'landing' | 'register' | 'login' | 'app'>('app');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  
  // Account Holder Profile Details
  const [userData, setUserData] = useState<UserAccountData>({
    name: 'Anurag Sharma',
    age: 22,
    phone: '+1 (555) 382-9014',
    email: 'anurag@stanford.edu',
    collegeOrCity: 'Stanford University',
    bio: 'CS student exploring zero-knowledge cryptography, high-contrast neo-brutalist designs, and bouldering.',
    photos: ['https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80'],
    interests: ['Cryptography', 'Design Systems', 'Bouldering', 'Pour Over Coffee'],
  });

  // Tab Routing inside logged-in app: 'home' | 'discover' | 'matches' | 'chats' | 'profile'
  const [activeTab, setActiveTab] = useState<'home' | 'discover' | 'matches' | 'chats' | 'profile'>('home');

  // Data states
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [nominations, setNominations] = useState<Nomination[]>([]);
  const [availableSlots, setAvailableSlots] = useState<number>(3);
  const [usedSlots, setUsedSlots] = useState<number>(2);
  const [loading, setLoading] = useState<boolean>(true);

  // Modals
  const [matchModalOpen, setMatchModalOpen] = useState<boolean>(false);
  const [latestMatchProfile, setLatestMatchProfile] = useState<Profile | null>(null);
  const [addCrushOpen, setAddCrushOpen] = useState<boolean>(false);
  const [extraSlotsOpen, setExtraSlotsOpen] = useState<boolean>(false);
  const [circlesOpen, setCirclesOpen] = useState<boolean>(false);
  const [selectedExpiryNom, setSelectedExpiryNom] = useState<Nomination | null>(null);

  // Load feed, matches, and nominations lifecycle
  const loadInitialData = useCallback(async () => {
    try {
      setLoading(true);
      const [feedData, matchesData, nomData] = await Promise.all([
        fetchFeed(),
        fetchMatches(),
        fetchNominations(),
      ]);
      setProfiles(feedData);
      setMatches(matchesData);
      setNominations(nomData.nominations);
      setAvailableSlots(nomData.availableSlots);
      setUsedSlots(nomData.usedSlots);
    } catch (err) {
      console.error('Data load error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  // Handle Swipe
  const handleSwipe = async (direction: 'like' | 'pass') => {
    if (profiles.length === 0) return;

    const currentProfile = profiles[0];
    setProfiles((prev) => prev.slice(1));

    try {
      const response = await sendSwipe(currentProfile.id, direction);

      if (response.match && response.matchedProfile) {
        setLatestMatchProfile(response.matchedProfile);
        setMatchModalOpen(true);
        const updatedMatches = await fetchMatches();
        setMatches(updatedMatches);
      }
    } catch (err) {
      console.error('Swipe error:', err);
    }
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentView !== 'app' || activeTab !== 'discover' || matchModalOpen || addCrushOpen || extraSlotsOpen || circlesOpen || selectedExpiryNom) return;
      if (e.key === 'ArrowLeft') {
        handleSwipe('pass');
      } else if (e.key === 'ArrowRight') {
        handleSwipe('like');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentView, activeTab, matchModalOpen, addCrushOpen, extraSlotsOpen, circlesOpen, selectedExpiryNom, profiles]);

  // Handle Demo Reset
  const handleReset = async () => {
    try {
      setLoading(true);
      await resetDemo();
      await loadInitialData();
    } catch (err) {
      console.error('Reset error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCrush = async (newCrush: { name: string; contact: string; note: string }) => {
    try {
      await createNomination({
        name: newCrush.name,
        contact: newCrush.contact,
        note: newCrush.note,
      });
      await loadInitialData();
    } catch (e: any) {
      alert(e.message || 'Failed to nominate crush');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F6F4FA]">
      {/* Top Demo Bar for Reviewers & Evaluators */}
      <div className="bg-[#15121D] text-white px-4 py-2 flex flex-wrap items-center justify-between text-xs font-bold border-b border-zinc-800 z-50">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-zinc-300">Coy Platform Demo:</span>
          <span className="text-coy-pink">
            {currentView === 'landing' && 'Landing Page View'}
            {currentView === 'register' && 'Full Registration Page (3 Steps)'}
            {currentView === 'login' && 'Phone OTP Login Page'}
            {currentView === 'app' && `Authenticated App (${activeTab.toUpperCase()} Tab)`}
          </span>
        </div>

        <div className="flex items-center gap-2 mt-1 sm:mt-0">
          <button
            onClick={() => setCurrentView('landing')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold transition-colors ${
              currentView === 'landing' ? 'bg-coy-pink text-white' : 'bg-zinc-800 text-zinc-300 hover:text-white'
            }`}
          >
            Landing
          </button>
          <button
            onClick={() => setCurrentView('register')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold transition-colors ${
              currentView === 'register' ? 'bg-coy-pink text-white' : 'bg-zinc-800 text-zinc-300 hover:text-white'
            }`}
          >
            Register
          </button>
          <button
            onClick={() => setCurrentView('login')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold transition-colors ${
              currentView === 'login' ? 'bg-coy-pink text-white' : 'bg-zinc-800 text-zinc-300 hover:text-white'
            }`}
          >
            OTP Login
          </button>
          <button
            onClick={() => {
              setIsLoggedIn(true);
              setCurrentView('app');
              setActiveTab('home');
            }}
            className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold transition-colors ${
              currentView === 'app' ? 'bg-coy-mint text-coy-ink' : 'bg-zinc-800 text-zinc-300 hover:text-white'
            }`}
          >
            In-App Demo ⚡
          </button>
        </div>
      </div>

      {/* VIEWPORT CONTAINER */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {currentView === 'landing' && (
          <FullLandingPage
            onGoToRegister={() => setCurrentView('register')}
            onGoToLogin={() => setCurrentView('login')}
            onGoToApp={() => {
              setIsLoggedIn(true);
              setCurrentView('app');
              setActiveTab('discover');
            }}
          />
        )}

        {currentView === 'register' && (
          <FullRegisterPage
            onRegisterSuccess={(user) => {
              setUserData((prev) => ({
                ...prev,
                name: user.name,
                phone: user.phone,
                email: user.email,
              }));
              setIsLoggedIn(true);
              setCurrentView('app');
              setActiveTab('home');
            }}
            onGoToLogin={() => setCurrentView('login')}
            onBackToLanding={() => setCurrentView('landing')}
          />
        )}

        {currentView === 'login' && (
          <FullLoginPage
            onLoginSuccess={(phone) => {
              setUserData((prev) => ({ ...prev, phone }));
              setIsLoggedIn(true);
              setCurrentView('app');
              setActiveTab('home');
            }}
            onGoToRegister={() => setCurrentView('register')}
            onBackToLanding={() => setCurrentView('landing')}
          />
        )}

        {currentView === 'app' && (
          <div className="w-full max-w-[430px] h-[92vh] sm:h-[880px] my-auto bg-[#F6F4FA] sm:rounded-[36px] sm:border-[3.5px] sm:border-[#15121D] sm:shadow-[8px_8px_0px_0px_#15121D] flex flex-col overflow-hidden relative">
            <Header
              matchCount={matches.length}
              onOpenMatches={() => setActiveTab('matches')}
              activeTab={activeTab}
              isLoggedIn={true}
              userPhone={userData.phone}
              onLogout={() => {
                setIsLoggedIn(false);
                setCurrentView('landing');
              }}
            />

            {/* In-App Tab Switcher */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
              {activeTab === 'home' && (
                <HomeView
                  onGoToDiscover={() => setActiveTab('discover')}
                  onOpenAddCrush={() => setAddCrushOpen(true)}
                  onOpenExtraSlots={() => setExtraSlotsOpen(true)}
                  onOpenCircles={() => setCirclesOpen(true)}
                  onOpenExpiryReminder={(nom) => setSelectedExpiryNom(nom)}
                  nominations={nominations}
                  availableSlots={availableSlots}
                  usedSlots={usedSlots}
                />
              )}

              {activeTab === 'discover' && (
                <DiscoverView
                  profiles={profiles}
                  onSwipe={handleSwipe}
                  onReset={handleReset}
                  isLoading={loading}
                />
              )}

              {activeTab === 'matches' && (
                <MatchesView
                  matches={matches}
                  onBackToDiscover={() => setActiveTab('discover')}
                />
              )}

              {activeTab === 'chats' && (
                <ChatsView
                  matches={matches}
                  onOpenDiscover={() => setActiveTab('discover')}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileView
                  user={userData}
                  onUpdateUser={(updated) => setUserData(updated)}
                  matchCount={matches.length}
                  crushCount={usedSlots}
                  onOpenExtraSlots={() => setExtraSlotsOpen(true)}
                  onLogout={() => {
                    setIsLoggedIn(false);
                    setCurrentView('landing');
                  }}
                />
              )}
            </div>

            <TabNavigation
              activeTab={activeTab}
              onTabChange={setActiveTab}
              matchCount={matches.length}
            />

            <MatchModal
              isOpen={matchModalOpen}
              onClose={() => setMatchModalOpen(false)}
              matchedProfile={latestMatchProfile}
              onGoToMatches={() => {
                setMatchModalOpen(false);
                setActiveTab('matches');
              }}
            />

            <AddCrushModal
              isOpen={addCrushOpen}
              onClose={() => setAddCrushOpen(false)}
              onAddSuccess={handleAddCrush}
              onOpenCircles={() => setCirclesOpen(true)}
            />

            <ExtraSlotsModal
              isOpen={extraSlotsOpen}
              onClose={() => setExtraSlotsOpen(false)}
            />

            {/* Feature 1: Verified Campus & Workplace Circles Modal */}
            <CirclesDirectoryModal
              isOpen={circlesOpen}
              onClose={() => setCirclesOpen(false)}
              onNominated={loadInitialData}
              availableSlots={availableSlots}
            />

            {/* Feature 2: Private Expiry Reminder Modal */}
            <ExpiryReminderModal
              nomination={selectedExpiryNom}
              isOpen={!!selectedExpiryNom}
              onClose={() => setSelectedExpiryNom(null)}
              onActionComplete={loadInitialData}
            />
          </div>
        )}
      </div>
    </div>
  );
}
