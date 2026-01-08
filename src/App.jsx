import { useState } from 'react';
import { HomeScreen, QuestionScreen, ResultScreen } from './components/Screens';
import { BadgeDollarSign, ShieldX, HardHat, Ban } from 'lucide-react';
import './index.css';

// Replace with ACTUAL NUMBER dynamically if needed, or hardcode placeholder for now
const WHATSAPP_NUMBER = "62999999999";

function App() {
  const [step, setStep] = useState('home'); // home, q1, q2, q3, q4, result
  const [answers, setAnswers] = useState({
    q1: null, // Financeira
    q2: null, // Assédio
    q3: null, // Desvio/Perigo
    q4: null, // Intenção
  });

  const nextStep = (currentStep, answerValue) => {
    const newAnswers = { ...answers };

    // Save answer based on current step
    if (currentStep === 'q1') newAnswers.q1 = answerValue;
    if (currentStep === 'q2') newAnswers.q2 = answerValue;
    if (currentStep === 'q3') newAnswers.q3 = answerValue;
    if (currentStep === 'q4') newAnswers.q4 = answerValue;

    setAnswers(newAnswers);

    // Navigation Logic
    if (currentStep === 'home') setStep('q1');
    else if (currentStep === 'q1') setStep('q2');
    else if (currentStep === 'q2') setStep('q3');
    else if (currentStep === 'q3') setStep('q4');
    else if (currentStep === 'q4') setStep('result');
  };

  const calculateResult = () => {
    // POSITIVE: If answer 'A' (Yes) in Q1 (Finance), Q2 (Harassment), or Q3 (Danger)
    const hasStrongIndicator =
      answers.q1 === 'A' ||
      answers.q2 === 'A' ||
      answers.q3 === 'A';

    // The prompt says Q4 "Yes" is LOW score (Confirmation), keeping it simple as per prompt:
    // "RESULTADO POSITIVO (Caso Forte): Se o usuário responder "SIM" na Tela 2 (Salário) OU na Tela 3 (Assédio) OU na Tela 4 (Perigo)."
    // Wait, prompt mapping:
    // Tela 2 = Financeira (Q1 for me)
    // Tela 3 = Assédio (Q2 for me)
    // Tela 4 = Desvio/Perigo (Q3 for me)
    // Tela 5 = Intenção (Q4 for me) - Score Low.

    // Logic from prompt: "RESULTADO POSITIVO ... Se o usuário responder "SIM" na Tela 2 OU na Tela 3 OU na Tela 4."
    // So Q1, Q2, Q3 'A' triggers Positive. Q4 isn't explicitly listed in the "Positive Case" condition in the prompt text derived from logic section, 
    // BUT Q4 "Sim" is "Pontuação: BAIXA - Confirmação". 
    // Let's stick strictly to: "Basta um SIM nessas [T2, T3, T4] para ativar o gatilho". 
    // Wait, Tela 4 is "Desvio/Perigo". 
    // My mapping: 
    // Q1 = Tela 2 (Financeira)
    // Q2 = Tela 3 (Assédio)
    // Q3 = Tela 4 (Perigo)
    // Q4 = Tela 5 (Intenção)

    if (hasStrongIndicator) return 'positive';
    return 'negative';
  };

  const getWhatsappLink = (resultType) => {
    const textPositive = "Olá, fiz o Quiz da Rescisão e o resultado deu positivo. Quero validar meu caso.";
    const textNegative = "Olá, fiz o Quiz da Rescisão e fiquei na dúvida. Pode me ajudar?";
    const text = resultType === 'positive' ? textPositive : textNegative;
    return `https://wa.me/55${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  // ... (after getWhatsappLink)

  const generateFeedback = () => {
    const feedback = [];

    // Q1: Financeira
    if (answers.q1 === 'A') {
      feedback.push("Você relatou problemas com pagamentos (salário ou FGTS). Pagar em dia é a obrigação básica do empregador. A falta de depósitos de FGTS ou atrasos constantes pode configurar falta grave.");
    }

    // Q2: Assédio
    if (answers.q2 === 'A') {
      feedback.push("Você indicou sofrer assédio ou tratamento rigoroso. Ninguém deve tolerar humilhações no trabalho. O ambiente hostil torna a continuidade do emprego insustentável e pode gerar indenização.");
    }

    // Q3: Desvio/Perigo
    if (answers.q3 === 'A') {
      feedback.push("Você mencionou riscos físicos ou desvio de função. O empregador deve garantir sua segurança e respeitar o contrato de trabalho. Expor o funcionário ao perigo sem proteção é ilegal.");
    }

    // Q4: Intenção
    if (answers.q4 === 'A') {
      feedback.push("Você sente que estão forçando sua saída. Muitas vezes empresas criam situações difíceis para evitar pagar as verbas rescisórias da demissão sem justa causa.");
    }

    return feedback;
  };

  const renderScreen = () => {
    switch (step) {
      case 'home':
        return <HomeScreen onStart={() => nextStep('home')} />;
      case 'q1': // Financeira
        return (
          <QuestionScreen
            question="A empresa costuma atrasar seu salário com frequência ou deixou de depositar o FGTS?"
            optionA="Sim, acontece com frequência"
            optionB="Não, pagam tudo em dia"
            onAnswer={(a) => nextStep('q1', a)}
            icon={BadgeDollarSign}
          />
        );
      case 'q2': // Assédio
        return (
          <QuestionScreen
            question="Você já foi humilhado, xingado ou tratado com rigor excessivo pelo chefe ou superiores?"
            optionA="Sim, o ambiente é hostil"
            optionB="Não, o tratamento é normal"
            onAnswer={(a) => nextStep('q2', a)}
            icon={ShieldX}
          />
        );
      case 'q3': // Desvio/Perigo
        return (
          <QuestionScreen
            question="Você é obrigado a fazer tarefas perigosas sem proteção ou funções muito diferentes do que foi contratado?"
            optionA="Sim, corro riscos ou desvio de função"
            optionB="Não, faço apenas o combinado"
            onAnswer={(a) => nextStep('q3', a)}
            icon={HardHat}
          />
        );
      case 'q4': // Intenção (Tela 5)
        return (
          <QuestionScreen
            question="Você sente que a empresa está 'forçando a barra' para você pedir demissão e sair sem nada?"
            optionA="Sim, sinto exatamente isso"
            optionB="Não tenho certeza"
            onAnswer={(a) => nextStep('q4', a)}
            icon={Ban}
          />
        );
      case 'result':
        const result = calculateResult();
        const feedback = generateFeedback();
        return <ResultScreen resultType={result} whatsappLink={getWhatsappLink(result)} feedbackList={feedback} />;
      default:
        return <HomeScreen onStart={() => setStep('q1')} />;
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}
    </div>
  );
}

export default App;
