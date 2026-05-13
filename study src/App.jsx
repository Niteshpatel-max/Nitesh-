
import { useState } from 'react';

export default function KannadaLearningAppIdea() { const [currentStage, setCurrentStage] = useState(0); const [score, setScore] = useState(120); const [streak, setStreak] = useState(7); const [selectedLetter, setSelectedLetter] = useState(''); const [message, setMessage] = useState('Drag the correct letter into the blank space.'); const stages = [ { title: 'Stage 1 — Letter Recognition', desc: 'Learn Kannada letters using Japanese-style spaced repetition and visual memory techniques.', }, { title: 'Stage 2 — Kagunita Mastery', desc: 'Interactive Kagunita combinations with sound repetition and tracing practice.', }, { title: 'Stage 3 — Word Reading', desc: 'Slow reading practice using animated syllable breaking and audio guidance.', }, { title: 'Stage 4 — Reading Speed Upgrade', desc: 'Timed reading games, comprehension and writing confidence training.', }, ];

const letters = [ { symbol: 'ಅ', sound: 'a', word: 'ಅಮ್ಮ' }, { symbol: 'ಆ', sound: 'aa', word: 'ಆನೆ' }, { symbol: 'ಇ', sound: 'i', word: 'ಇಲಿ' }, { symbol: 'ಕ', sound: 'ka', word: 'ಕಮಲ' }, ];

const dragGame = { question: 'ಕ _ ್ನಡ', answer: 'ನ್', options: ['ನ್', 'ಮ', 'ತ'], };

const handleLetterClick = (letter) => { setSelectedLetter(letter);

if (letter === dragGame.answer) {
setMessage('Correct! Great job 🎉');
setScore(score + 10);
} else {
setMessage('Wrong answer. Try again.');
}

};

const games = [ 'Drag and drop missing Kannada letters', 'Hear sound and select correct letter', 'Memory card matching game', 'Fast reading challenge', 'Handwriting tracing game', 'Word builder puzzle', 'Exam question challenge mode', ];

return ( <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-green-100 p-6"> <div className="max-w-6xl mx-auto"> <div className="bg-white rounded-[32px] shadow-2xl p-8 mb-8 border border-indigo-100"> <h1 className="text-5xl font-bold text-center mb-4"> Kannada Learning AI App </h1>

<p className="text-center text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">  
        A modern Kannada learning app specially designed for weak Kannada students in Karnataka State Board.  
        Learn letters, Kagunita, reading and writing using fun Japanese-style learning systems, games and AI.  
      </p>  
    </div>  <div className="grid md:grid-cols-3 gap-6 mb-10">  
  <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-3xl p-6 shadow-xl">  
    <div className="text-5xl mb-3">🔥</div>  
    <h3 className="text-2xl font-bold">Daily Streak</h3>  
    <p className="text-4xl font-bold mt-3">{streak} Days</p>  
  </div>  

  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-3xl p-6 shadow-xl">  
    <div className="text-5xl mb-3">⭐</div>  
    <h3 className="text-2xl font-bold">Learning Score</h3>  
    <p className="text-4xl font-bold mt-3">{score}</p>  
  </div>  

  <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-3xl p-6 shadow-xl">  
    <div className="text-5xl mb-3">📚</div>  
    <h3 className="text-2xl font-bold">Current Stage</h3>  
    <p className="text-2xl font-bold mt-3">{stages[currentStage].title}</p>  
  </div>  
</div>  

<div className="bg-white rounded-[28px] shadow-xl p-8 mb-10">  
  <h2 className="text-4xl font-bold mb-8 text-center">Japanese Style Letter Learning</h2>  

  <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">  
    {letters.map((letter, index) => (  
      <div  
        key={index}  
        className="bg-gradient-to-br from-indigo-100 to-green-100 rounded-3xl p-6 text-center shadow-lg hover:scale-105 transition"  
      >  
        <div className="text-7xl font-bold mb-4">{letter.symbol}</div>  
        <div className="text-2xl mb-2">Sound: {letter.sound}</div>  
        <div className="text-3xl text-green-700 font-semibold">{letter.word}</div>  
      </div>  
    ))}  
  </div>  
</div>  

<div className="grid lg:grid-cols-2 gap-8 mb-10">  
  <div className="bg-white rounded-[28px] shadow-xl p-8">  
    <h2 className="text-3xl font-bold mb-6">Core Learning System</h2>  

    <div className="space-y-5">  
      <div className="border rounded-2xl p-5 hover:shadow-lg transition">  
        <h3 className="text-2xl font-semibold mb-2">Japanese Learning Method</h3>  
        <p className="text-lg text-gray-700">  
          Uses repetition, recognition patterns, sound association and visual memory techniques inspired by Japanese language learning systems.  
        </p>  
      </div>  

      <div className="border rounded-2xl p-5 hover:shadow-lg transition">  
        <h3 className="text-2xl font-semibold mb-2">AI Reading Assistant</h3>  
        <p className="text-lg text-gray-700">  
          AI listens to pronunciation, checks mistakes and helps improve Kannada reading speed.  
        </p>  
      </div>  

      <div className="border rounded-2xl p-5 hover:shadow-lg transition">  
        <h3 className="text-2xl font-semibold mb-2">Board Exam Mode</h3>  
        <p className="text-lg text-gray-700">  
          Chapter-wise important questions, answer patterns and writing practice for Karnataka board exams.  
        </p>  
      </div>  
    </div>  
  </div>  

  <div className="bg-white rounded-[28px] shadow-xl p-8">  
    <h2 className="text-3xl font-bold mb-6">Learning Stages</h2>  

    <div className="space-y-5">  
      {stages.map((stage, index) => (  
        <div  
          key={index}  
          className="bg-gradient-to-r from-indigo-50 to-green-50 rounded-2xl p-5 border"  
        >  
          <h3 className="text-2xl font-bold mb-2">{stage.title}</h3>  
          <p className="text-lg text-gray-700">{stage.desc}</p>  
        </div>  
      ))}  
    </div>  
  </div>  
</div>  

<div className="bg-white rounded-[28px] shadow-xl p-8 mb-10">  
  <h2 className="text-4xl font-bold mb-8 text-center">Game Based Learning</h2>  

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">  
    {games.map((game, index) => (  
      <div  
        key={index}  
        className="rounded-3xl bg-gradient-to-br from-yellow-100 to-orange-100 p-6 shadow-lg hover:scale-105 transition"  
      >  
        <div className="text-5xl mb-4">🎮</div>  
        <h3 className="text-2xl font-semibold leading-snug">{game}</h3>  
      </div>  
    ))}  
  </div>  
</div>  

<div className="grid lg:grid-cols-2 gap-8 mb-10">  
  <div className="bg-white rounded-[28px] shadow-xl p-8">  
    <h2 className="text-3xl font-bold mb-6">Drag & Drop Letter Game</h2>  

    <div className="bg-gray-100 rounded-3xl p-6 mb-6 text-center">  
      <div className="text-5xl font-bold mb-4">{dragGame.question}</div>  
      <p className="text-xl text-gray-700">  
        Fill the missing letters by dragging them into the correct position.  
      </p>  
    </div>  

    <div className="flex gap-4 flex-wrap justify-center mb-6">  
      {dragGame.options.map((option, index) => (  
        <button  
          key={index}  
          onClick={() => handleLetterClick(option)}  
          className="bg-indigo-200 hover:bg-indigo-300 px-6 py-4 rounded-2xl text-3xl font-bold transition"  
        >  
          {option}  
        </button>  
      ))}  
    </div>  

    <div className="bg-green-100 rounded-2xl p-4 text-center text-xl font-semibold">  
      {message}  
    </div>  
  </div>  
  </div>  

  <div className="bg-white rounded-[28px] shadow-xl p-8">  
    <h2 className="text-3xl font-bold mb-6">Student Report Card</h2>  

    <div className="space-y-5">  
      <div>  
        <div className="flex justify-between mb-2 text-lg">  
          <span>Letter Recognition</span>  
          <span>82%</span>  
        </div>  
        <div className="w-full bg-gray-200 rounded-full h-4">  
          <div className="bg-green-500 h-4 rounded-full w-[82%]"></div>  
        </div>  
      </div>  

      <div>  
        <div className="flex justify-between mb-2 text-lg">  
          <span>Kagunita</span>  
          <span>63%</span>  
        </div>  
        <div className="w-full bg-gray-200 rounded-full h-4">  
          <div className="bg-indigo-500 h-4 rounded-full w-[63%]"></div>  
        </div>  
      </div>  

      <div>  
        <div className="flex justify-between mb-2 text-lg">  
          <span>Reading Speed</span>  
          <span>44%</span>  
        </div>  
        <div className="w-full bg-gray-200 rounded-full h-4">  
          <div className="bg-orange-500 h-4 rounded-full w-[44%]"></div>  
        </div>  
      </div>  
    </div>  

    <div className="mt-8 bg-green-100 rounded-2xl p-5 text-lg">  
      AI Suggestion: Practice Kagunita games for 15 minutes daily to improve reading speed.  
    </div>  
  </div>  
</div>  

<div className="bg-gradient-to-r from-indigo-600 to-green-500 text-white rounded-[32px] shadow-2xl p-10 text-center">  
  <h2 className="text-4xl font-bold mb-5">Future Features</h2>  

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-lg">  
    <div className="bg-white/10 rounded-2xl p-5">AI Teacher Chatbot</div>  
    <div className="bg-white/10 rounded-2xl p-5">Voice Pronunciation Check</div>  
    <div className="bg-white/10 rounded-2xl p-5">Board Exam Writing Mode</div>  
    <div className="bg-white/10 rounded-2xl p-5">Chapter-wise Important Questions</div>  
  </div>  
</div>

  </div>  
</div>  ); }