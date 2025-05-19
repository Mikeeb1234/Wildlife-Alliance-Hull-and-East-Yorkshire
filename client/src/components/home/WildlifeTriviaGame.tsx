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

const allTriviaQuestions: TriviaQuestion[] = [
  // Set 1 - Original questions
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
  },
  
  // Set 2 - Additional questions
  {
    id: 6,
    question: "Which of these animals is NOT native to the UK?",
    options: ["Red squirrel", "Beaver", "Wolf", "Pine marten"],
    correctAnswer: 2,
    explanation: "Wolves were once native to the UK but were hunted to extinction by the 18th century. Red squirrels, beavers (reintroduced), and pine martens are all native species found in parts of the UK today.",
    imageUrl: "/assets/image_1747657303916.png"
  },
  {
    id: 7,
    question: "How long can a hedgehog hibernate for?",
    options: ["2-3 weeks", "1-2 months", "3-4 months", "Up to 6 months"],
    correctAnswer: 2,
    explanation: "Hedgehogs typically hibernate for 3-4 months, usually from November to mid-March. During this time, their body temperature drops and their heart rate slows significantly to conserve energy.",
    imageUrl: "/assets/image_1747660440279.png"
  },
  {
    id: 8,
    question: "What is the most common bird of prey in the UK?",
    options: ["Kestrel", "Buzzard", "Sparrowhawk", "Red Kite"],
    correctAnswer: 1,
    explanation: "The buzzard is now the most common bird of prey in the UK. Their population has recovered significantly since the 1950s and 1960s when they faced serious declines due to pesticides and persecution.",
    imageUrl: "/assets/image_1747657276539.png"
  },
  {
    id: 9,
    question: "How many species of bat are found in the UK?",
    options: ["5", "11", "18", "24"],
    correctAnswer: 2,
    explanation: "There are 18 species of bat found in the UK, making up almost a quarter of all UK mammal species. All bats in the UK are protected by law as their numbers have declined dramatically.",
    imageUrl: "/assets/image_1747660440279.png"
  },
  {
    id: 10,
    question: "Which of these is a serious threat to hedgehogs in the UK?",
    options: ["Garden pesticides", "Habitat fragmentation", "Traffic collisions", "All of the above"],
    correctAnswer: 3,
    explanation: "All of these factors contribute to hedgehog decline. Pesticides reduce food sources, habitat fragmentation limits movement, and road traffic causes significant mortality.",
    imageUrl: "/assets/image_1747660440279.png"
  },
  
  // Set 3 - More additional questions
  {
    id: 11,
    question: "Which animal is known as the 'gardener's friend'?",
    options: ["Rabbit", "Hedgehog", "Fox", "Badger"],
    correctAnswer: 1,
    explanation: "Hedgehogs are often called the 'gardener's friend' because they eat many garden pests such as slugs, snails, and insects, providing natural pest control.",
    imageUrl: "/assets/image_1747660440279.png"
  },
  {
    id: 12,
    question: "What is the UK's smallest bird?",
    options: ["Wren", "Robin", "Goldcrest", "Blue Tit"],
    correctAnswer: 2,
    explanation: "The goldcrest is the UK's smallest bird, weighing only about 5-6 grams (less than a 20p coin). Despite its tiny size, it can survive harsh winter conditions.",
    imageUrl: "/assets/image_1747657276539.png"
  },
  {
    id: 13,
    question: "How long can a fox live in the wild?",
    options: ["1-2 years", "3-4 years", "5-7 years", "10-12 years"],
    correctAnswer: 1,
    explanation: "In the wild, foxes typically live for 3-4 years, although some may reach 7 years. In captivity, with proper care, they can live up to 14 years.",
    imageUrl: "/assets/image_1747657303916.png"
  },
  {
    id: 14,
    question: "Which deer species is the only one native to the UK?",
    options: ["Fallow deer", "Muntjac deer", "Red deer", "Roe deer"],
    correctAnswer: 2,
    explanation: "Red deer are native to the UK and are Britain's largest land mammal. Roe deer are also native, but fallow deer were introduced by the Normans and muntjac were introduced in the 20th century.",
    imageUrl: "/assets/image_1747660377748.png"
  },
  {
    id: 15,
    question: "What percentage of UK hedgehog population has been lost since the 1950s?",
    options: ["Around 30%", "Around 50%", "Around 75%", "Around 95%"],
    correctAnswer: 2,
    explanation: "It's estimated that the UK has lost approximately 75% of its hedgehog population since the 1950s, with numbers declining from about 30 million to fewer than 1 million today.",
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
  const [currentQuestions, setCurrentQuestions] = useState<TriviaQuestion[]>([]);
  const [playCount, setPlayCount] = useState(0);
  const [maxQuestionsPerGame] = useState(5);

  // Function to shuffle array using Fisher-Yates algorithm
  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  // Select different questions each time
  const selectQuestions = () => {
    const shuffled = shuffleArray(allTriviaQuestions);
    
    // Calculate starting index to get different sets of questions for each game
    // This ensures we cycle through all available questions before repeating
    const startIndex = (playCount * maxQuestionsPerGame) % allTriviaQuestions.length;
    
    // Get questions wrapping around if necessary
    let selectedQuestions: TriviaQuestion[] = [];
    for (let i = 0; i < maxQuestionsPerGame; i++) {
      const index = (startIndex + i) % allTriviaQuestions.length;
      selectedQuestions.push(shuffled[index]);
    }
    
    return selectedQuestions;
  };

  const startGame = () => {
    const questions = selectQuestions();
    setCurrentQuestions(questions);
    setGameStarted(true);
    setGameFinished(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswerRevealed(false);
  };

  const restartGame = () => {
    setPlayCount(prevCount => prevCount + 1);
    startGame();
  };

  const handleOptionClick = (optionIndex: number) => {
    if (isAnswerRevealed) return;
    
    setSelectedAnswer(optionIndex);
    setIsAnswerRevealed(true);
    
    const currentQuestion = currentQuestions[currentQuestionIndex!];
    
    if (optionIndex === currentQuestion.correctAnswer) {
      setScore(prevScore => prevScore + 1);
    }
  };

  const goToNextQuestion = () => {
    setIsAnimating(true);
    setTimeout(() => {
      if (currentQuestionIndex! < currentQuestions.length - 1) {
        setCurrentQuestionIndex(prevIndex => prevIndex! + 1);
        setSelectedAnswer(null);
        setIsAnswerRevealed(false);
      } else {
        setGameFinished(true);
      }
      setIsAnimating(false);
    }, 500);
  };

  const currentQuestion = currentQuestionIndex !== null && currentQuestions.length > 0 
    ? currentQuestions[currentQuestionIndex] 
    : null;

  return (
    <section className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Animal Trivia Quiz</h2>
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
                        Question {currentQuestionIndex !== null ? currentQuestionIndex + 1 : 0} of {currentQuestions.length}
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
                          {currentQuestionIndex === currentQuestions.length - 1 ? 'See Results' : 'Next Question'}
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
                {score} / {currentQuestions.length}
              </div>
              <p className="mb-6 text-neutral-700">
                {score === currentQuestions.length 
                  ? "Amazing! You're a wildlife expert!"
                  : score >= Math.floor(currentQuestions.length * 0.7)
                    ? "Great job! You know your wildlife facts well!"
                    : score >= Math.floor(currentQuestions.length * 0.5)
                      ? "Good effort! You've learned some interesting wildlife facts."
                      : "Thanks for playing! There's always more to learn about our amazing wildlife."
                }
              </p>
              <p className="mb-4 text-sm text-blue-600">
                Play again to discover more wildlife facts!
              </p>
              <motion.button
                onClick={restartGame}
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