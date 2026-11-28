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
import { Profile, MatchRecord } from '@/types';
import { fetchFeed, sendSwipe, fetchMatches, resetDemo } from '@/services/api';
import { Eye, Layout, Compass, Heart, Share2, Sparkles } from 'lucide-react';

export default function App() {
  // Navigation states: 'landing' | 'register' | 'login' | 'app'
  const [currentView, setCurrentView] = useState<'landing' | 'register' | 'login' | 'app'>('app');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  
  // Account Holder Profile Details (Records card info shown across the app)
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
  const [activeTab, setActiveTab] = useState<'home' | 'discover' | 'matches' | 'chats' | 'profile'>('discover');

  // Data states
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Modals
  const [matchModalOpen, setMatchModalOpen] = useState<boolean>(false);
  const [latestMatchProfile, setLatestMatchProfile] = useState<Profile | null>(null);
  const [addCrushOpen, setAddCrushOpen] = useState<boolean>(false);
  const [extraSlotsOpen, setExtraSlotsOpen] = useState<boolean>(false);
  const [referenceDrawerOpen, setReferenceDrawerOpen] = useState<boolean>(false);

  // User's secret nominated crushes
  const [crushList, setCrushList] = useState<Array<{ name: string; contact: string; status: 'matched' | 'pending'; note?: string }>>([
    { name: 'Rhea Sharma', contact: 'rhea@stanford.edu', status: 'matched', note: 'Architecture courtyard' },
    { name: 'Ananya Iyer', contact: '+1 (555) 849-2041', status: 'pending', note: 'NYU Stern library' },
  ]);

  // Load feed and existing matches
  const loadInitialData = useCallback(async () => {
    try {
      setLoading(true);
      const [feedData, matchesData] = await Promise.all([
        fetchFeed(),
        fetchMatches(),
      ]);
      setProfiles(feedData);
      setMatches(matchesData);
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
      if (currentView !== 'app' || activeTab !== 'discover' || matchModalOpen || addCrushOpen || extraSlotsOpen) return;
      if (e.key === 'ArrowLeft') {
        handleSwipe('pass');
      } else if (e.key === 'ArrowRight') {
        handleSwipe('like');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentView, activeTab, matchModalOpen, addCrushOpen, extraSlotsOpen, profiles]);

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

  const handleAddCrush = (newCrush: { name: string; contact: string; note: string }) => {
    setCrushList((prev) => [
      ...prev,
      {
        name: newCrush.name,
        contact: newCrush.contact,
        status: 'pending',
        note: newCrush.note || 'Secret direct nomination',
      },
    ]);
  };

  const referenceScreenshots = [
    { title: '1. Landing Page (Hero & Values)', file: 'Screenshot 2026-11-28 152225.png' },
    { title: '2. Login Page (Phone Input)', file: 'Screenshot 2026-11-28 152248.png' },
    { title: '3. OTP Verification Screen', file: 'Screenshot 2026-11-28 152310.png' },
    { title: '4. Email Verification Screen', file: 'Screenshot 2026-11-28 152326.png' },
    { title: '5. Secret Slots Dashboard', file: 'Screenshot 2026-11-28 152343.png' },
    { title: '6. Add a Crush Form Flow', file: 'Screenshot 2026-11-28 152402.png' },
    { title: '7. Invite Link Share Screen', file: 'Screenshot 2026-11-28 152455.png' },
    { title: '8. Extra-Slots Upsell Screen', file: 'Screenshot 2026-11-28 152510.png' },
    { title: '9. Discovery / Matches Feed', file: 'Screenshot 2026-11-28 152530.png' },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F6F4FA]">
      {/* Top Demo Bar for Reviewers & Evaluators */}
      <div className="bg-[#15121D] text-white px-4 py-2 flex flex-wrap items-center justify-between text-xs font-bold border-b border-zinc-800 z-50">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-zinc-300">Coy Assignment Interactive Demo:</span>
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
              setActiveTab('discover');
            }}
            className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold transition-colors ${
              currentView === 'app' ? 'bg-coy-mint text-coy-ink' : 'bg-zinc-800 text-zinc-300 hover:text-white'
            }`}
          >
            In-App Demo ⚡
          </button>

          {/* Reference Screenshots Compare Drawer Toggle */}
          <button
            onClick={() => setReferenceDrawerOpen(!referenceDrawerOpen)}
            className="px-2.5 py-1 rounded-md text-[11px] font-extrabold bg-coy-lavender text-coy-ink hover:bg-white transition-colors flex items-center gap-1 ml-1"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Reference Compare</span>
          </button>
        </div>
      </div>

      {/* VIEWPORT CONTAINER */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Full Desktop Landing Page */}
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

        {/* Full Desktop / Mobile Registration Page */}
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

        {/* Full Desktop / Mobile Login Page */}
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

        {/* Mobile / Desktop App Device Frame for Authenticated User */}
        {currentView === 'app' && (
          <div className="w-full max-w-[430px] h-[92vh] sm:h-[880px] my-auto bg-[#F6F4FA] sm:rounded-[36px] sm:border-[3.5px] sm:border-[#15121D] sm:shadow-[8px_8px_0px_0px_#15121D] flex flex-col overflow-hidden relative">
            {/* Authenticated Brand Header */}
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
                  crushList={crushList}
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
                  crushCount={crushList.length}
                  onOpenExtraSlots={() => setExtraSlotsOpen(true)}
                  onLogout={() => {
                    setIsLoggedIn(false);
                    setCurrentView('landing');
                  }}
                />
              )}
            </div>

            {/* Bottom Tab Navigation Bar with all 5 sections */}
            <TabNavigation
              activeTab={activeTab}
              onTabChange={setActiveTab}
              matchCount={matches.length}
            />

            {/* Mutual Match Celebration Modal */}
            <MatchModal
              isOpen={matchModalOpen}
              onClose={() => setMatchModalOpen(false)}
              matchedProfile={latestMatchProfile}
              onGoToMatches={() => {
                setMatchModalOpen(false);
                setActiveTab('matches');
              }}
            />

            {/* Add Crush Modal (From Part A Requirements) */}
            <AddCrushModal
              isOpen={addCrushOpen}
              onClose={() => setAddCrushOpen(false)}
              onAddSuccess={handleAddCrush}
            />

            {/* Extra Slots Monetization Screen (From Part A Requirements) */}
            <ExtraSlotsModal
              isOpen={extraSlotsOpen}
              onClose={() => setExtraSlotsOpen(false)}
            />
          </div>
        )}
      </div>

      {/* REFERENCE SCREENSHOTS COMPARISON DRAWER */}
      {referenceDrawerOpen && (
        <div className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-white border-l-[3px] border-coy-ink shadow-[-10px_0px_0px_0px_#15121D] z-50 flex flex-col overflow-hidden select-none">
          <div className="p-4 border-b-2 border-coy-ink bg-[#F6F4FA] flex items-center justify-between">
            <div>
              <h3 className="font-black text-sm text-coy-ink">Reference Screenshots</h3>
              <p className="text-[10px] text-coy-muted font-bold">From your reference screenshots folder</p>
            </div>
            <button
              onClick={() => setReferenceDrawerOpen(false)}
              className="w-8 h-8 rounded-full border-2 border-coy-ink bg-white font-black text-xs"
            >
              &times;
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {referenceScreenshots.map((item, idx) => (
              <div key={idx} className="p-3 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] shadow-coy-sm">
                <p className="font-extrabold text-xs text-coy-ink mb-2">{item.title}</p>
                <div className="rounded-xl border border-coy-ink overflow-hidden bg-zinc-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/reference/${item.file}`}
                    alt={item.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
