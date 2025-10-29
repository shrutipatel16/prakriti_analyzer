import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { QuestionnaireAnswers } from '../App';

interface Question {
  id: keyof QuestionnaireAnswers;
  question: string;
  options: string[];
}

const questions: Question[] = [
  {
    id: 'skinType',
    question: 'How is your skin type?',
    options: ['Dry', 'Oily', 'Balanced']
  },
  {
    id: 'bodyBuild',
    question: 'How is your body build?',
    options: ['Thin', 'Muscular', 'Heavy']
  },
  {
    id: 'foodPreference',
    question: 'What kind of food do you prefer?',
    options: ['Hot', 'Spicy', 'Sweet', 'Cold']
  },
  {
    id: 'stressReaction',
    question: 'How do you react to stress?',
    options: ['Calm', 'Anxious', 'Irritable']
  },
  {
    id: 'sleepPattern',
    question: 'How is your sleep pattern?',
    options: ['Deep', 'Light', 'Trouble sleeping']
  }
];

interface QuestionnairePageProps {
  onComplete: (answers: QuestionnaireAnswers) => void;
  onBack: () => void;
}

export function QuestionnairePage({ onComplete, onBack }: QuestionnairePageProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({
    skinType: '',
    bodyBuild: '',
    foodPreference: '',
    stressReaction: '',
    sleepPattern: ''
  });

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;
  const isLastQuestion = currentStep === questions.length - 1;
  const canProceed = answers[currentQuestion.id] !== '';

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete(answers);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep === 0) {
      onBack();
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleAnswerChange = (value: string) => {
    setAnswers({
      ...answers,
      [currentQuestion.id]: value
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-3xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-teal-900 text-center mb-2">
            Prakriti Assessment
          </h2>
          <p className="text-center text-teal-600 mb-6">
            Question {currentStep + 1} of {questions.length}
          </p>
          <Progress value={progress} className="h-2 bg-teal-100" />
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8 border border-teal-100"
          >
            <h3 className="text-teal-900 mb-8">
              {currentQuestion.question}
            </h3>

            <RadioGroup
              value={answers[currentQuestion.id]}
              onValueChange={handleAnswerChange}
              className="space-y-4"
            >
              {currentQuestion.options.map((option) => (
                <motion.div
                  key={option}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative"
                >
                  <div
                    className={`flex items-center space-x-4 p-6 rounded-2xl border-2 transition-all cursor-pointer ${
                      answers[currentQuestion.id] === option
                        ? 'border-teal-500 bg-teal-50 shadow-md'
                        : 'border-teal-100 bg-white hover:border-teal-300 hover:bg-teal-50/50'
                    }`}
                  >
                    <RadioGroupItem value={option} id={option} className="border-teal-400" />
                    <Label
                      htmlFor={option}
                      className="flex-1 cursor-pointer text-teal-800"
                    >
                      {option}
                    </Label>
                    {answers[currentQuestion.id] === option && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      >
                        <div className="bg-teal-500 rounded-full p-1">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}
            </RadioGroup>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between gap-4">
          <Button
            onClick={handlePrevious}
            variant="outline"
            className="px-8 py-6 rounded-full border-teal-200 text-teal-700 hover:bg-teal-50"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            {currentStep === 0 ? 'Back to Home' : 'Previous'}
          </Button>

          <Button
            onClick={handleNext}
            disabled={!canProceed}
            className="px-8 py-6 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLastQuestion ? (
              <>
                Submit Analysis
                <Check className="ml-2 h-5 w-5" />
              </>
            ) : (
              <>
                Next
                <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
