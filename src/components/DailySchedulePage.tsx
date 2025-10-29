import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, Sun, Sunrise, Sunset, Moon, Heart } from 'lucide-react';
import { PrakritiType } from '../App';

interface DailySchedulePageProps {
  prakritiType: PrakritiType;
  onBack: () => void;
}

const scheduleRecommendations = {
  Vata: {
    color: 'from-purple-400 to-purple-600',
    icon: '💨',
    schedule: [
      {
        icon: Sunrise,
        time: '6:00 AM',
        title: 'Wake Up & Morning Routine',
        description: 'Wake up early and establish a calming morning routine. Practice self-massage with warm sesame oil (Abhyanga).',
        iconColor: 'text-orange-500'
      },
      {
        icon: Sun,
        time: '6:30 AM',
        title: 'Gentle Exercise',
        description: 'Engage in grounding exercises like yoga, tai chi, or gentle walking. Avoid intense workouts that may aggravate Vata.',
        iconColor: 'text-yellow-500'
      },
      {
        icon: Sun,
        time: '8:00 AM',
        title: 'Warm Breakfast',
        description: 'Have a warm, nourishing breakfast like oatmeal with cinnamon, cooked fruits, or warm milk with dates.',
        iconColor: 'text-amber-500'
      },
      {
        icon: Sun,
        time: '12:30 PM',
        title: 'Lunch Time',
        description: 'Eat your largest meal at midday when digestion is strongest. Choose warm, cooked foods with healthy fats.',
        iconColor: 'text-orange-500'
      },
      {
        icon: Sunset,
        time: '6:00 PM',
        title: 'Light Dinner',
        description: 'Have a light, warm dinner at least 2-3 hours before bed. Soup or kitchari is ideal.',
        iconColor: 'text-orange-600'
      },
      {
        icon: Moon,
        time: '9:30 PM',
        title: 'Evening Wind Down',
        description: 'Practice relaxation techniques, meditation, or gentle stretching. Establish a consistent bedtime routine.',
        iconColor: 'text-indigo-500'
      }
    ],
    quote: '"Routine and regularity are the anchors that keep Vata grounded and balanced."',
    tips: [
      'Maintain regular sleep and wake times',
      'Create a warm, calm environment',
      'Practice daily meditation or breathing exercises',
      'Stay warm and avoid cold, windy weather'
    ]
  },
  Pitta: {
    color: 'from-orange-400 to-red-500',
    icon: '🔥',
    schedule: [
      {
        icon: Sunrise,
        time: '6:00 AM',
        title: 'Wake Up & Cool Start',
        description: 'Wake up early during the cool morning hours. Start with a refreshing shower or splash of cool water.',
        iconColor: 'text-orange-500'
      },
      {
        icon: Sun,
        time: '6:30 AM',
        title: 'Moderate Exercise',
        description: 'Engage in moderate exercise like swimming, cycling, or yoga. Avoid exercising in intense heat.',
        iconColor: 'text-yellow-500'
      },
      {
        icon: Sun,
        time: '8:00 AM',
        title: 'Cooling Breakfast',
        description: 'Have a light, cooling breakfast like fresh fruit, smoothies, or oatmeal with coconut.',
        iconColor: 'text-amber-500'
      },
      {
        icon: Sun,
        time: '12:00 PM',
        title: 'Balanced Lunch',
        description: 'Eat a substantial lunch with cooling foods. Include salads, grains, and vegetables.',
        iconColor: 'text-orange-500'
      },
      {
        icon: Sunset,
        time: '6:30 PM',
        title: 'Light Dinner',
        description: 'Have a light, cooling dinner. Avoid spicy and acidic foods in the evening.',
        iconColor: 'text-orange-600'
      },
      {
        icon: Moon,
        time: '10:00 PM',
        title: 'Relaxation & Sleep',
        description: 'Practice cooling breathing exercises. Sleep in a cool, well-ventilated room.',
        iconColor: 'text-indigo-500'
      }
    ],
    quote: '"Cooling practices and moderation bring harmony to Pitta\'s fiery nature."',
    tips: [
      'Avoid overworking and competitive stress',
      'Take time for leisure and relaxation',
      'Practice cooling breathing techniques',
      'Spend time in nature, especially near water'
    ]
  },
  Kapha: {
    color: 'from-green-400 to-teal-600',
    icon: '🌱',
    schedule: [
      {
        icon: Sunrise,
        time: '6:00 AM',
        title: 'Early Wake Up',
        description: 'Wake up before sunrise (5:30-6:00 AM) to avoid Kapha lethargy. Start with dry brushing or invigorating shower.',
        iconColor: 'text-orange-500'
      },
      {
        icon: Sun,
        time: '6:30 AM',
        title: 'Vigorous Exercise',
        description: 'Engage in vigorous, stimulating exercise like running, cycling, or dynamic yoga. Exercise is essential for Kapha.',
        iconColor: 'text-yellow-500'
      },
      {
        icon: Sun,
        time: '8:00 AM',
        title: 'Light Breakfast',
        description: 'Have a light breakfast or herbal tea with honey. Kapha can skip breakfast if not hungry.',
        iconColor: 'text-amber-500'
      },
      {
        icon: Sun,
        time: '12:00 PM',
        title: 'Main Meal',
        description: 'Eat your largest meal at lunch with warming spices, vegetables, and lean proteins.',
        iconColor: 'text-orange-500'
      },
      {
        icon: Sunset,
        time: '6:00 PM',
        title: 'Very Light Dinner',
        description: 'Have a very light dinner or vegetable soup. Avoid heavy foods in the evening.',
        iconColor: 'text-orange-600'
      },
      {
        icon: Moon,
        time: '10:00 PM',
        title: 'Evening Activity',
        description: 'Engage in light activity or reading. Avoid sleeping immediately after dinner. Retire by 10 PM.',
        iconColor: 'text-indigo-500'
      }
    ],
    quote: '"Activity and stimulation keep Kapha energized and balanced."',
    tips: [
      'Stay active throughout the day',
      'Avoid excessive sleep and daytime naps',
      'Seek variety and new experiences',
      'Practice energizing breathing exercises'
    ]
  }
};

export function DailySchedulePage({ prakritiType, onBack }: DailySchedulePageProps) {
  if (!prakritiType) return null;

  const schedule = scheduleRecommendations[prakritiType];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen px-4 py-12"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <Button
            onClick={onBack}
            variant="ghost"
            className="mb-6 text-teal-600 hover:text-teal-700 hover:bg-teal-50 rounded-full"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Results
          </Button>

          <div className="text-center mb-8">
            <div className="text-6xl mb-4">{schedule.icon}</div>
            <h1 className="text-teal-900 mb-2">
              Suggested Daily Routine
            </h1>
            <div className={`inline-block bg-gradient-to-r ${schedule.color} text-white px-6 py-2 rounded-full`}>
              {prakritiType} Constitution
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-6 mb-8">
          {schedule.schedule.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <Card className="bg-white border-2 border-teal-100 p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className={`${item.iconColor} bg-teal-50 rounded-full p-3 flex-shrink-0`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-teal-600">{item.time}</span>
                        <span className="text-teal-300">•</span>
                        <h3 className="text-teal-900">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-teal-700">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Tips Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-teal-50 to-blue-50 border-2 border-teal-200 p-8 rounded-3xl shadow-lg">
            <h3 className="text-teal-900 mb-4">
              💡 Lifestyle Tips for {prakritiType}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {schedule.tips.map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="bg-white/70 rounded-2xl p-4 border border-teal-100"
                >
                  <p className="text-teal-800">{tip}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Motivational Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <Card className="bg-white/70 backdrop-blur-sm border-2 border-teal-200 p-8 rounded-3xl shadow-md">
            <Heart className="w-8 h-8 text-teal-500 mx-auto mb-4" />
            <p className="text-teal-800 italic">
              {schedule.quote}
            </p>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
