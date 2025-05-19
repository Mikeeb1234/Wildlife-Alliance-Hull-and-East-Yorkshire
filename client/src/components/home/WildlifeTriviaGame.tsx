import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TriviaQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  imageUrl?: string;
}

const triviaQuestions: TriviaQuestion[] = [
  {
    id: 1,
    question: "How many spines does an average hedgehog have?",
    options: ["500-1,000", "2,000-3,000", "5,000-7,000", "10,000-15,000"],
    correctAnswer: 2,
    explanation: "The average hedgehog has between 5,000 and 7,000 spines on its back. Each spine can last about a year before it falls out and is replaced.",
    imageUrl: "/assets/image_1747660440279.png"
  },
  {
    id: 2,
    question: "When threatened, how long can a fox play dead?",
    options: ["A few seconds", "Up to 5 minutes", "Up to 2 hours", "Foxes don't play dead"],
    correctAnswer: 1,
    explanation: "Foxes can play dead (known as 'playing possum') for up to 5 minutes when they feel threatened, to trick predators into thinking they're no longer a threat.",
    imageUrl: "/assets/image_1747657303916.png"
  },
  {
    id: 3,
    question: "What is a baby owl called?",
    options: ["Chick", "Owlet", "Fledgling", "Cub"],
    correctAnswer: 1,
    explanation: "A baby owl is called an owlet. They are typically born with white fluffy down feathers which are gradually replaced by adult plumage.",
    imageUrl: "/assets/image_1747657276539.png" 
  },
  {
    id: 4,
    question: "How far can a deer jump?",
    options: ["Up to 3 feet", "Up to 6 feet", "Up to 10 feet", "Up to 30 feet"],
    correctAnswer: 2,
    explanation: "Deer can jump up to 10 feet high and 30 feet forward in a single bound. This incredible jumping ability helps them escape predators and navigate through forests.",
    imageUrl: "/assets/image_1747660377748.png"
  },
  {
    id: 5,
    question: "What percentage of British gardens have recorded hedgehog sightings?",
    options: ["Less than 20%", "About 30%", "About 50%", "Over 70%"],
    correctAnswer: 0,
    explanation: "Less than 20% of British gardens have recorded hedgehog sightings in recent surveys. Hedgehog populations have declined by up to 30% in urban areas and 50% in rural areas since 2000.",
    imageUrl: "/assets/image_1747660440279.png"
  }
];

const WildlifeTriviaGame = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const startGame = () => {
    setGameStarted(true);
    setGameFinished(false);
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  const handleOptionClick = (optionIndex: number) => {
    if (isAnswerRevealed) return;
    
    setSelectedAnswer(optionIndex);
    setIsAnswerRevealed(true);
    
    const currentQuestion = triviaQuestions[currentQuestionIndex!];
    
    if (optionIndex === currentQuestion.correctAnswer) {
      setScore(prevScore => prevScore + 1);
    }
  };

  const goToNextQuestion = () => {
    setIsAnimating(true);
    setTimeout(() => {
      if (currentQuestionIndex! < triviaQuestions.length - 1) {
        setCurrentQuestionIndex(prevIndex => prevIndex! + 1);
        setSelectedAnswer(null);
        setIsAnswerRevealed(false);
      } else {
        setGameFinished(true);
      }
      setIsAnimating(false);
    }, 500);
  };

  const currentQuestion = currentQuestionIndex !== null ? triviaQuestions[currentQuestionIndex] : null;

  return (
    <section className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Wildlife Trivia</h2>
          <p className="max-w-3xl mx-auto text-lg text-neutral-700">
            Test your knowledge about British wildlife and learn fascinating facts along the way!
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
          {!gameStarted && !gameFinished && (
            <div className="text-center py-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-primary">Ready to Test Your Wildlife Knowledge?</h3>
                <p className="mb-6 text-neutral-700">
                  This fun trivia game will test what you know about local wildlife while teaching you fascinating facts!
                </p>
                <motion.button
                  onClick={startGame}
                  className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-semibold transition duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Quiz
                </motion.button>
              </motion.div>
            </div>
          )}

          {gameStarted && !gameFinished && currentQuestion && (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestionIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="py-4"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {currentQuestion.imageUrl && (
                    <div className="md:w-1/3">
                      <motion.img
                        src={currentQuestion.imageUrl}
                        alt="Wildlife trivia"
                        className="w-full h-64 object-cover rounded-lg shadow-md"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      />
                    </div>
                  )}

                  <div className={`${currentQuestion.imageUrl ? 'md:w-2/3' : 'w-full'}`}>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-medium text-neutral-500">
                        Question {currentQuestionIndex + 1} of {triviaQuestions.length}
                      </span>
                      <span className="text-sm font-medium text-primary">
                        Score: {score}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-6 text-primary">
                      {currentQuestion.question}
                    </h3>

                    <div className="space-y-3">
                      {currentQuestion.options.map((option, index) => (
                        <motion.button
                          key={index}
                          onClick={() => handleOptionClick(index)}
                          className={`w-full text-left p-4 rounded-lg border transition duration-300 ${
                            isAnswerRevealed 
                              ? index === currentQuestion.correctAnswer
                                ? 'bg-green-100 border-green-500'
                                : index === selectedAnswer
                                  ? 'bg-red-100 border-red-500'
                                  : 'bg-white border-neutral-200'
                              : 'bg-white border-neutral-200 hover:border-primary'
                          }`}
                          disabled={isAnswerRevealed}
                          whileHover={!isAnswerRevealed ? { scale: 1.02 } : {}}
                          whileTap={!isAnswerRevealed ? { scale: 0.98 } : {}}
                        >
                          {option}
                        </motion.button>
                      ))}
                    </div>

                    {isAnswerRevealed && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200"
                      >
                        <p className="text-neutral-800">
                          <span className="font-bold">Did you know?</span> {currentQuestion.explanation}
                        </p>
                        <motion.button
                          onClick={goToNextQuestion}
                          className="mt-4 bg-primary hover:bg-primary/90 text-white py-2 px-6 rounded-full font-medium text-sm transition duration-300"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          disabled={isAnimating}
                        >
                          {currentQuestionIndex === triviaQuestions.length - 1 ? 'See Results' : 'Next Question'}
                        </motion.button>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {gameFinished && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center py-8"
            >
              <h3 className="text-2xl font-bold mb-4 text-primary">Quiz Complete!</h3>
              <p className="text-lg mb-2">Your score:</p>
              <div className="text-4xl font-bold mb-6 text-primary">
                {score} / {triviaQuestions.length}
              </div>
              <p className="mb-6 text-neutral-700">
                {score === triviaQuestions.length 
                  ? "Amazing! You're a wildlife expert!"
                  : score >= Math.floor(triviaQuestions.length * 0.7)
                    ? "Great job! You know your wildlife facts well!"
                    : score >= Math.floor(triviaQuestions.length * 0.5)
                      ? "Good effort! You've learned some interesting wildlife facts."
                      : "Thanks for playing! There's always more to learn about our amazing wildlife."
                }
              </p>
              <motion.button
                onClick={startGame}
                className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-semibold transition duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Play Again
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default WildlifeTriviaGame;