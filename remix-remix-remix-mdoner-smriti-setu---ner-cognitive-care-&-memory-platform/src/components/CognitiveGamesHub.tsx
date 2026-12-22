import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  RotateCcw, 
  CheckCircle2, 
  Volume2, 
  Sparkles, 
  ArrowRight, 
  Heart, 
  Coffee, 
  MapPin, 
  Star, 
  BrainCircuit, 
  HelpCircle,
  Clock,
  Layers,
  Eye,
  Music,
  Smile,
  BookOpen,
  VolumeX,
  Compass,
  Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  CULTURAL_MATCH_CARDS, 
  DAILY_SEQUENCE_PUZZLES, 
  WAYFINDING_QUESTIONS,
  EASY_OBJECT_ASSOCIATIONS,
  EASY_RHYME_PUZZLES,
  CALMING_CHIMES,
  APP_IMAGES,
  ChimeTone
} from '../data/nerData';
import { CognitiveGameSession } from '../types';
import { speechService } from '../utils/speech';
import { chimeSynth } from '../utils/audioSynth';

interface CognitiveGamesHubProps {
  onRecordGameSession: (session: CognitiveGameSession) => void;
  accessibilityFontSize: string;
}

type GameMode = 'menu' | 'pattern' | 'association' | 'chimes' | 'rhymes' | 'sequence' | 'wayfinding';
type DifficultyFilter = 'all' | 'easiest' | 'pairs' | 'music' | 'routines';

export const CognitiveGamesHub: React.FC<CognitiveGamesHubProps> = ({
  onRecordGameSession,
  accessibilityFontSize
}) => {
  const [activeGame, setActiveGame] = useState<GameMode>('menu');
  const [filterTab, setFilterTab] = useState<DifficultyFilter>('all');

  // ==========================================
  // GAME 1: EASY CULTURAL PATTERN MATCH STATE
  // ==========================================
  const [patternDifficulty, setPatternDifficulty] = useState<'ultra_gentle' | 'gentle' | 'standard'>('ultra_gentle');
  const [cards, setCards] = useState<Array<{ id: string; cardId: string; name: string; nativeName: string; emoji: string; isFlipped: boolean; isMatched: boolean }>>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [isPatternWon, setIsPatternWon] = useState(false);
  const [isPeeking, setIsPeeking] = useState(false);
  const [gameStartTime, setGameStartTime] = useState<number>(0);

  const initPatternGame = (diff: 'ultra_gentle' | 'gentle' | 'standard' = patternDifficulty) => {
    setPatternDifficulty(diff);
    // ultra_gentle = 2 pairs (4 cards), gentle = 3 pairs (6 cards), standard = 4 pairs (8 cards)
    const pairCount = diff === 'ultra_gentle' ? 2 : diff === 'gentle' ? 3 : 4;
    const selected = CULTURAL_MATCH_CARDS.slice(0, pairCount);
    const deck = [...selected, ...selected].map((item, index) => ({
      id: `${item.id}-${index}`,
      cardId: item.id,
      name: item.name,
      nativeName: item.nativeName,
      emoji: item.symbolEmoji,
      isFlipped: false,
      isMatched: false,
    }));

    // Shuffle deck
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    setCards(deck);
    setFlippedIndices([]);
    setMoves(0);
    setMatchedPairs(0);
    setIsPatternWon(false);
    setIsPeeking(false);
    setGameStartTime(Date.now());

    chimeSynth.playChime(329.63, 0.4);
    speechService.speak(
      diff === 'ultra_gentle' 
        ? "Ultra Easy Match: Find the 2 matching pairs. Tap any card to reveal."
        : "Let us match the pairs of traditional North Eastern symbols. Tap any two cards."
    );
  };

  const handlePeekClue = () => {
    if (isPeeking || isPatternWon) return;
    setIsPeeking(true);
    chimeSynth.playChime(440, 0.5);
    speechService.speak("Here is a quick peek at the cards.");

    // Temporarily flip all unmatched cards
    setCards(prev => prev.map(c => ({ ...c, isFlipped: true })));

    setTimeout(() => {
      setCards(prev => prev.map(c => ({
        ...c,
        isFlipped: c.isMatched
      })));
      setIsPeeking(false);
      setFlippedIndices([]);
    }, 2400);
  };

  const handleCardClick = (index: number) => {
    if (isPeeking || cards[index].isFlipped || cards[index].isMatched || flippedIndices.length >= 2) {
      return;
    }

    chimeSynth.playChime(392.00, 0.3);
    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    // Speak card name
    speechService.speak(cards[index].name);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [firstIdx, secondIdx] = newFlipped;

      if (cards[firstIdx].cardId === cards[secondIdx].cardId) {
        // Matched!
        setTimeout(() => {
          chimeSynth.playCheerChime();
          setCards(prev => {
            const updated = [...prev];
            updated[firstIdx].isMatched = true;
            updated[secondIdx].isMatched = true;
            return updated;
          });
          setFlippedIndices([]);

          const targetTotal = patternDifficulty === 'ultra_gentle' ? 2 : patternDifficulty === 'gentle' ? 3 : 4;
          setMatchedPairs(p => {
            const newCount = p + 1;
            if (newCount === targetTotal) {
              setIsPatternWon(true);
              chimeSynth.playSuccessChord();
              confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
              speechService.speak("Wonderful! You have matched all the cultural memory symbols! Excellent memory!");
              
              const durationSec = Math.max(8, Math.round((Date.now() - gameStartTime) / 1000));
              onRecordGameSession({
                gameId: 'ner_pattern_match',
                gameName: `NER Cultural Motif Match (${patternDifficulty})`,
                score: 100,
                maxScore: 100,
                accuracy: 95,
                durationSeconds: durationSec,
                timestamp: new Date().toISOString(),
                completed: true,
                difficulty: 'gentle'
              });
            } else {
              speechService.speak("Great match! Find the next one.");
            }
            return newCount;
          });
        }, 500);
      } else {
        // Not matched
        setTimeout(() => {
          setCards(prev => {
            const updated = [...prev];
            updated[firstIdx].isFlipped = false;
            updated[secondIdx].isFlipped = false;
            return updated;
          });
          setFlippedIndices([]);
        }, 1100);
      }
    }
  };

  // ========================================================
  // GAME 2: EASY 1-TAP OBJECT ASSOCIATION (WHAT GOES TOGETHER?)
  // ========================================================
  const [assocIdx, setAssocIdx] = useState(0);
  const [selectedAssocOption, setSelectedAssocOption] = useState<number | null>(null);
  const [assocFeedback, setAssocFeedback] = useState<string | null>(null);

  const currentAssoc = EASY_OBJECT_ASSOCIATIONS[assocIdx];

  const handleSelectAssocOption = (optIdx: number) => {
    if (selectedAssocOption !== null) return;
    setSelectedAssocOption(optIdx);
    const chosen = currentAssoc.options[optIdx];

    if (chosen.isCorrect) {
      chimeSynth.playSuccessChord();
      confetti({ particleCount: 50, spread: 60 });
      setAssocFeedback(chosen.explanation);
      speechService.speak(chosen.explanation);
    } else {
      chimeSynth.playChime(220, 0.4);
      setAssocFeedback(chosen.explanation);
      speechService.speak(chosen.explanation);
    }
  };

  const nextAssocPuzzle = () => {
    if (assocIdx < EASY_OBJECT_ASSOCIATIONS.length - 1) {
      setAssocIdx(i => i + 1);
      setSelectedAssocOption(null);
      setAssocFeedback(null);
      const nextPuzzle = EASY_OBJECT_ASSOCIATIONS[assocIdx + 1];
      speechService.speak(`${nextPuzzle.themeTitle}. ${nextPuzzle.question}`);
    } else {
      // Completed full association set
      chimeSynth.playSuccessChord();
      onRecordGameSession({
        gameId: 'object_association',
        gameName: 'Familiar Object Association',
        score: 100,
        maxScore: 100,
        accuracy: 95,
        durationSeconds: 45,
        timestamp: new Date().toISOString(),
        completed: true,
        difficulty: 'gentle'
      });
      setActiveGame('menu');
    }
  };

  // ===================================================
  // GAME 3: CALMING CHIMES & SOUND HARMONY MEMORY
  // ===================================================
  const [chimeSequence, setChimeSequence] = useState<string[]>([]);
  const [userChimeInput, setUserChimeInput] = useState<string[]>([]);
  const [activeLitChime, setActiveLitChime] = useState<string | null>(null);
  const [isChimePlaying, setIsChimePlaying] = useState(false);
  const [chimeRound, setChimeRound] = useState(1);
  const [chimeFeedback, setChimeFeedback] = useState<string | null>(null);

  const startChimesGame = () => {
    setActiveGame('chimes');
    setChimeRound(1);
    setUserChimeInput([]);
    setChimeFeedback(null);
    generateAndPlayChimeSequence(2); // Start with easy 2-note melody
  };

  const generateAndPlayChimeSequence = (length: number) => {
    setIsChimePlaying(true);
    setUserChimeInput([]);
    setChimeFeedback(null);

    const ids = CALMING_CHIMES.map(c => c.id);
    const newSeq: string[] = [];
    for (let i = 0; i < length; i++) {
      const randomId = ids[Math.floor(Math.random() * ids.length)];
      newSeq.push(randomId);
    }
    setChimeSequence(newSeq);

    speechService.speak("Listen softly to the bells, then tap them in the same order.", () => {
      playSequenceToUser(newSeq);
    });
  };

  const playSequenceToUser = (seq: string[]) => {
    setIsChimePlaying(true);
    seq.forEach((id, index) => {
      setTimeout(() => {
        const chime = CALMING_CHIMES.find(c => c.id === id);
        if (chime) {
          chimeSynth.playChime(chime.freq, 0.7);
          setActiveLitChime(id);
          setTimeout(() => setActiveLitChime(null), 450);
        }

        if (index === seq.length - 1) {
          setTimeout(() => {
            setIsChimePlaying(false);
            speechService.speak("Now tap the bells in order.");
          }, 600);
        }
      }, index * 850);
    });
  };

  const handleChimeClick = (chime: ChimeTone) => {
    if (isChimePlaying) return;

    chimeSynth.playChime(chime.freq, 0.6);
    setActiveLitChime(chime.id);
    setTimeout(() => setActiveLitChime(null), 300);

    const nextInput = [...userChimeInput, chime.id];
    setUserChimeInput(nextInput);

    const currentIndex = nextInput.length - 1;
    if (nextInput[currentIndex] !== chimeSequence[currentIndex]) {
      // Gentle soft sound on mismatch - no harsh buzzers!
      chimeSynth.playChime(220, 0.4);
      setChimeFeedback("Almost there! Tap 'Listen Again' to hear the peaceful melody once more.");
      speechService.speak("Let us hear the tune again. No hurry at all.");
      return;
    }

    if (nextInput.length === chimeSequence.length) {
      // Completed round!
      chimeSynth.playSuccessChord();
      confetti({ particleCount: 60, spread: 60 });
      setChimeFeedback("Beautiful! You remembered the melody perfectly!");
      speechService.speak("Wonderful ear! You played the harmony gently and correctly.");

      setTimeout(() => {
        if (chimeRound < 3) {
          setChimeRound(r => r + 1);
          generateAndPlayChimeSequence(chimeRound + 2); // 2 -> 3 notes
        } else {
          onRecordGameSession({
            gameId: 'peaceful_chimes',
            gameName: 'Peaceful Chime Melody Memory',
            score: 100,
            maxScore: 100,
            accuracy: 100,
            durationSeconds: 40,
            timestamp: new Date().toISOString(),
            completed: true,
            difficulty: 'gentle'
          });
        }
      }, 2000);
    }
  };

  // ========================================================
  // GAME 4: FAMILIAR RHYMES & WORD PROVERB RECALL
  // ========================================================
  const [rhymeIdx, setRhymeIdx] = useState(0);
  const [selectedRhymeOption, setSelectedRhymeOption] = useState<number | null>(null);
  const [rhymeFeedback, setRhymeFeedback] = useState<string | null>(null);

  const currentRhyme = EASY_RHYME_PUZZLES[rhymeIdx];

  const handleSelectRhymeOption = (idx: number) => {
    if (selectedRhymeOption !== null) return;
    setSelectedRhymeOption(idx);
    const chosen = currentRhyme.options[idx];

    if (chosen.isCorrect) {
      chimeSynth.playSuccessChord();
      confetti({ particleCount: 55, spread: 60 });
      setRhymeFeedback(currentRhyme.explanation);
      speechService.speak(currentRhyme.explanation);
    } else {
      chimeSynth.playChime(220, 0.4);
      setRhymeFeedback("Let us recall the traditional rhyme together. Tap the next choice.");
      speechService.speak(currentRhyme.audioHelp);
    }
  };

  const nextRhymePuzzle = () => {
    if (rhymeIdx < EASY_RHYME_PUZZLES.length - 1) {
      setRhymeIdx(i => i + 1);
      setSelectedRhymeOption(null);
      setRhymeFeedback(null);
      const nextP = EASY_RHYME_PUZZLES[rhymeIdx + 1];
      speechService.speak(`${nextP.title}. ${nextP.promptPhrase}`);
    } else {
      chimeSynth.playSuccessChord();
      onRecordGameSession({
        gameId: 'familiar_rhymes',
        gameName: 'Familiar Cultural Rhymes & Lore',
        score: 100,
        maxScore: 100,
        accuracy: 95,
        durationSeconds: 45,
        timestamp: new Date().toISOString(),
        completed: true,
        difficulty: 'gentle'
      });
      setActiveGame('menu');
    }
  };

  // ========================================================
  // GAME 5: DAILY LIVING SEQUENCE RECALL
  // ========================================================
  const [currentSeqPuzzleIdx, setCurrentSeqPuzzleIdx] = useState(0);
  const [selectedStepsOrder, setSelectedStepsOrder] = useState<number[]>([]);
  const [isSequenceCorrect, setIsSequenceCorrect] = useState<boolean | null>(null);

  const currentPuzzle = DAILY_SEQUENCE_PUZZLES[currentSeqPuzzleIdx];

  const handleStepClick = (stepId: number) => {
    if (selectedStepsOrder.includes(stepId)) return;
    chimeSynth.playChime(329.63, 0.25);
    const newOrder = [...selectedStepsOrder, stepId];
    setSelectedStepsOrder(newOrder);

    const stepObj = currentPuzzle.steps.find(s => s.id === stepId);
    if (stepObj) {
      speechService.speak(stepObj.audioHelp);
    }

    if (newOrder.length === currentPuzzle.steps.length) {
      const isCorrect = newOrder.every((id, idx) => id === idx + 1);
      setIsSequenceCorrect(isCorrect);

      if (isCorrect) {
        chimeSynth.playSuccessChord();
        confetti({ particleCount: 60, spread: 60 });
        speechService.speak("Perfect step-by-step recall! Everything is in peaceful order.");

        onRecordGameSession({
          gameId: 'daily_sequence_recall',
          gameName: 'Daily Living Sequence Recall',
          score: 100,
          maxScore: 100,
          accuracy: 95,
          durationSeconds: 35,
          timestamp: new Date().toISOString(),
          completed: true,
          difficulty: 'gentle'
        });
      } else {
        speechService.speak("Let us try again. Remember the steps from beginning to end.");
      }
    }
  };

  const resetSequenceGame = () => {
    setSelectedStepsOrder([]);
    setIsSequenceCorrect(null);
  };

  // ========================================================
  // GAME 6: WAYFINDING & LANDMARK ORIENTATION
  // ========================================================
  const [wayfindingIdx, setWayfindingIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [wayfindingScore, setWayfindingScore] = useState(0);

  const currentWayfinding = WAYFINDING_QUESTIONS[wayfindingIdx];

  const handleSelectWayfindingOption = (idx: number) => {
    if (selectedOptionIdx !== null) return;
    setSelectedOptionIdx(idx);
    const chosen = currentWayfinding.options[idx];

    speechService.speak(chosen.explanation);

    if (chosen.isCorrect) {
      chimeSynth.playSuccessChord();
      setWayfindingScore(s => s + 1);
      confetti({ particleCount: 50, spread: 50 });
    } else {
      chimeSynth.playChime(220, 0.4);
    }
  };

  const nextWayfinding = () => {
    if (wayfindingIdx < WAYFINDING_QUESTIONS.length - 1) {
      setWayfindingIdx(i => i + 1);
      setSelectedOptionIdx(null);
    } else {
      onRecordGameSession({
        gameId: 'ner_spatial_wayfinding',
        gameName: 'NER Spatial Wayfinding',
        score: Math.round(((wayfindingScore + 1) / WAYFINDING_QUESTIONS.length) * 100),
        maxScore: 100,
        accuracy: 90,
        durationSeconds: 60,
        timestamp: new Date().toISOString(),
        completed: true,
        difficulty: 'gentle'
      });
      setActiveGame('menu');
    }
  };

  // Navigation helpers
  const startPatternGame = (diff: 'ultra_gentle' | 'gentle' | 'standard' = 'ultra_gentle') => {
    setActiveGame('pattern');
    initPatternGame(diff);
  };

  const startAssocGame = () => {
    setActiveGame('association');
    setAssocIdx(0);
    setSelectedAssocOption(null);
    setAssocFeedback(null);
    const p = EASY_OBJECT_ASSOCIATIONS[0];
    speechService.speak(`Easy Object Match: ${p.themeTitle}. ${p.question}`);
  };

  const startRhymesGame = () => {
    setActiveGame('rhymes');
    setRhymeIdx(0);
    setSelectedRhymeOption(null);
    setRhymeFeedback(null);
    const r = EASY_RHYME_PUZZLES[0];
    speechService.speak(`Familiar Cultural Rhymes. ${r.title}. ${r.promptPhrase}`);
  };

  const startSequenceGame = () => {
    setActiveGame('sequence');
    resetSequenceGame();
    speechService.speak(`Let us practice ${currentPuzzle.title}. Tap each step in correct order.`);
  };

  const startWayfindingGame = () => {
    setActiveGame('wayfinding');
    setWayfindingIdx(0);
    setSelectedOptionIdx(null);
    setWayfindingScore(0);
    speechService.speak(`North Eastern Landmark Recall. ${currentWayfinding.scenario}`);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Banner (Frosted Glass with Visual Theme) */}
      <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden border border-white/20">
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/20 text-teal-200 text-xs font-semibold backdrop-blur-md border border-teal-400/30 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Gentle, Easy & Calming Memory Games for Elders</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold font-serif text-white leading-tight">
            Cognitive Joy & Memory Games
          </h1>

          <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Ultra-gentle, stress-free activities designed with high-contrast buttons, soothing audio chimes, familiar North Eastern cultural symbols, and joyful positive encouragement.
          </p>
        </div>
      </div>

      {/* ======================================================== */}
      {/* GAMES MENU SELECTION SCREEN */}
      {/* ======================================================== */}
      {activeGame === 'menu' && (
        <div className="space-y-6">
          {/* Quick Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/40 backdrop-blur-xl p-3 rounded-2xl border border-white/15">
            <span className="text-xs font-bold text-teal-300 uppercase tracking-wider px-2">Game Type:</span>
            {[
              { id: 'all', label: 'All Activities (সকলো)' },
              { id: 'easiest', label: '⭐ Easiest 1-Tap (সহজ)' },
              { id: 'pairs', label: '🧩 Memory Pairs (জোৰা)' },
              { id: 'music', label: '🎵 Soothing Chimes (সুৰ)' },
              { id: 'routines', label: '☕ Daily Routines (নিয়ম)' },
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterTab(tab.id as DifficultyFilter)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  filterTab === tab.id
                    ? 'bg-amber-400 text-slate-950 shadow-md border border-amber-300'
                    : 'bg-white/5 hover:bg-white/15 text-slate-300 border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid of Games Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. Ultra-Easy Object Association (1-Tap) */}
            {(filterTab === 'all' || filterTab === 'easiest') && (
              <div 
                id="game-card-assoc"
                onClick={startAssocGame}
                className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border-2 border-amber-400/40 hover:border-amber-400 shadow-xl hover:shadow-2xl transition cursor-pointer flex flex-col justify-between"
              >
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-bold border border-amber-400/30">
                  ⭐ Easiest 1-Tap
                </div>
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                    ☕
                  </div>
                  <div>
                    <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">Semantic Association</span>
                    <h3 className="text-xl font-bold text-white font-serif mt-1">
                      What Belongs Together? (কোনটো বস্তু মিলি যায়?)
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      Super easy single-touch game! Look at the morning tea or Bihu festival scene and tap the one item that belongs there.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-amber-300 font-bold text-sm">
                  <span>Play 1-Tap Exercise</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            )}

            {/* 2. Peaceful Sound & Chime Harmony Memory */}
            {(filterTab === 'all' || filterTab === 'easiest' || filterTab === 'music') && (
              <div 
                id="game-card-chimes"
                onClick={startChimesGame}
                className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border-2 border-teal-400/40 hover:border-teal-400 shadow-xl hover:shadow-2xl transition cursor-pointer flex flex-col justify-between"
              >
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-teal-400/20 text-teal-300 text-[11px] font-bold border border-teal-400/30">
                  🎵 Auditory Memory
                </div>
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-teal-500/20 text-teal-300 border border-teal-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                    🔔
                  </div>
                  <div>
                    <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">Sound & Sensory Calm</span>
                    <h3 className="text-xl font-bold text-white font-serif mt-1">
                      Peaceful Chimes & Melodies (সুৰ আৰু ঘণ্টাৰ খেল)
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      Listen to gentle, crystal harmonic bells and repeat the 2-note melody. Calms anxiety and stimulates auditory recall.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-teal-300 font-bold text-sm">
                  <span>Listen & Play</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            )}

            {/* 3. Easy Cultural Motif Pairs (with 2-pair Ultra Gentle mode) */}
            {(filterTab === 'all' || filterTab === 'pairs') && (
              <div 
                id="game-card-pattern"
                onClick={() => startPatternGame('ultra_gentle')}
                className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-white/15 hover:border-emerald-400/60 shadow-xl hover:shadow-2xl transition cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                    🦏
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">Visual Memory (With Clues)</span>
                    <h3 className="text-xl font-bold text-white font-serif mt-1">
                      Cultural Motif Match (স্মৃতি জোৰা মিলোৱা)
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      Match pairs of Gamosa, Hornbill, Rhino, and Majuli symbols. Features an easy 4-card mode and instant 'Peek Clue' button!
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-emerald-300 font-bold text-sm">
                  <span>Choose 2 or 4 Pairs</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            )}

            {/* 4. Familiar Rhymes & Lore Recall */}
            {(filterTab === 'all' || filterTab === 'easiest') && (
              <div 
                id="game-card-rhymes"
                onClick={startRhymesGame}
                className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-white/15 hover:border-purple-400/60 shadow-xl hover:shadow-2xl transition cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                    📜
                  </div>
                  <div>
                    <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">Language & Heritage</span>
                    <h3 className="text-xl font-bold text-white font-serif mt-1">
                      Familiar Rhymes & Lore (পৰিচিত পদ আৰু গীত)
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      Complete beloved 1-line phrases about Bihu spring, the mighty Brahmaputra river, and mountain rains with voice reading.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-purple-300 font-bold text-sm">
                  <span>Start Rhymes</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            )}

            {/* 5. Daily Routine Sequence Recall */}
            {(filterTab === 'all' || filterTab === 'routines') && (
              <div 
                id="game-card-sequence"
                onClick={startSequenceGame}
                className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-white/15 hover:border-blue-400/60 shadow-xl hover:shadow-2xl transition cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                    🍵
                  </div>
                  <div>
                    <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">Executive Function</span>
                    <h3 className="text-xl font-bold text-white font-serif mt-1">
                      Daily Living Sequence (দৈনন্দিন কামৰ নিয়ম)
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      Arrange steps of making morning Assam tea, lighting the prayer lamp, or taking daily memory vitamins in natural sequence.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-blue-300 font-bold text-sm">
                  <span>Arrange Routine</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            )}

            {/* 6. North East Wayfinding */}
            {filterTab === 'all' && (
              <div 
                id="game-card-wayfinding"
                onClick={startWayfindingGame}
                className="group relative overflow-hidden bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-white/15 hover:border-indigo-400/60 shadow-xl hover:shadow-2xl transition cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition backdrop-blur-md">
                    🗺️
                  </div>
                  <div>
                    <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Spatial Landmarks</span>
                    <h3 className="text-xl font-bold text-white font-serif mt-1">
                      North East Wayfinding (স্থান আৰু বাট চিনি পোৱা)
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      Recall holy rivers, scenic lakes, and historic forts in Guwahati, Shillong, Tawang, and Imphal with photos.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-indigo-300 font-bold text-sm">
                  <span>Start Landmarks</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* GAME 1 VIEW: CULTURAL MOTIF MATCH (WITH PEEK & 2-PAIR) */}
      {/* ======================================================== */}
      {activeGame === 'pattern' && (
        <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <button
                type="button"
                onClick={() => setActiveGame('menu')}
                className="text-xs text-teal-300 font-bold hover:underline mb-1 flex items-center gap-1"
              >
                ← Back to Games Menu
              </button>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif">
                Cultural Motif Pairs (স্মৃতি জোৰা মিলোৱা)
              </h3>
            </div>

            {/* Difficulty Selector Buttons */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 hidden sm:inline">Size:</span>
              <button
                type="button"
                onClick={() => initPatternGame('ultra_gentle')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  patternDifficulty === 'ultra_gentle'
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/15'
                }`}
              >
                ⭐ 2 Pairs (4 Cards)
              </button>
              <button
                type="button"
                onClick={() => initPatternGame('gentle')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  patternDifficulty === 'gentle'
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/15'
                }`}
              >
                3 Pairs (6 Cards)
              </button>
            </div>
          </div>

          {/* Action Helper Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-teal-500/20 text-teal-200 border border-teal-400/30 text-xs font-bold">
                Pairs Matched: <strong>{matchedPairs} / {patternDifficulty === 'ultra_gentle' ? 2 : patternDifficulty === 'gentle' ? 3 : 4}</strong>
              </span>
              <span className="text-xs text-slate-300">Tap cards to find identical symbols.</span>
            </div>

            <div className="flex items-center gap-2">
              {/* Peek Clue Button */}
              <button
                type="button"
                onClick={handlePeekClue}
                disabled={isPeeking || isPatternWon}
                className="px-3.5 py-2 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 text-teal-200 text-xs font-bold border border-teal-400/40 transition flex items-center gap-1.5 shadow"
                title="Reveal all cards for 2.5 seconds"
              >
                <Eye className="w-4 h-4 text-amber-300" />
                <span>Peek Clue (সহায় লওক)</span>
              </button>

              <button
                type="button"
                onClick={() => initPatternGame()}
                className="px-3.5 py-2 rounded-xl border border-white/20 hover:bg-white/10 text-white text-xs font-bold flex items-center gap-1 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Restart
              </button>
            </div>
          </div>

          {/* Big Tactile Cards Grid */}
          <div className={`grid gap-4 sm:gap-6 max-w-3xl mx-auto ${
            patternDifficulty === 'ultra_gentle' 
              ? 'grid-cols-2 max-w-lg' 
              : patternDifficulty === 'gentle' 
              ? 'grid-cols-2 sm:grid-cols-3' 
              : 'grid-cols-2 sm:grid-cols-4'
          }`}>
            {cards.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => handleCardClick(idx)}
                disabled={card.isFlipped || card.isMatched || isPeeking}
                className={`rounded-3xl border-2 text-center p-4 flex flex-col items-center justify-center transition-all transform duration-300 shadow-lg backdrop-blur-md cursor-pointer ${
                  patternDifficulty === 'ultra_gentle' ? 'h-44 sm:h-52' : 'h-36 sm:h-44'
                } ${
                  card.isMatched
                    ? 'bg-emerald-500/30 border-emerald-400 text-white opacity-95 scale-95'
                    : card.isFlipped
                    ? 'bg-amber-500/30 border-amber-400 text-white rotate-y-180 scale-100 shadow-xl'
                    : 'bg-white/10 hover:bg-white/20 border-white/20 text-white hover:scale-102 hover:border-teal-400/50'
                }`}
              >
                {card.isFlipped || card.isMatched ? (
                  <div className="space-y-2 animate-in zoom-in-75">
                    <span className={`block ${patternDifficulty === 'ultra_gentle' ? 'text-5xl sm:text-6xl' : 'text-4xl sm:text-5xl'}`}>
                      {card.emoji}
                    </span>
                    <span className="text-sm font-bold text-white block leading-tight font-serif">{card.name}</span>
                    <span className="text-xs text-teal-200 font-medium block">{card.nativeName}</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center mx-auto text-teal-200">
                      <Sparkles className="w-6 h-6 text-amber-300" />
                    </div>
                    <span className="text-xs font-bold tracking-wider uppercase text-teal-200">Tap Card</span>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Win Celebration Banner */}
          {isPatternWon && (
            <div className="p-6 rounded-3xl bg-emerald-500/20 border border-emerald-400/40 text-center space-y-4 animate-in fade-in backdrop-blur-md">
              <div className="w-14 h-14 rounded-full bg-emerald-500/30 text-emerald-200 flex items-center justify-center mx-auto text-3xl border border-emerald-400/40">
                🌟
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white font-serif">
                  Wonderful! All Pairs Completed (অসাধাৰণ সাফল্য!)
                </h4>
                <p className="text-sm text-emerald-200 mt-1">
                  Your short-term visual pattern recognition is joyful and sharp today.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => initPatternGame(patternDifficulty)}
                  className="px-6 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow border border-teal-400/40 transition flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" /> Play Again
                </button>
                {patternDifficulty === 'ultra_gentle' && (
                  <button
                    type="button"
                    onClick={() => initPatternGame('gentle')}
                    className="px-6 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow transition"
                  >
                    Try 3 Pairs Next
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveGame('menu')}
                  className="px-6 py-2.5 rounded-2xl border border-white/20 text-white font-bold text-sm hover:bg-white/10 transition"
                >
                  Return to Menu
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* GAME 2 VIEW: 1-TAP OBJECT ASSOCIATION */}
      {/* ======================================================== */}
      {activeGame === 'association' && (
        <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <button
                type="button"
                onClick={() => setActiveGame('menu')}
                className="text-xs text-amber-300 font-bold hover:underline mb-1"
              >
                ← Back to Games Menu
              </button>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif">
                What Belongs Together? ({assocIdx + 1} of {EASY_OBJECT_ASSOCIATIONS.length})
              </h3>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold">
              1-Tap Association
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Theme Card with Image or Icon */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-white/20 bg-slate-950 h-64 sm:h-80 flex flex-col justify-end p-6">
              {currentAssoc.themeImage ? (
                <img
                  src={currentAssoc.themeImage}
                  alt={currentAssoc.themeTitle}
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-7xl opacity-30">
                  {currentAssoc.themeEmoji}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
              <div className="relative z-10 space-y-2">
                <div className="text-3xl">{currentAssoc.themeEmoji}</div>
                <h4 className="text-xl font-bold font-serif text-white">{currentAssoc.themeTitle}</h4>
                <p className="text-xs sm:text-sm text-slate-200">{currentAssoc.themeDescription}</p>
              </div>
            </div>

            {/* Question & 3 Big Option Buttons */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3 bg-white/5 p-4 rounded-2xl border border-white/10">
                <p className="text-base font-bold text-amber-200 font-serif">
                  {currentAssoc.question}
                </p>
                <button
                  type="button"
                  onClick={() => speechService.speak(currentAssoc.question)}
                  className="p-2 rounded-xl bg-teal-600/40 hover:bg-teal-500/60 text-amber-300 transition shrink-0"
                  title="Read question aloud"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                {currentAssoc.options.map((opt, idx) => {
                  const isSelected = selectedAssocOption === idx;
                  let style = 'bg-white/10 border-white/15 hover:border-amber-400/60 hover:bg-white/15 text-white';

                  if (selectedAssocOption !== null) {
                    if (opt.isCorrect) {
                      style = 'bg-emerald-500/30 border-emerald-400 text-white font-bold shadow-lg scale-102';
                    } else if (isSelected) {
                      style = 'bg-rose-500/20 border-rose-400 text-slate-200 opacity-80';
                    } else {
                      style = 'bg-white/5 border-white/10 opacity-50 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectAssocOption(idx)}
                      disabled={selectedAssocOption !== null}
                      className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition flex items-center justify-between backdrop-blur-md cursor-pointer ${style}`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="text-3xl">{opt.emoji}</span>
                        <span className="text-sm sm:text-base font-bold font-serif">{opt.text}</span>
                      </div>
                      {selectedAssocOption !== null && opt.isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback Note & Next Button */}
              {assocFeedback && (
                <div className="p-4 rounded-2xl bg-teal-500/20 border border-teal-400/40 text-xs sm:text-sm text-teal-200 flex items-start gap-2.5 animate-in fade-in backdrop-blur-md">
                  <CheckCircle2 className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                  <span>{assocFeedback}</span>
                </div>
              )}

              {selectedAssocOption !== null && (
                <button
                  type="button"
                  onClick={nextAssocPuzzle}
                  className="w-full py-3.5 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-xl transition flex items-center justify-center gap-2"
                >
                  <span>{assocIdx < EASY_OBJECT_ASSOCIATIONS.length - 1 ? 'Next Question' : 'Finish Activity'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* GAME 3 VIEW: PEACEFUL SOUND & CHIMES HARMONY */}
      {/* ======================================================== */}
      {activeGame === 'chimes' && (
        <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white text-center">
          <div className="flex items-center justify-between pb-4 border-b border-white/10 text-left">
            <div>
              <button
                type="button"
                onClick={() => setActiveGame('menu')}
                className="text-xs text-teal-300 font-bold hover:underline mb-1"
              >
                ← Back to Games Menu
              </button>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif">
                Peaceful Chimes & Melodies
              </h3>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-200 border border-teal-400/30 text-xs font-bold">
              Round {chimeRound} of 3
            </span>
          </div>

          <div className="max-w-xl mx-auto space-y-4">
            <p className="text-sm text-slate-200">
              {isChimePlaying 
                ? "🎵 Listen closely to the gentle chimes as they light up..."
                : "Now tap the bells in the same order you heard:"}
            </p>

            {/* The 4 Chime Bells */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {CALMING_CHIMES.map((chime) => {
                const isLit = activeLitChime === chime.id;
                let activeColor = 'bg-teal-500/20 border-teal-400/40 text-teal-200';
                if (chime.color === 'rose') activeColor = isLit ? 'bg-rose-500 text-white shadow-2xl scale-108 border-rose-300 ring-4 ring-rose-400/50' : 'bg-rose-950/40 border-rose-500/30 text-rose-200';
                if (chime.color === 'amber') activeColor = isLit ? 'bg-amber-400 text-slate-950 shadow-2xl scale-108 border-amber-200 ring-4 ring-amber-400/50' : 'bg-amber-950/40 border-amber-500/30 text-amber-200';
                if (chime.color === 'emerald') activeColor = isLit ? 'bg-emerald-500 text-white shadow-2xl scale-108 border-emerald-300 ring-4 ring-emerald-400/50' : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200';
                if (chime.color === 'teal') activeColor = isLit ? 'bg-teal-400 text-slate-950 shadow-2xl scale-108 border-teal-200 ring-4 ring-teal-400/50' : 'bg-teal-950/40 border-teal-500/30 text-teal-200';

                return (
                  <button
                    key={chime.id}
                    type="button"
                    onClick={() => handleChimeClick(chime)}
                    disabled={isChimePlaying}
                    className={`h-40 rounded-3xl border-2 p-4 flex flex-col items-center justify-center transition-all duration-200 shadow-xl backdrop-blur-md cursor-pointer hover:scale-103 ${activeColor}`}
                  >
                    <span className="text-4xl mb-2">{chime.emoji}</span>
                    <span className="text-sm font-bold font-serif">{chime.name}</span>
                    <span className="text-[11px] opacity-80 mt-0.5">{chime.nativeName}</span>
                  </button>
                );
              })}
            </div>

            {/* Replay Tune Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => playSequenceToUser(chimeSequence)}
                disabled={isChimePlaying}
                className="px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-teal-200 text-xs sm:text-sm font-bold border border-teal-400/30 transition flex items-center justify-center gap-2 mx-auto"
              >
                <RotateCcw className="w-4 h-4 text-amber-300" />
                <span>Listen Again</span>
              </button>
            </div>

            {/* Feedback message */}
            {chimeFeedback && (
              <div className="p-4 rounded-2xl bg-teal-500/20 border border-teal-400/30 text-xs sm:text-sm text-teal-100 animate-in fade-in">
                {chimeFeedback}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* GAME 4 VIEW: FAMILIAR RHYMES & WORD RECALL */}
      {/* ======================================================== */}
      {activeGame === 'rhymes' && (
        <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <button
                type="button"
                onClick={() => setActiveGame('menu')}
                className="text-xs text-purple-300 font-bold hover:underline mb-1"
              >
                ← Back to Games Menu
              </button>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif">
                Familiar Lore & Rhymes ({rhymeIdx + 1} of {EASY_RHYME_PUZZLES.length})
              </h3>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/30 text-xs font-bold">
              {currentRhyme.state}
            </span>
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            {/* Prompt Phrase Box */}
            <div className="p-6 rounded-3xl bg-purple-950/40 border border-purple-400/30 text-center space-y-3 backdrop-blur-md">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">{currentRhyme.title}</span>
              <h4 className="text-2xl sm:text-3xl font-bold font-serif text-white leading-relaxed">
                "{currentRhyme.promptPhrase}"
              </h4>
              <p className="text-xs sm:text-sm text-purple-200 italic">{currentRhyme.missingWordHint}</p>
              <button
                type="button"
                onClick={() => speechService.speak(`${currentRhyme.promptPhrase}. ${currentRhyme.missingWordHint}`)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-amber-300 text-xs font-bold transition border border-white/20"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen Aloud
              </button>
            </div>

            {/* 3 Option Buttons */}
            <div className="space-y-3">
              {currentRhyme.options.map((opt, idx) => {
                const isSelected = selectedRhymeOption === idx;
                let style = 'bg-white/10 border-white/15 hover:border-purple-400 hover:bg-white/15 text-white';

                if (selectedRhymeOption !== null) {
                  if (opt.isCorrect) {
                    style = 'bg-emerald-500/30 border-emerald-400 text-white font-bold shadow-lg';
                  } else if (isSelected) {
                    style = 'bg-rose-500/20 border-rose-400 text-slate-300';
                  } else {
                    style = 'bg-white/5 border-white/10 opacity-50';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectRhymeOption(idx)}
                    disabled={selectedRhymeOption !== null}
                    className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition flex items-center justify-between backdrop-blur-md cursor-pointer ${style}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-3xl">{opt.emoji}</span>
                      <span className="text-base font-bold font-serif">{opt.text}</span>
                    </div>
                    {selectedRhymeOption !== null && opt.isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback and Next */}
            {rhymeFeedback && (
              <div className="p-4 rounded-2xl bg-purple-500/20 border border-purple-400/40 text-xs sm:text-sm text-purple-200 flex items-start gap-2.5 animate-in fade-in">
                <CheckCircle2 className="w-5 h-5 text-purple-300 shrink-0 mt-0.5" />
                <span>{rhymeFeedback}</span>
              </div>
            )}

            {selectedRhymeOption !== null && (
              <button
                type="button"
                onClick={nextRhymePuzzle}
                className="w-full py-3.5 px-6 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-xl transition flex items-center justify-center gap-2"
              >
                <span>{rhymeIdx < EASY_RHYME_PUZZLES.length - 1 ? 'Next Rhyme' : 'Finish Rhymes'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* GAME 5 VIEW: SEQUENCE RECALL */}
      {/* ======================================================== */}
      {activeGame === 'sequence' && (
        <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <button
                type="button"
                onClick={() => setActiveGame('menu')}
                className="text-xs text-teal-300 font-bold hover:underline mb-1 flex items-center gap-1"
              >
                ← Back to Games Menu
              </button>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif">
                {currentPuzzle.title}
              </h3>
              <p className="text-xs text-slate-300">{currentPuzzle.culturalContext}</p>
            </div>
            <button
              type="button"
              onClick={resetSequenceGame}
              className="px-3.5 py-1.5 rounded-xl border border-white/20 hover:bg-white/10 text-white text-xs font-semibold flex items-center gap-1 transition backdrop-blur-md"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Order
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-between text-sm text-white backdrop-blur-md">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-teal-300 shrink-0" />
              <span>Tap the steps in the order you would do them from start to finish:</span>
            </div>
            <button
              type="button"
              onClick={() => speechService.speak(currentPuzzle.culturalContext)}
              className="p-2 rounded-xl hover:bg-white/10 text-teal-300 transition"
              title="Read instructions"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentPuzzle.steps.map((step) => {
              const isSelected = selectedStepsOrder.includes(step.id);
              const selectionIndex = selectedStepsOrder.indexOf(step.id);

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleStepClick(step.id)}
                  className={`p-5 rounded-2xl border text-left transition flex items-start gap-4 backdrop-blur-md cursor-pointer ${
                    isSelected
                      ? 'bg-teal-500/30 border-teal-400 text-white shadow-lg'
                      : 'bg-white/10 border-white/15 hover:border-white/30 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm ${
                    isSelected ? 'bg-teal-500 text-white shadow' : 'bg-white/10 text-slate-300'
                  }`}>
                    {isSelected ? selectionIndex + 1 : '•'}
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold leading-snug text-white">{step.text}</p>
                    <p className="text-xs text-teal-200 italic">"{step.audioHelp}"</p>
                  </div>
                </button>
              );
            })}
          </div>

          {isSequenceCorrect === true && (
            <div className="p-6 rounded-3xl bg-emerald-500/20 border border-emerald-400/40 text-center space-y-3 animate-in fade-in backdrop-blur-md">
              <div className="w-12 h-12 rounded-full bg-emerald-500/30 text-emerald-200 flex items-center justify-center mx-auto text-xl border border-emerald-400/40">
                ☕
              </div>
              <h4 className="text-lg font-bold text-white">
                Perfect Routine Recall!
              </h4>
              <p className="text-xs text-emerald-200 max-w-md mx-auto">
                You successfully ordered the entire morning tea ritual. This confirms healthy executive function and routine comfort.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCurrentSeqPuzzleIdx((currentSeqPuzzleIdx + 1) % DAILY_SEQUENCE_PUZZLES.length);
                  resetSequenceGame();
                }}
                className="px-6 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow border border-teal-400/40 transition"
              >
                Try Next Routine
              </button>
            </div>
          )}

          {isSequenceCorrect === false && (
            <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-center space-y-2 animate-in fade-in backdrop-blur-md">
              <p className="text-sm font-bold text-amber-200">
                Almost there! Let's re-arrange from the very first step.
              </p>
              <button
                type="button"
                onClick={resetSequenceGame}
                className="px-4 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition border border-amber-400/40"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* GAME 6 VIEW: WAYFINDING & LANDMARK RECALL */}
      {/* ======================================================== */}
      {activeGame === 'wayfinding' && (
        <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <button
                type="button"
                onClick={() => setActiveGame('menu')}
                className="text-xs text-teal-300 font-bold hover:underline mb-1"
              >
                ← Back to Games Menu
              </button>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif">
                North East Landmark Recall ({wayfindingIdx + 1} of {WAYFINDING_QUESTIONS.length})
              </h3>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 text-xs font-bold backdrop-blur-md">
              {currentWayfinding.city}, {currentWayfinding.state}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-white/20 h-64 sm:h-72 backdrop-blur-md">
              <img
                src={currentWayfinding.landmarkImage}
                alt={currentWayfinding.city}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex items-end p-4 text-white">
                <p className="text-xs font-medium leading-snug">{currentWayfinding.scenario}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-base sm:text-lg font-bold text-white font-serif">
                  {currentWayfinding.question}
                </h4>
                <button
                  type="button"
                  onClick={() => speechService.speak(currentWayfinding.question)}
                  className="p-2 rounded-xl hover:bg-white/10 text-teal-300 transition shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5">
                {currentWayfinding.options.map((opt, idx) => {
                  const isChosen = selectedOptionIdx === idx;
                  let btnStyle = 'bg-white/10 border-white/15 hover:border-teal-400 text-slate-100 hover:bg-white/15';

                  if (selectedOptionIdx !== null) {
                    if (opt.isCorrect) {
                      btnStyle = 'bg-emerald-500/30 border-emerald-400 text-white font-bold';
                    } else if (isChosen) {
                      btnStyle = 'bg-rose-500/30 border-rose-400 text-white';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectWayfindingOption(idx)}
                      disabled={selectedOptionIdx !== null}
                      className={`w-full p-4 rounded-2xl border text-left text-sm transition flex items-center justify-between backdrop-blur-md ${btnStyle}`}
                    >
                      <span>{opt.text}</span>
                      {selectedOptionIdx !== null && opt.isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOptionIdx !== null && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={nextWayfinding}
                    className="w-full py-3 px-6 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow-lg border border-teal-400/40 transition flex items-center justify-center gap-2 backdrop-blur-md"
                  >
                    <span>{wayfindingIdx < WAYFINDING_QUESTIONS.length - 1 ? 'Next Question' : 'Complete Exercise'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
