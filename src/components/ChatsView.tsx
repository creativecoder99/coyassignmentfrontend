'use client';

import React, { useState } from 'react';
import { 
  Send, 
  ArrowLeft, 
  Sparkles, 
  Lock, 
  CheckCheck, 
  Smile, 
  Heart,
  MessageCircle,
  MoreVertical,
  ShieldCheck
} from 'lucide-react';
import { MatchRecord } from '../types';

interface ChatsViewProps {
  matches: MatchRecord[];
  onOpenDiscover: () => void;
}

interface Message {
  id: string;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
}

export const ChatsView: React.FC<ChatsViewProps> = ({ matches, onOpenDiscover }) => {
  const [selectedMatch, setSelectedMatch] = useState<MatchRecord | null>(matches[0] || null);
  const [messagesByMatch, setMessagesByMatch] = useState<{ [matchId: string]: Message[] }>({
    // Initial prefilled conversation with Rhea
    match_rhea: [
      { id: '1', sender: 'them', text: 'Hey Anurag! We matched on Coy 🎉 I had you in my secret circle for weeks!', timestamp: '2:14 PM' },
      { id: '2', sender: 'me', text: 'No way Rhea!! I literally thought you only saw me as a friend from the architecture library 😂', timestamp: '2:15 PM' },
      { id: '3', sender: 'them', text: 'Haha never! Want to grab a pour-over coffee this Thursday afternoon?', timestamp: '2:16 PM' },
    ],
  });
  const [inputText, setInputText] = useState('');

  const activeMessages = selectedMatch 
    ? messagesByMatch[selectedMatch.id] || [
        { id: 'init', sender: 'them', text: `Hey Anurag! It's so cool that we both liked each other on Coy! 😊`, timestamp: 'Just now' }
      ]
    : [];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedMatch) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'me',
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessagesByMatch((prev) => ({
      ...prev,
      [selectedMatch.id]: [...(prev[selectedMatch.id] || []), newMessage],
    }));

    setInputText('');

    // Simulated friendly instant reply
    setTimeout(() => {
      const replies = [
        "Aww that's so sweet! Let's do it! ✨",
        "Haha totally agree! Can't believe Coy actually worked for us!",
        "Love that! What time are you free?",
      ];
      const replyMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'them',
        text: replies[Math.floor(Math.random() * replies.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessagesByMatch((prev) => ({
        ...prev,
        [selectedMatch.id]: [...(prev[selectedMatch.id] || []), replyMsg],
      }));
    }, 1200);
  };

  // If viewing a specific chat thread
  if (selectedMatch) {
    return (
      <div className="flex-1 flex flex-col bg-white overflow-hidden select-none">
        {/* Chat Header */}
        <div className="px-4 py-3 border-b-2 border-coy-ink bg-[#F6F4FA] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedMatch(null)}
              className="w-8 h-8 rounded-full border-2 border-coy-ink bg-white flex items-center justify-center text-coy-ink btn-coy"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="relative">
              <div className="w-10 h-10 rounded-full border-2 border-coy-ink overflow-hidden bg-coy-peach">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedMatch.matchedProfile.photos[0]}
                  alt={selectedMatch.matchedProfile.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
            </div>

            <div>
              <h3 className="font-black text-sm text-coy-ink flex items-center gap-1.5 leading-tight">
                {selectedMatch.matchedProfile.name}
                <span className="text-[9px] bg-coy-pink text-white px-1.5 py-0.2 rounded font-extrabold uppercase">
                  Mutual
                </span>
              </h3>
              <p className="text-[10px] text-coy-muted font-medium truncate max-w-[160px]">
                {selectedMatch.matchedProfile.collegeOrCity}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="px-2 py-1 rounded-full bg-white border border-coy-ink/30 text-[10px] font-bold text-coy-ink flex items-center gap-1">
              <Lock className="w-2.5 h-2.5 text-coy-pink" />
              <span>E2EE</span>
            </div>
          </div>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F6F4FA]/40">
          {/* Mutual Match Banner inside chat */}
          <div className="p-3 rounded-2xl bg-coy-lavender/60 border border-coy-ink/20 text-center my-2">
            <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-coy-ink mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-coy-pink" />
              Mutual Connection Established
            </div>
            <p className="text-[10px] text-coy-muted font-medium">
              You both swiped right in secret. Only the two of you can see this conversation.
            </p>
          </div>

          {activeMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-xs font-semibold leading-relaxed shadow-coy-sm ${
                  msg.sender === 'me'
                    ? 'bg-coy-pink text-white rounded-br-sm border-2 border-coy-ink'
                    : 'bg-white text-coy-ink rounded-bl-sm border-2 border-coy-ink'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[9px] text-coy-muted font-bold mt-1 px-1 flex items-center gap-0.5">
                {msg.timestamp}
                {msg.sender === 'me' && <CheckCheck className="w-3 h-3 text-coy-pink" />}
              </span>
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="p-3 border-t-2 border-coy-ink bg-white flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Message ${selectedMatch.matchedProfile.name}...`}
            className="flex-1 px-4 py-2.5 rounded-full border-2 border-coy-ink bg-[#F6F4FA] text-xs font-bold text-coy-ink shadow-coy-sm focus:outline-none focus:ring-2 focus:ring-coy-pink"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="w-10 h-10 rounded-full bg-coy-pink text-white border-2 border-coy-ink shadow-coy-sm flex items-center justify-center btn-coy disabled:opacity-40"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </form>
      </div>
    );
  }

  // Chats Conversations List View
  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden select-none">
      <div className="px-5 py-4 border-b-2 border-coy-ink bg-white flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-coy-ink tracking-tight flex items-center gap-2">
            Messages
            <span className="text-xs bg-coy-pink text-white px-2 py-0.5 rounded-full font-bold">
              {matches.length}
            </span>
          </h2>
          <p className="text-[11px] text-coy-muted font-medium">Conversations with mutual crushes</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {matches.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-coy-muted">
            <div className="w-16 h-16 rounded-full bg-[#F6F4FA] border-2 border-coy-ink shadow-coy-sm flex items-center justify-center text-coy-muted mb-3">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="text-sm font-extrabold text-coy-ink mb-1">No chats yet</h3>
            <p className="text-xs leading-relaxed max-w-[240px] mb-4">
              When you and a crush both like each other in the Discover tab, a private chat will open here.
            </p>
            <button
              onClick={onOpenDiscover}
              className="px-5 py-2.5 rounded-full bg-coy-pink text-white text-xs font-black border-2 border-coy-ink shadow-coy-sm btn-coy"
            >
              Start Swiping
            </button>
          </div>
        ) : (
          matches.map((m) => {
            const thread = messagesByMatch[m.id];
            const lastMsg = thread && thread.length > 0 
              ? thread[thread.length - 1].text 
              : `Matched on Coy! Say hello to ${m.matchedProfile.name}`;

            return (
              <div
                key={m.id}
                onClick={() => setSelectedMatch(m)}
                className="p-3.5 rounded-2xl border-2 border-coy-ink bg-[#F6F4FA] shadow-coy-sm hover:shadow-coy hover:bg-white transition-all flex items-center gap-3.5 cursor-pointer"
              >
                <div className="relative shrink-0">
                  <div className="w-13 h-13 rounded-full border-2 border-coy-ink overflow-hidden bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={m.matchedProfile.photos[0]}
                      alt={m.matchedProfile.name}
                      className="w-12 h-12 object-cover rounded-full"
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-sm text-coy-ink truncate">
                      {m.matchedProfile.name}
                    </h4>
                    <span className="text-[10px] text-coy-muted font-bold">2m ago</span>
                  </div>
                  <p className="text-[11px] text-coy-ink/75 font-semibold truncate mt-0.5">
                    {lastMsg}
                  </p>
                  <p className="text-[10px] text-coy-muted font-medium truncate mt-0.5">
                    {m.matchedProfile.collegeOrCity}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
