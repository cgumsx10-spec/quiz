import React from 'react';
import { ChevronRight, AlertTriangle, CheckCircle, ShieldAlert, BadgeDollarSign, ShieldX, HardHat } from 'lucide-react';

export const HomeScreen = ({ onStart }) => (
  <div className="screen-container">
    <div className="icon-wrapper glass-effect">
      <ShieldAlert size={64} className="text-warning" />
    </div>
    <h1 className="main-title">O patrão tornou seu trabalho insuportável?</h1>
    <p className="subtitle">
      Responda 4 perguntas rápidas e descubra se você pode sair da empresa recebendo todos os seus direitos (sem pedir demissão).
    </p>

    <button className="btn-primary" onClick={onStart}>
      🚀 COMEÇAR ANÁLISE
    </button>
  </div>
);

export const QuestionScreen = ({ question, optionA, optionB, onAnswer, icon: Icon }) => (
  <div className="screen-container question-screen">
    {Icon && (
      <div className="icon-wrapper-sm glass-effect">
        <Icon size={40} className="text-primary" />
      </div>
    )}
    <h2 className="question-text">{question}</h2>

    <div className="options-container">
      <button className="btn-option glass-card" onClick={() => onAnswer('A')}>
        <span className="option-label">A</span>
        <span className="option-text">{optionA}</span>
      </button>

      <button className="btn-option glass-card" onClick={() => onAnswer('B')}>
        <span className="option-label">B</span>
        <span className="option-text">{optionB}</span>
      </button>
    </div>
  </div>
);

export const ResultScreen = ({ resultType, whatsappLink, feedbackList }) => {
  const isPositive = resultType === 'positive';

  return (
    <div className={`screen-container result-screen ${isPositive ? 'result-positive' : 'result-negative'}`}>
      <div className="icon-wrapper glass-effect">
        {isPositive ? (
          <CheckCircle size={64} className="text-success" />
        ) : (
          <AlertTriangle size={64} className="text-warning" />
        )}
      </div>

      <h2 className="result-title">
        {isPositive ? "ATENÇÃO: Fortes indícios de Rescisão Indireta!" : "Seu caso requer análise detalhada."}
      </h2>

      {/* FEEDBACK SECTION */}
      {feedbackList && feedbackList.length > 0 && (
        <div className="feedback-container">
          <p className="feedback-intro">Análise do seu relato:</p>
          {feedbackList.map((item, index) => (
            <div key={index} className="feedback-item">
              <span className="feedback-icon">•</span>
              <p className="feedback-text">{item}</p>
            </div>
          ))}
        </div>
      )}

      <p className="result-text">
        {isPositive
          ? "Com base nas suas respostas (" + feedbackList.length + " pontos de atenção), a empresa pode estar cometendo Faltas Graves. A lei permite que você saia recebendo: Aviso Prévio, Multa de 40%, Seguro-Desemprego e Férias."
          : "Pelas respostas, não identificamos uma falta grave óbvia, mas situações sutis podem existir. Não peça demissão antes de ter certeza absoluta."
        }
      </p>

      <p className="disclaimer">
        Importante: Este é um diagnóstico preliminar automatizado e NÃO substitui uma consulta jurídica. A validação depende da análise de provas por um advogado.
      </p>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn-whatsapp ${isPositive ? 'btn-success' : 'btn-warning'}`}
      >
        {isPositive
          ? "🟢 FALAR COM ESPECIALISTA NO WHATSAPP"
          : "🟡 TIRAR DÚVIDA RÁPIDA"}
      </a>
    </div>
  );
};
