import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Sparkles, Leaf } from 'lucide-react';

interface HomePageProps {
  onStart: () => void;
}

export function HomePage({ onStart }: HomePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-screen px-4 py-12"
    >
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* Logo/Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-teal-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-teal-500 to-teal-600 rounded-full p-8 shadow-xl">
              <Leaf className="w-16 h-16 text-white" strokeWidth={1.5} />
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="space-y-4"
        >
          <h1 className="text-teal-900 tracking-tight">
            Prakriti Analyzer
          </h1>
          <p className="text-teal-700 max-w-xl mx-auto">
            Discover your Ayurvedic body type and personalized lifestyle recommendations 
            for optimal health and well-being.
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 my-12"
        >
          {[
            { icon: '🧘', text: 'Personalized Analysis' },
            { icon: '🥗', text: 'Custom Diet Plans' },
            { icon: '☀️', text: 'Daily Routines' }
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-teal-100"
            >
              <div className="text-3xl mb-2">{feature.icon}</div>
              <p className="text-teal-800">{feature.text}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Button
            onClick={onStart}
            className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-12 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <Sparkles className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
            Start Analysis
          </Button>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="pt-12 text-teal-600"
        >
          Powered by Ayurvedic Intelligence
        </motion.footer>
      </div>
    </motion.div>
  );
}
