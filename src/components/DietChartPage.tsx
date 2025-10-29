import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, ThumbsUp, ThumbsDown } from 'lucide-react';
import { PrakritiType } from '../App';

interface DietChartPageProps {
  prakritiType: PrakritiType;
  onBack: () => void;
}

const dietRecommendations = {
  Vata: {
    color: 'from-purple-400 to-purple-600',
    icon: '💨',
    prefer: [
      'Warm, cooked foods and hot beverages',
      'Sweet, sour, and salty tastes',
      'Warming spices like ginger, cinnamon, and cumin',
      'Healthy fats and oils (ghee, sesame oil)',
      'Cooked vegetables and sweet fruits',
      'Warm milk with honey and spices',
      'Soups, stews, and one-pot meals',
      'Nuts and seeds (soaked or roasted)'
    ],
    avoid: [
      'Cold or frozen foods and drinks',
      'Raw vegetables and salads',
      'Dry, light, or crispy foods',
      'Excessive bitter, pungent, and astringent tastes',
      'Caffeinated beverages in excess',
      'Processed and refined foods',
      'Beans and legumes (except mung dal)',
      'Nightshade vegetables in excess'
    ],
    tips: [
      'Eat at regular times each day',
      'Choose warm, nourishing meals',
      'Stay well-hydrated with warm water',
      'Favor moist, oily foods over dry ones'
    ]
  },
  Pitta: {
    color: 'from-orange-400 to-red-500',
    icon: '🔥',
    prefer: [
      'Cool or room temperature foods',
      'Sweet, bitter, and astringent tastes',
      'Cooling spices like coriander, fennel, and cardamom',
      'Fresh fruits (sweet varieties)',
      'Leafy greens and vegetables',
      'Whole grains like rice, oats, and wheat',
      'Coconut, olive oil, and ghee (in moderation)',
      'Herbal teas (mint, chamomile, rose)'
    ],
    avoid: [
      'Spicy, hot, and pungent foods',
      'Sour fruits like citrus and tomatoes',
      'Excessive salt and sour tastes',
      'Red meat and seafood',
      'Alcohol and caffeine',
      'Fried and oily foods',
      'Yogurt and fermented foods',
      'Hot beverages'
    ],
    tips: [
      'Eat meals at regular intervals',
      'Avoid skipping meals to prevent irritability',
      'Choose cooling foods, especially in summer',
      'Practice mindful, relaxed eating'
    ]
  },
  Kapha: {
    color: 'from-green-400 to-teal-600',
    icon: '🌱',
    prefer: [
      'Light, warm, and dry foods',
      'Pungent, bitter, and astringent tastes',
      'Warming spices like black pepper, ginger, and turmeric',
      'Fresh vegetables (especially leafy greens)',
      'Light fruits like apples, pears, and berries',
      'Legumes and lentils',
      'Honey as a sweetener (in moderation)',
      'Herbal teas (ginger, cinnamon, green tea)'
    ],
    avoid: [
      'Heavy, oily, and fried foods',
      'Excessive sweet, sour, and salty tastes',
      'Dairy products (especially cheese and ice cream)',
      'Cold and frozen foods',
      'Refined sugars and processed foods',
      'Red meat and pork',
      'Excessive nuts and seeds',
      'Wheat and rice in large quantities'
    ],
    tips: [
      'Eat lighter meals, especially at dinner',
      'Avoid snacking between meals',
      'Stay active after eating',
      'Choose stimulating and warming foods'
    ]
  }
};

export function DietChartPage({ prakritiType, onBack }: DietChartPageProps) {
  if (!prakritiType) return null;

  const diet = dietRecommendations[prakritiType];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen px-4 py-12"
    >
      <div className="max-w-5xl mx-auto">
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
            <div className="text-6xl mb-4">{diet.icon}</div>
            <h1 className="text-teal-900 mb-2">
              Personalized Diet Recommendations
            </h1>
            <div className={`inline-block bg-gradient-to-r ${diet.color} text-white px-6 py-2 rounded-full`}>
              {prakritiType} Constitution
            </div>
          </div>
        </motion.div>

        {/* Diet Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Foods to Prefer */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-green-50 border-2 border-green-200 p-8 rounded-3xl shadow-lg h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-green-500 rounded-full p-3">
                  <ThumbsUp className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-green-900">
                  Foods to Prefer
                </h2>
              </div>

              <ul className="space-y-3">
                {diet.prefer.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="flex items-start gap-3 text-green-800"
                  >
                    <span className="text-green-500 mt-1">✓</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </Card>
          </motion.div>

          {/* Foods to Avoid */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-red-50 border-2 border-red-200 p-8 rounded-3xl shadow-lg h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-red-500 rounded-full p-3">
                  <ThumbsDown className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-red-900">
                  Foods to Avoid
                </h2>
              </div>

              <ul className="space-y-3">
                {diet.avoid.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ x: 10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="flex items-start gap-3 text-red-800"
                  >
                    <span className="text-red-500 mt-1">✗</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>

        {/* Tips Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gradient-to-br from-teal-50 to-blue-50 border-2 border-teal-200 p-8 rounded-3xl shadow-lg">
            <h3 className="text-teal-900 mb-4">
              💡 Dietary Tips for {prakritiType}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {diet.tips.map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="bg-white/70 rounded-2xl p-4 border border-teal-100"
                >
                  <p className="text-teal-800">{tip}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
