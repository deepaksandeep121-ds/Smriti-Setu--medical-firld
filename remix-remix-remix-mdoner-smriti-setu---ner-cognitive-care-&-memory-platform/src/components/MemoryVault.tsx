import React, { useState } from 'react';
import { 
  Heart, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Plus, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  HelpCircle, 
  BookOpen, 
  Play, 
  RefreshCw,
  Image as ImageIcon,
  MessageCircle,
  Maximize2,
  Filter,
  Grid,
  Layers,
  Sparkle
} from 'lucide-react';
import { INITIAL_MEMORY_ITEMS, APP_IMAGES } from '../data/nerData';
import { MemoryVaultItem, UserProfile } from '../types';
import { speechService } from '../utils/speech';

interface MemoryVaultProps {
  user: UserProfile | null;
}

export const MemoryVault: React.FC<MemoryVaultProps> = ({ user }) => {
  const [memories, setMemories] = useState<MemoryVaultItem[]>(INITIAL_MEMORY_ITEMS);
  const [selectedMemory, setSelectedMemory] = useState<MemoryVaultItem>(INITIAL_MEMORY_ITEMS[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'spotlight' | 'grid'>('spotlight');
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Story generation state
  const [storyState, setStoryState] = useState({
    isOpen: false,
    title: '',
    story: '',
    isLoading: false,
  });

  // Add memory modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newEra, setNewEra] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newImage, setNewImage] = useState('');
  const [newCategory, setNewCategory] = useState<'family' | 'place' | 'festival' | 'youth' | 'spiritual'>('family');

  const filteredMemories = selectedCategory === 'all'
    ? memories
    : memories.filter(m => m.category === selectedCategory);

  const handleSelectMemory = (mem: MemoryVaultItem) => {
    setSelectedMemory(mem);
    setSelectedAnswer(null);
    setFeedback(null);
    speechService.stop();
    setIsPlayingAudio(false);
  };

  const handlePlayAudioPrompt = (text: string) => {
    if (isPlayingAudio) {
      speechService.stop();
      setIsPlayingAudio(false);
    } else {
      setIsPlayingAudio(true);
      speechService.speak(text, () => {
        setIsPlayingAudio(false);
      });
    }
  };

  const handleSelectAnswer = (ans: string) => {
    setSelectedAnswer(ans);
    const msg = `Wonderful memory! Remembering "${ans}" brings so much warmth and family love to our hearts.`;
    setFeedback(msg);
    speechService.speak(msg);
  };

  const handleGenerateCalmingStory = async () => {
    setStoryState(prev => ({ ...prev, isOpen: true, isLoading: true, title: 'Gathering North East Folklore...', story: '' }));
    try {
      const res = await fetch('/api/gemini/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: user?.state || 'Assam',
          theme: 'misty tea gardens, calm morning river breeze, and nostalgic childhood warmth',
        }),
      });
      const data = await res.json();
      setStoryState({
        isOpen: true,
        title: data.title || 'Calming Memory Tale',
        story: data.story || 'A gentle breeze whispers through the pine hills of the North East...',
        isLoading: false,
      });
      speechService.speak(data.story);
    } catch (e) {
      setStoryState({
        isOpen: true,
        title: 'Morning Song of the Green Hills',
        story: 'The morning sun rises softly over the lush hills. Gentle river breezes bring the sweet fragrance of wild orchids and fresh tea leaves. You are surrounded by love, warmth, and peace.',
        isLoading: false,
      });
    }
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newItem: MemoryVaultItem = {
      id: `mem_${Date.now()}`,
      title: newTitle,
      category: newCategory,
      image: newImage || APP_IMAGES.elderFamily,
      caption: newCaption || 'A cherished family memory in our hometown.',
      dateOrEra: newEra || '1990s',
      location: newLocation || 'North East India',
      audioPrompt: `Here is a special family picture of ${newTitle}.`,
      promptQuestion: `Do you remember this lovely time in ${newLocation || 'our home'}?`,
      answers: ['Yes, with all my children and family', 'A sunny afternoon we all cherished', 'A peaceful day with tea and laughter']
    };

    setMemories([newItem, ...memories]);
    setSelectedMemory(newItem);
    setIsAddModalOpen(false);
    setNewTitle('');
    setNewCaption('');
    setNewEra('');
    setNewLocation('');
    setNewImage('');
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Banner (Frosted Glass) */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 text-white shadow-2xl flex flex-wrap items-center justify-between gap-4 border border-white/20">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-200 text-xs font-semibold backdrop-blur-md border border-white/15">
            <Heart className="w-4 h-4 text-rose-300" />
            <span>Reminiscence Therapy & Heritage Photo Vault</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
            Smriti Manjusha (স্মৃতি মঞ্জুষা / Heritage & Family Vault)
          </h2>
          <p className="text-sm text-teal-100">
            Comforting photographic stimuli, audio narrations, and gentle prompts designed to trigger joyful long-term memories from the North East.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            id="generate-calming-story-btn"
            onClick={handleGenerateCalmingStory}
            className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs shadow-lg backdrop-blur-md border border-white/20 transition flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-teal-300" />
            <span>Listen to Calming Folklore</span>
          </button>

          <button
            type="button"
            id="add-memory-btn"
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-amber-500/90 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg backdrop-blur-md border border-amber-300 transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Family Photo</span>
          </button>
        </div>
      </div>

      {/* Category Pills & View Mode Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/40 backdrop-blur-xl p-3.5 rounded-2xl border border-white/15">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'family', label: 'Family & Courtyard' },
            { id: 'place', label: 'Scenic North East' },
            { id: 'spiritual', label: 'Monasteries & Temples' },
            { id: 'festival', label: 'Festivals & Bihu' }
          ].map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                selectedCategory === cat.id
                  ? 'bg-teal-500 text-slate-950 shadow-md border border-teal-300'
                  : 'bg-white/5 hover:bg-white/15 text-slate-300 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('spotlight')}
            className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1 transition ${
              viewMode === 'spotlight'
                ? 'bg-white/20 border-white/30 text-white'
                : 'bg-transparent border-white/10 text-slate-400 hover:text-white'
            }`}
            title="Spotlight View"
          >
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">Spotlight</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1 transition ${
              viewMode === 'grid'
                ? 'bg-white/20 border-white/30 text-white'
                : 'bg-transparent border-white/10 text-slate-400 hover:text-white'
            }`}
            title="Grid Gallery View"
          >
            <Grid className="w-4 h-4" />
            <span className="hidden sm:inline">Gallery</span>
          </button>
        </div>
      </div>

      {/* Main Memory Album View */}
      {viewMode === 'spotlight' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left List of Memories */}
          <div className="space-y-3 lg:col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-200 px-1 flex items-center justify-between">
              <span>Cherished Memory Cards ({filteredMemories.length})</span>
              <span className="text-[11px] text-slate-400 lowercase">tap to open</span>
            </h3>
            <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
              {filteredMemories.map((mem) => {
                const isSelected = selectedMemory.id === mem.id;
                return (
                  <div
                    key={mem.id}
                    onClick={() => handleSelectMemory(mem)}
                    className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center gap-3.5 backdrop-blur-xl ${
                      isSelected
                        ? 'bg-teal-500/30 border-teal-400 text-white shadow-xl scale-101'
                        : 'bg-slate-900/40 border-white/15 hover:border-white/30 hover:bg-slate-900/60 text-slate-200'
                    }`}
                  >
                    <img
                      src={mem.image}
                      alt={mem.title}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 shadow-md border border-white/20"
                      referrerPolicy="no-referrer"
                    />
                    <div className="overflow-hidden space-y-0.5">
                      <h4 className="text-sm font-bold text-white truncate font-serif">{mem.title}</h4>
                      <div className="text-[11px] text-teal-300 font-medium flex items-center gap-1">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">{mem.location}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 shrink-0" />
                        <span>{mem.dateOrEra}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Active Memory Spotlight (Frosted Glass) */}
          <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white">
            {/* Main Photo with Lightbox Button */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl h-72 sm:h-96 border border-white/20 backdrop-blur-md group">
              <img
                src={selectedMemory.image}
                alt={selectedMemory.title}
                className="w-full h-full object-cover group-hover:scale-103 transition duration-500"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => setZoomImage(selectedMemory.image)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 shadow-lg transition"
                title="Zoom Photo"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent flex flex-col justify-end p-6 text-white">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selectedMemory.location} • {selectedMemory.dateOrEra}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif mt-1 text-white">{selectedMemory.title}</h3>
                <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">{selectedMemory.caption}</p>
              </div>
            </div>

            {/* Audio Narration Bar with Sound Animation */}
            <div className="p-4 sm:p-5 rounded-2xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-between gap-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handlePlayAudioPrompt(selectedMemory.audioPrompt || selectedMemory.caption)}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg transition border ${
                    isPlayingAudio ? 'bg-amber-500 animate-pulse border-amber-300' : 'bg-teal-600 hover:bg-teal-500 border-teal-400/40'
                  }`}
                  title="Play voice narration"
                >
                  {isPlayingAudio ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                </button>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span>Audio Reminiscence Story</span>
                    {isPlayingAudio && (
                      <span className="flex items-center gap-0.5 text-amber-300">
                        <span className="w-1 h-3 bg-amber-300 animate-bounce" />
                        <span className="w-1 h-4 bg-amber-300 animate-bounce delay-75" />
                        <span className="w-1 h-2 bg-amber-300 animate-bounce delay-150" />
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-teal-200 italic mt-0.5">"{selectedMemory.audioPrompt}"</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handlePlayAudioPrompt(selectedMemory.audioPrompt || selectedMemory.caption)}
                className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-teal-200 text-xs font-bold border border-teal-400/30 transition"
              >
                {isPlayingAudio ? 'Stop Audio' : 'Listen Now'}
              </button>
            </div>

            {/* Gentle Memory Recall Prompt */}
            {selectedMemory.promptQuestion && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-white font-serif font-bold text-base">
                  <HelpCircle className="w-5 h-5 text-amber-400" />
                  <span>{selectedMemory.promptQuestion}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {selectedMemory.answers?.map((ans, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectAnswer(ans)}
                      className={`p-3.5 rounded-2xl border text-left text-xs font-semibold transition backdrop-blur-md ${
                        selectedAnswer === ans
                          ? 'bg-amber-500/30 border-amber-400 text-amber-200 shadow-md'
                          : 'bg-white/10 border-white/15 hover:border-amber-400/50 text-slate-200 hover:bg-white/15'
                      }`}
                    >
                      {ans}
                    </button>
                  ))}
                </div>

                {feedback && (
                  <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-xs text-emerald-200 flex items-start gap-2.5 animate-in fade-in backdrop-blur-md">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                    <span>{feedback}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Full Gallery Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMemories.map((mem) => (
            <div
              key={mem.id}
              onClick={() => {
                setSelectedMemory(mem);
                setViewMode('spotlight');
              }}
              className="group bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/20 hover:border-teal-400/60 shadow-xl hover:shadow-2xl transition cursor-pointer flex flex-col"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-slate-950">
                <img
                  src={mem.image}
                  alt={mem.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-amber-300 text-[10px] font-bold backdrop-blur-md border border-white/20">
                  {mem.dateOrEra}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="text-[11px] text-teal-300 font-semibold flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{mem.location}</span>
                  </div>
                  <h4 className="text-lg font-bold font-serif text-white mt-1 group-hover:text-teal-200 transition">
                    {mem.title}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                    {mem.caption}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-amber-300">
                  <span>Open & Listen</span>
                  <Volume2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox / Zoom Photo Modal */}
      {zoomImage && (
        <div 
          onClick={() => setZoomImage(null)}
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-lg z-50 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <img
              src={zoomImage}
              alt="Zoomed memory photo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
            <button
              type="button"
              onClick={() => setZoomImage(null)}
              className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black text-white text-xs font-bold border border-white/30 backdrop-blur-md"
            >
              ✕ Close Zoom
            </button>
          </div>
        </div>
      )}

      {/* Folklore Story Modal */}
      {storyState.isOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-slate-900/90 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20 space-y-4 animate-in zoom-in-95 text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-teal-300" />
                <h3 className="text-lg font-bold text-white font-serif">{storyState.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  speechService.stop();
                  setStoryState(prev => ({ ...prev, isOpen: false }));
                }}
                className="text-slate-400 hover:text-white text-sm font-bold"
              >
                ✕ Close
              </button>
            </div>

            {storyState.isLoading ? (
              <div className="py-12 text-center space-y-3">
                <RefreshCw className="w-8 h-8 animate-spin text-teal-300 mx-auto" />
                <p className="text-sm text-teal-100 font-medium">Weaving comforting folklore from the hills...</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-white/10 border border-white/15 text-slate-100 text-sm leading-relaxed whitespace-pre-line font-serif backdrop-blur-md">
                  {storyState.story}
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => speechService.speak(storyState.story)}
                    className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 border border-teal-400/40"
                  >
                    <Volume2 className="w-4 h-4" /> Listen Again
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Memory Modal with Preset Photo Suggestions */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAddMemory} className="w-full max-w-lg bg-slate-900/90 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20 space-y-4 animate-in zoom-in-95 text-white max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-lg font-bold text-white font-serif">Add New Family Memory</h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-white text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Quick Sample Photo Presets */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-amber-300">Choose Sample Photo or Upload Link:</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { name: 'Family Courtyard', src: APP_IMAGES.elderFamily, cat: 'family' },
                  { name: 'Tea Garden', src: APP_IMAGES.teaLandscape, cat: 'place' },
                  { name: 'Root Bridge', src: APP_IMAGES.rootBridge, cat: 'place' },
                  { name: 'Tawang Gompa', src: APP_IMAGES.tawangMonastery, cat: 'spiritual' },
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setNewImage(preset.src);
                      setNewCategory(preset.cat as any);
                    }}
                    className={`rounded-xl overflow-hidden border p-1 text-center transition ${
                      newImage === preset.src ? 'border-amber-400 bg-amber-400/20' : 'border-white/20 bg-white/5'
                    }`}
                  >
                    <img src={preset.src} alt={preset.name} className="w-full h-12 object-cover rounded-lg" referrerPolicy="no-referrer" />
                    <span className="text-[9px] text-slate-200 truncate block mt-0.5">{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Memory Title (e.g. Daughter's Wedding in Guwahati)</label>
                <input
                  type="text"
                  required
                  placeholder="Enter title"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-400 text-sm focus:ring-2 focus:ring-teal-400 outline-none backdrop-blur-md"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Location / Town</label>
                  <input
                    type="text"
                    placeholder="e.g. Jorhat, Assam"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-400 text-sm focus:ring-2 focus:ring-teal-400 outline-none backdrop-blur-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Year / Era</label>
                  <input
                    type="text"
                    placeholder="e.g. 1992"
                    value={newEra}
                    onChange={(e) => setNewEra(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-400 text-sm focus:ring-2 focus:ring-teal-400 outline-none backdrop-blur-md"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Custom Photo URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-400 text-sm focus:ring-2 focus:ring-teal-400 outline-none backdrop-blur-md"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nostalgic Caption</label>
                <textarea
                  rows={2}
                  placeholder="Describe who is in the photo and the happy occasion..."
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-400 text-sm focus:ring-2 focus:ring-teal-400 outline-none backdrop-blur-md"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-white/20 text-slate-300 hover:bg-white/10 text-xs font-bold transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow-lg border border-teal-400/40 transition"
              >
                Save Memory
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

