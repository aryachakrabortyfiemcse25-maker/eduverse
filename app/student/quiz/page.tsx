'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import styles from './quiz.module.css'
import { getQuestionsBySubject, type Question } from './questions'

interface LeaderboardEntry {
  rank: number
  name: string
  score: number
  time: number
  date: string
}

export default function QuizPage() {
  const router = useRouter()
  const [gameState, setGameState] = useState<'start' | 'selectSubject' | 'playing' | 'finished'>('start')
  const [selectedSubject, setSelectedSubject] = useState<string>('')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [startTime, setStartTime] = useState<number>(0)
  const [endTime, setEndTime] = useState<number>(0)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [playerName, setPlayerName] = useState('')
  const [showNameInput, setShowNameInput] = useState(true)
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([])
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false)

  const subjects = [
    { name: 'Mathematics', icon: '🔢', color: '#3b82f6' },
    { name: 'Physics', icon: '⚛️', color: '#8b5cf6' },
    { name: 'Chemistry', icon: '🧪', color: '#10b981' },
    { name: 'Biology', icon: '🧬', color: '#f59e0b' },
    { name: 'Computer Science', icon: '💻', color: '#06b6d4' },
    { name: 'History', icon: '📜', color: '#ef4444' },
    { name: 'Geography', icon: '🌍', color: '#14b8a6' },
    { name: 'Literature', icon: '📚', color: '#ec4899' },
  ]

  useEffect(() => {
    // Load leaderboard from localStorage
    const saved = localStorage.getItem('quiz_leaderboard')
    if (saved) {
      setLeaderboard(JSON.parse(saved))
    }
  }, [])

  const startQuiz = () => {
    if (!playerName.trim()) {
      alert('Please enter your name to start the quiz!')
      return
    }
    setShowNameInput(false)
    setGameState('selectSubject')
  }

  const generateQuizQuestions = async (subject: string) => {
    setIsLoadingQuestions(true)
    setSelectedSubject(subject)
    
    // Get questions from the questions file
    const questionsFromFile = getQuestionsBySubject(subject)
    
    if (questionsFromFile.length >= 10) {
      // Use questions from file
      setQuizQuestions(questionsFromFile)
      setGameState('playing')
      setCurrentQuestion(0)
      setScore(0)
      setAnswers([])
      setStartTime(Date.now())
      setSelectedAnswer(null)
      setIsLoadingQuestions(false)
      return
    }
    
    // If not enough questions in file, generate with AI
    try {
      const geminiApiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || 'AIzaSyAhXoUUyorHo_sjQjsHUiQO7wI8_LsEj2I'
      
      const prompt = `Generate 10 multiple choice quiz questions about ${subject} for high school/college level students. Format each question EXACTLY as follows:

Q1: [Question text]
A) [Option A]
B) [Option B]
C) [Option C]
D) [Option D]
Correct: [A/B/C/D]

Make sure questions are educational, clear, and challenging. Cover different topics within ${subject}.`

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${geminiApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      })

      if (!response.ok) throw new Error('Failed to generate questions')

      const data = await response.json()
      const generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text || ''
      
      // Parse questions
      const questionBlocks = generatedText.split(/Q\d+:/).filter(Boolean)
      const parsedQuestions: Question[] = []

      questionBlocks.forEach((block: string, index: number) => {
        const lines = block.trim().split('\n').filter((line: string) => line.trim())
        if (lines.length < 6) return

        const questionText = lines[0].trim()
        const options = lines.slice(1, 5).map((line: string) => line.replace(/^[A-D]\)\s*/, '').trim())
        const correctLine = lines.find((line: string) => line.toLowerCase().includes('correct:'))
        const correctLetter = correctLine?.match(/[A-D]/i)?.[0]?.toUpperCase()
        const correctIndex = correctLetter ? correctLetter.charCodeAt(0) - 65 : 0

        if (questionText && options.length === 4) {
          parsedQuestions.push({
            id: index + 1,
            question: questionText,
            options: options,
            correctAnswer: correctIndex,
            category: subject
          })
        }
      })

      if (parsedQuestions.length >= 5) {
        setQuizQuestions(parsedQuestions.slice(0, 10))
        setGameState('playing')
        setCurrentQuestion(0)
        setScore(0)
        setAnswers([])
        setStartTime(Date.now())
        setSelectedAnswer(null)
      } else {
        throw new Error('Could not parse enough questions')
      }
    } catch (error) {
      console.error('Error generating questions:', error)
      alert('Failed to load quiz questions. Please try another subject.')
      setGameState('selectSubject')
    } finally {
      setIsLoadingQuestions(false)
    }
  }

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return
    
    setSelectedAnswer(answerIndex)
    const isCorrect = answerIndex === quizQuestions[currentQuestion].correctAnswer
    setAnswers([...answers, isCorrect])
    if (isCorrect) {
      setScore(score + 1)
    }

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
      } else {
        finishQuiz(isCorrect ? score + 1 : score)
      }
    }, 1500)
  }

  const finishQuiz = (finalScore: number) => {
    const endT = Date.now()
    setEndTime(endT)
    const timeTaken = Math.floor((endT - startTime) / 1000)

    const newEntry: LeaderboardEntry = {
      rank: 0,
      name: playerName,
      score: finalScore,
      time: timeTaken,
      date: new Date().toLocaleDateString()
    }

    const updatedLeaderboard = [...leaderboard, newEntry]
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score
        return a.time - b.time
      })
      .map((entry, index) => ({ ...entry, rank: index + 1 }))
      .slice(0, 20)

    setLeaderboard(updatedLeaderboard)
    localStorage.setItem('quiz_leaderboard', JSON.stringify(updatedLeaderboard))
    setGameState('finished')
  }

  const resetQuiz = () => {
    setGameState('start')
    setCurrentQuestion(0)
    setScore(0)
    setAnswers([])
    setSelectedAnswer(null)
    setShowNameInput(true)
    setPlayerName('')
  }

  const getOptionClass = (index: number) => {
    if (selectedAnswer === null) return styles.option
    if (index === quizQuestions[currentQuestion].correctAnswer) {
      return `${styles.option} ${styles.correct}`
    }
    if (index === selectedAnswer) {
      return `${styles.option} ${styles.wrong}`
    }
    return `${styles.option} ${styles.disabled}`
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button onClick={() => router.back()} className={styles.backBtn}>← Back</button>
        <h1>🎯 Daily Quiz Challenge</h1>
      </header>

      {gameState === 'start' && (
        <div className={styles.startScreen}>
          <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Welcome to Quiz Arena!</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
              Test your knowledge with AI-generated questions. Answer 10 questions as quickly and accurately as possible!
            </p>
            
            {showNameInput && (
              <div style={{ marginBottom: '2rem' }}>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Enter your name"
                  className={styles.nameInput}
                  onKeyPress={(e) => e.key === 'Enter' && startQuiz()}
                  autoFocus
                />
              </div>
            )}

            <button onClick={startQuiz} className={styles.startQuizBtn}>
              Start Quiz
            </button>

            <div className={styles.rules}>
              <h3>Rules:</h3>
              <ul>
                <li>Choose your subject and get AI-generated questions</li>
                <li>10 questions per quiz</li>
                <li>Each correct answer = 1 point</li>
                <li>Faster completion time = higher ranking</li>
                <li>Compete on the global leaderboard!</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {gameState === 'selectSubject' && (
        <div className={styles.startScreen}>
          <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Choose Your Subject</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
              Select a subject to generate your personalized quiz
            </p>

            {isLoadingQuestions ? (
              <div style={{ padding: '3rem' }}>
                <div style={{
                  display: 'inline-block',
                  width: '50px',
                  height: '50px',
                  border: '5px solid rgba(190, 39, 245, 0.3)',
                  borderTop: '5px solid var(--primary)',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                <p style={{ marginTop: '1rem', color: 'var(--muted)' }}>
                  Generating quiz questions with AI...
                </p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1rem',
                marginTop: '2rem'
              }}>
                {subjects.map((subject) => (
                  <button
                    key={subject.name}
                    onClick={() => generateQuizQuestions(subject.name)}
                    className={styles.subjectCard}
                    style={{
                      background: `linear-gradient(135deg, ${subject.color}22, ${subject.color}11)`,
                      border: `2px solid ${subject.color}44`,
                      padding: '2rem 1rem',
                      borderRadius: '16px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      textAlign: 'center'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)'
                      e.currentTarget.style.borderColor = subject.color
                      e.currentTarget.style.boxShadow = `0 10px 30px ${subject.color}44`
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.borderColor = `${subject.color}44`
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{subject.icon}</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text)' }}>
                      {subject.name}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {gameState === 'playing' && quizQuestions.length > 0 && (
        <div className={styles.gameScreen}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }} />
          </div>

          <div className={styles.questionCard}>
            <div className={styles.questionHeader}>
              <span className={styles.badge}>{quizQuestions[currentQuestion].category}</span>
              <span className={styles.questionNumber}>
                Question {currentQuestion + 1} of {quizQuestions.length}
              </span>
            </div>

            <h2 className={styles.question}>{quizQuestions[currentQuestion].question}</h2>

            <div className={styles.options}>
              {quizQuestions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  className={getOptionClass(index)}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                >
                  <span className={styles.optionLetter}>{String.fromCharCode(65 + index)}</span>
                  <span className={styles.optionText}>{option}</span>
                  {selectedAnswer !== null && index === quizQuestions[currentQuestion].correctAnswer && (
                    <span className={styles.checkmark}>✓</span>
                  )}
                  {selectedAnswer === index && index !== quizQuestions[currentQuestion].correctAnswer && (
                    <span className={styles.crossmark}>✕</span>
                  )}
                </button>
              ))}
            </div>

            <div className={styles.scoreDisplay}>
              Score: <strong>{score}</strong> / {currentQuestion + (selectedAnswer !== null ? 1 : 0)}
            </div>
          </div>
        </div>
      )}

      {gameState === 'finished' && (
        <div className={styles.resultsScreen}>
          <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className={styles.resultsHeader}>
              <h2>🎉 Quiz Complete!</h2>
              <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>Here's how you performed, {playerName}</p>
            </div>

            <div className={styles.resultsGrid}>
              <div className={styles.resultCard}>
                <div className={styles.resultLabel}>Your Score</div>
                <div className={styles.resultValue} style={{ color: score >= 7 ? '#10b981' : score >= 5 ? '#f59e0b' : '#ef4444' }}>
                  {score}/{quizQuestions.length}
                </div>
                <div className={styles.resultPercent}>{Math.round((score / quizQuestions.length) * 100)}%</div>
              </div>

              <div className={styles.resultCard}>
                <div className={styles.resultLabel}>Time Taken</div>
                <div className={styles.resultValue} style={{ color: 'var(--primary)' }}>
                  {Math.floor((endTime - startTime) / 1000)}s
                </div>
                <div className={styles.resultPercent}>
                  {(Math.floor((endTime - startTime) / 1000) / quizQuestions.length).toFixed(1)}s per question
                </div>
              </div>

              <div className={styles.resultCard}>
                <div className={styles.resultLabel}>Your Rank</div>
                <div className={styles.resultValue} style={{ color: '#BE27F5' }}>
                  #{leaderboard.find(e => e.name === playerName && e.score === score)?.rank || '?'}
                </div>
                <div className={styles.resultPercent}>out of {leaderboard.length} players</div>
              </div>
            </div>

            <button onClick={resetQuiz} className="btn-primary" style={{ marginTop: '2rem', width: '100%' }}>
              Play Again
            </button>
          </div>

          <div className="glass-card" style={{ maxWidth: '800px', margin: '2rem auto 0' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>🏆 Global Leaderboard</h3>
            
            {leaderboard.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--muted)', padding: '2rem' }}>
                No entries yet. Be the first to complete the quiz!
              </p>
            ) : (
              <div className={styles.leaderboard}>
                <div className={styles.leaderboardHeader}>
                  <div>Rank</div>
                  <div>Player</div>
                  <div>Score</div>
                  <div>Time</div>
                  <div>Date</div>
                </div>
                {leaderboard.map((entry) => (
                  <div 
                    key={`${entry.name}-${entry.score}-${entry.time}`}
                    className={`${styles.leaderboardRow} ${entry.name === playerName && entry.score === score ? styles.highlight : ''}`}
                  >
                    <div className={styles.rankCell}>
                      {entry.rank === 1 && '🥇'}
                      {entry.rank === 2 && '🥈'}
                      {entry.rank === 3 && '🥉'}
                      {entry.rank > 3 && `#${entry.rank}`}
                    </div>
                    <div className={styles.nameCell}>{entry.name}</div>
                    <div className={styles.scoreCell}>{entry.score}/10</div>
                    <div className={styles.timeCell}>{entry.time}s</div>
                    <div className={styles.dateCell}>{entry.date}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
