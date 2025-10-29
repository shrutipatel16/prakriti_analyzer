import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { QuestionnairePage } from './components/QuestionnairePage';
import { ResultPage } from './components/ResultPage';
import { DietChartPage } from './components/DietChartPage';
import { DailySchedulePage } from './components/DailySchedulePage';

export type PrakritiType = 'Vata' | 'Pitta' | 'Kapha' | null;

export interface QuestionnaireAnswers {
  skinType: string;
  bodyBuild: string;
  foodPreference: string;
  stressReaction: string;
  sleepPattern: string;
}

type Page = 'home' | 'questionnaire' | 'result' | 'diet' | 'schedule';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({
    skinType: '',
    bodyBuild: '',
    foodPreference: '',
    stressReaction: '',
    sleepPattern: ''
  });
  const [prakritiType, setPrakritiType] = useState<PrakritiType>(null);

  const calculatePrakriti = (answers: QuestionnaireAnswers): PrakritiType => {
    const scores = { Vata: 0, Pitta: 0, Kapha: 0 };

    // Skin type scoring
    if (answers.skinType === 'Dry') scores.Vata += 2;
    if (answers.skinType === 'Oily') scores.Pitta += 2;
    if (answers.skinType === 'Balanced') scores.Kapha += 2;

    // Body build scoring
    if (answers.bodyBuild === 'Thin') scores.Vata += 2;
    if (answers.bodyBuild === 'Muscular') scores.Pitta += 2;
    if (answers.bodyBuild === 'Heavy') scores.Kapha += 2;

    // Food preference scoring
    if (answers.foodPreference === 'Cold') scores.Vata += 1;
    if (answers.foodPreference === 'Hot' || answers.foodPreference === 'Spicy') scores.Pitta += 2;
    if (answers.foodPreference === 'Sweet') scores.Kapha += 2;

    // Stress reaction scoring
    if (answers.stressReaction === 'Anxious') scores.Vata += 2;
    if (answers.stressReaction === 'Irritable') scores.Pitta += 2;
    if (answers.stressReaction === 'Calm') scores.Kapha += 2;

    // Sleep pattern scoring
    if (answers.sleepPattern === 'Trouble sleeping') scores.Vata += 2;
    if (answers.sleepPattern === 'Light') scores.Pitta += 2;
    if (answers.sleepPattern === 'Deep') scores.Kapha += 2;

    // Determine dominant type
    const maxScore = Math.max(scores.Vata, scores.Pitta, scores.Kapha);
    if (scores.Vata === maxScore) return 'Vata';
    if (scores.Pitta === maxScore) return 'Pitta';
    return 'Kapha';
  };

  const handleQuestionnaireComplete = (finalAnswers: QuestionnaireAnswers) => {
    setAnswers(finalAnswers);
    const result = calculatePrakriti(finalAnswers);
    setPrakritiType(result);
    setCurrentPage('result');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-amber-50">
      {currentPage === 'home' && <HomePage onStart={() => setCurrentPage('questionnaire')} />}
      {currentPage === 'questionnaire' && (
        <QuestionnairePage
          onComplete={handleQuestionnaireComplete}
          onBack={() => setCurrentPage('home')}
        />
      )}
      {currentPage === 'result' && (
        <ResultPage
          prakritiType={prakritiType}
          onViewDiet={() => setCurrentPage('diet')}
          onViewSchedule={() => setCurrentPage('schedule')}
          onRestart={() => {
            setAnswers({
              skinType: '',
              bodyBuild: '',
              foodPreference: '',
              stressReaction: '',
              sleepPattern: ''
            });
            setPrakritiType(null);
            setCurrentPage('home');
          }}
        />
      )}
      {currentPage === 'diet' && (
        <DietChartPage
          prakritiType={prakritiType}
          onBack={() => setCurrentPage('result')}
        />
      )}
      {currentPage === 'schedule' && (
        <DailySchedulePage
          prakritiType={prakritiType}
          onBack={() => setCurrentPage('result')}
        />
      )}
    </div>
  );
}
