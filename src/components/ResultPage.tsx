import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Utensils, Calendar, RotateCcw, Sparkles } from 'lucide-react';
import { PrakritiType } from '../App';

interface ResultPageProps {
  prakritiType: PrakritiType;
  onViewDiet: () => void;
  onViewSchedule: () => void;
  onRestart: () => void;
}

const prakritiInfo = {
  Vata: {
    color: 'from-purple-400 to-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-900',
    icon: '💨',
    description: 'Vata represents the air and space elements. People with Vata constitution are typically creative, energetic, and quick-thinking. They tend to be slender with dry skin and may experience anxiety or restlessness when imbalanced.',
    characteristics: [
      'Creative and enthusiastic',
      'Quick to learn and grasp new information',
      'Slender build with prominent joints',
      'Prone to dry skin and cold hands/feet',
      'Variable appetite and digestion',
      'Light, interrupted sleep'
    ]
  },
  Pitta: {
    color: 'from-orange-400 to-red-500',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    textColor: 'text-orange-900',
    icon: '🔥',
    description: 'Pitta represents the fire and water elements. People with Pitta constitution are typically intelligent, focused, and competitive. They have a medium build, warm body temperature, and may become irritable or aggressive when imbalanced.',
    characteristics: [
      'Sharp intellect and good concentration',
      'Strong appetite and digestion',
      'Medium, athletic build',
      'Warm body temperature',
      'Oily or sensitive skin',
      'Competitive and goal-oriented'
    ]
  },
  Kapha: {
    color: 'from-green-400 to-teal-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-900',
    icon: '🌱',
    description: 'Kapha represents the earth and water elements. People with Kapha constitution are typically calm, stable, and nurturing. They have a heavier build, smooth skin, and may experience lethargy or weight gain when imbalanced.',
    characteristics: [
      'Calm, grounded, and supportive',
      'Strong stamina and endurance',
      'Larger, well-built frame',
      'Smooth, moist skin',
      'Slow but steady digestion',
      'Deep, prolonged sleep'
    ]
  }
};

export function ResultPage({ prakritiType, onViewDiet, onViewSchedule, onRestart }: ResultPageProps) {
  if (!prakritiType) return null;

  const info = prakritiInfo[prakritiType];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
    >
      <div className="max-w-4xl w-full space-y-8">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="flex justify-center"
        >
          <div className={`text-8xl mb-4`}>{info.icon}</div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center space-y-2"
        >
          <h1 className="text-teal-900">
            Your Prakriti Type
          </h1>
          <div className={`inline-block bg-gradient-to-r ${info.color} text-white px-8 py-3 rounded-full shadow-lg`}>
            <span className="text-2xl">{prakritiType}</span>
          </div>
        </motion.div>

        {/* Main Info Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className={`${info.bgColor} border-2 ${info.borderColor} p-8 md:p-10 rounded-3xl shadow-xl`}>
            <p className={`${info.textColor} mb-6 leading-relaxed`}>
              {info.description}
            </p>

            <div className="mt-6">
              <h3 className={`${info.textColor} mb-4 flex items-center gap-2`}>
                <Sparkles className="w-5 h-5" />
                Key Characteristics
              </h3>
              <ul className={`${info.textColor} space-y-2`}>
                {info.characteristics.map((char, index) => (
                  <motion.li
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <span className="text-teal-500 mt-1">•</span>
                    <span>{char}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <Button
            onClick={onViewDiet}
            className="bg-white border-2 border-teal-200 text-teal-700 hover:bg-teal-50 py-8 rounded-2xl shadow-md hover:shadow-lg transition-all group"
          >
            <Utensils className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
            <div className="text-left">
              <div>View Diet Chart</div>
              <div className="text-sm opacity-75">Personalized food recommendations</div>
            </div>
          </Button>

          <Button
            onClick={onViewSchedule}
            className="bg-white border-2 border-teal-200 text-teal-700 hover:bg-teal-50 py-8 rounded-2xl shadow-md hover:shadow-lg transition-all group"
          >
            <Calendar className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
            <div className="text-left">
              <div>View Daily Routine</div>
              <div className="text-sm opacity-75">Suggested daily schedule</div>
            </div>
          </Button>
        </motion.div>

        {/* Restart Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center pt-4"
        >
          <Button
            onClick={onRestart}
            variant="ghost"
            className="text-teal-600 hover:text-teal-700 hover:bg-teal-50 rounded-full"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Start New Analysis
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
