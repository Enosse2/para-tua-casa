import { useState } from 'react';
import { X, Check, Calculator, Clock, CheckCircle, ChevronRight, Sparkles } from 'lucide-react';

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BudgetModal({ isOpen, onClose }: BudgetModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [housingType, setHousingType] = useState('Moradia Duplex Premium');
  const [bedrooms, setBedrooms] = useState('3 Quartos');
  const [hasSuite, setHasSuite] = useState('Sim');
  const [location, setLocation] = useState('Matola C700');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  if (!isOpen) return null;

  // Calculador básico de estimativa em meticais fictícios ou de referência para Moçambique
  // Fornecemos uma estimativa educativa de projeto e arranque da obra
  const calculateEstimate = () => {
    let baseProjectPrice = 35000; // MT base de projeto arquitetónico completo aprovado
    
    if (housingType === 'Moradia Duplex Premium') baseProjectPrice = 65000;
    if (housingType === 'Remodelação Escala Média') baseProjectPrice = 25000;
    if (housingType === 'Parque Exterior & Piscina') baseProjectPrice = 18000;

    let multiplier = 1;
    if (bedrooms === '4+ Quartos') multiplier = 1.35;
    if (bedrooms === '3 Quartos') multiplier = 1.15;
    if (bedrooms === '2 Quartos') multiplier = 1;

    const finalProjectEstimate = Math.round(baseProjectPrice * multiplier);
    return finalProjectEstimate.toLocaleString('pt-PT');
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinalSubmit = () => {
    if (!clientName.trim() || !clientPhone.trim()) {
      alert('Por favor, indique o seu nome e contacto telefónico.');
      return;
    }

    const estimateValue = calculateEstimate();
    const formattedText = `Olá Projeto para Tua Casa! 🏡%0A%0A*Nova Simulação de Orçamento*%0A👤 *Nome*: ${encodeURIComponent(clientName)}%0A📞 *Telefone*: ${encodeURIComponent(clientPhone)}%0A📍 *Local da Obra*: ${encodeURIComponent(location)}%0A📐 *Tipo*: ${housingType}%0A🛌 *Quartos*: ${bedrooms}%0A🚿 *Com suite?*: ${hasSuite}%0A💸 *Estimativa Estimada de Projeto*: ~ ${estimateValue} MT%0A%0A_Gostaria de agendar a primeira reunião para discutir os detalhes técnicos._`;

    window.open(`https://wa.me/258834666316?text=${formattedText}`, '_blank', 'noreferrer');
    
    // Reset and close
    setCurrentStep(1);
    setHousingType('Moradia Duplex Premium');
    setBedrooms('3 Quartos');
    setHasSuite('Sim');
    setLocation('Matola C700');
    setClientName('');
    setClientPhone('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-dark/60 backdrop-blur-sm animate-fade-in" id="budget-modal-container">
      <div className="bg-white rounded-2xl w-full max-w-xl shadow-[0_30px_60px_-15px_rgba(184,150,12,0.3)] border-4 border-gold-primary overflow-hidden relative transform duration-300 animate-scale-up" id="budget-modal-surface">
        
        {/* Top brand header bar */}
        <div className="bg-gradient-to-r from-gold-primary to-gold-light py-4 px-6 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-white">
            <Calculator className="h-[21px] w-[21px] stroke-[2.5]" />
            <span className="font-montserrat text-sm font-black uppercase tracking-wider">
              Simulador de Orçamento
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-brown-dark transition-colors bg-white/10 rounded-full p-1 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Steps indicator bar */}
        <div className="bg-gray-light py-2 px-6 flex items-center justify-between border-b border-stone-bege">
          <span className="font-montserrat text-[10px] font-bold text-gray-medium uppercase tracking-widest">
            Passo {currentStep} de 3
          </span>
          <div className="flex space-x-1.5">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`h-2 rounded-full transition-all duration-300 ${
                  step === currentStep ? 'w-8 bg-gold-primary' : 'w-2 bg-gold-primary/30'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8">
          
          {/* STEP 1: PREFERENCES */}
          {currentStep === 1 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <h3 className="font-serif text-lg sm:text-lg font-black text-gray-dark leading-tight mb-2">
                  Que tipo de imóvel está a planear?
                </h3>
                <div className="grid grid-cols-2 gap-3" id="budget-house-type">
                  {[
                    'Moradia Duplex Premium',
                    'Moradia Térrea',
                    'Remodelação Escala Média',
                    'Parque Exterior & Piscina',
                  ].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setHousingType(type)}
                      className={`text-left p-3 border-2 rounded-xl font-montserrat text-xs font-bold leading-relaxed transition-all cursor-pointer ${
                        housingType === type
                          ? 'border-gold-primary bg-gold-soft/20 text-gold-primary'
                          : 'border-stone-bege bg-white text-gray-dark hover:border-gold-primary/45'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-lg sm:text-lg font-black text-gray-dark leading-tight mb-2">
                  Dimensões / Número de Quartos:
                </h3>
                <div className="grid grid-cols-3 gap-2" id="budget-bedrooms">
                  {['2 Quartos', '3 Quartos', '4+ Quartos'].map((bed) => (
                    <button
                      key={bed}
                      type="button"
                      onClick={() => setBedrooms(bed)}
                      className={`py-2 p-1 border-2 rounded-xl font-montserrat text-xs font-bold transition-all cursor-pointer ${
                        bedrooms === bed
                          ? 'border-gold-primary bg-gold-soft/20 text-gold-primary'
                          : 'border-stone-bege bg-white text-gray-dark hover:border-gold-primary/45'
                      }`}
                    >
                      {bed}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                <span className="text-[10px] text-gray-medium font-sans">
                  *Esta simulação é estritamente informativa de acordo com a tabela básica de Matola.
                </span>
                
                <button
                  onClick={handleNextStep}
                  className="bg-gold-primary hover:bg-gold-light text-white font-montserrat font-bold text-xs tracking-wider uppercase px-5 py-3 rounded-lg flex items-center space-x-1 cursor-pointer"
                >
                  <span>Avançar</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: DETAILS */}
          {currentStep === 2 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <h3 className="font-serif text-lg sm:text-lg font-black text-gray-dark leading-tight mb-2">
                  Deseja Suite Master Privada no Quarto Principal?
                </h3>
                <div className="grid grid-cols-2 gap-3" id="budget-has-suite">
                  {['Sim', 'Não'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setHasSuite(opt)}
                      className={`p-3 border-2 rounded-xl font-montserrat text-xs font-bold transition-all cursor-pointer ${
                        hasSuite === opt
                          ? 'border-gold-primary bg-gold-soft/20 text-gold-primary'
                          : 'border-stone-bege bg-white text-gray-dark hover:border-gold-primary/45'
                      }`}
                    >
                      {opt === 'Sim' ? 'Sim, com suite moderna' : 'Não necessito'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-lg sm:text-lg font-black text-gray-dark leading-tight mb-2 font-black">
                  Em que bairro da Matola será construído? (Opcional)
                </h3>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ex: Matola C700, Matola Gare, Belo Horizonte, etc."
                  className="w-full bg-white border border-stone-bege px-4 py-3.5 rounded-xl text-sm font-sans focus:outline-none focus:border-gold-primary focus:ring-2 focus:ring-gold-primary/20"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                <button
                  onClick={handlePrevStep}
                  className="border border-stone-bege text-gray-medium font-montserrat font-semibold text-xs py-2.5 px-4 rounded-lg cursor-pointer hover:bg-gray-light"
                >
                  Voltar
                </button>
                
                <button
                  onClick={handleNextStep}
                  className="bg-gold-primary hover:bg-gold-light text-white font-montserrat font-bold text-xs tracking-wider uppercase px-5 py-3 rounded-lg flex items-center space-x-1 cursor-pointer"
                >
                  <span>Simular Projeto</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: RESULTS AND CONTACT EXPORT */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in" id="budget-step-3">
              {/* Appraisal Summary Board */}
              <div className="bg-gold-soft/20 border border-gold-primary/40 rounded-xl p-5 text-center relative overflow-hidden">
                <div className="absolute top-2 right-2 opacity-15">
                  <Sparkles className="h-10 w-10 text-gold-primary animate-spin" style={{ animationDuration: '30s' }} />
                </div>
                
                <span className="text-[10px] font-montserrat font-extrabold text-gold-primary tracking-widest uppercase">
                  Estimativa de Projeto Técnico Completo
                </span>
                
                <div className="text-3xl sm:text-4xl font-serif font-black text-gray-dark mt-2">
                  ~ {calculateEstimate()} <span className="text-lg">MT</span>
                </div>
                
                <p className="text-[11px] text-stone-500 font-sans mt-3 font-medium">
                  Inclui: Planta de Arquitetura 3D, Fundações, Redes de Águas/Esgotos, Eletricidade e Assinatura Técnica de Engenharia Civil.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="font-montserrat text-xs font-black uppercase text-gray-dark tracking-wide">
                  Identifique-se para enviar a simulação ao arquiteto:
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] block font-semibold text-gray-medium uppercase leading-tight mb-1.5">Nome do Titular</span>
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Ex: Emídio Muchanga"
                      className="w-full bg-white border border-stone-bege px-3.5 py-2.5 rounded-lg text-xs sm:text-sm focus:outline-none focus:border-gold-primary focus:ring-2 focus:ring-gold-primary/20"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] block font-semibold text-gray-medium uppercase leading-tight mb-1.5">Telemóvel (WhatsApp)</span>
                    <input
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="Ex: +258 834 666 316"
                      className="w-full bg-white border border-stone-bege px-3.5 py-2.5 rounded-lg text-xs sm:text-sm focus:outline-none focus:border-gold-primary focus:ring-2 focus:ring-gold-primary/20"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-stone-100">
                <button
                  onClick={handlePrevStep}
                  className="w-full sm:w-auto border border-stone-bege text-gray-medium font-montserrat font-semibold text-xs py-3 px-5 rounded-lg cursor-pointer hover:bg-gray-light"
                >
                  Voltar e Ajustar
                </button>
                
                <button
                  onClick={handleFinalSubmit}
                  className="w-full sm:flex-1 shimmer-btn bg-gold-primary hover:bg-gold-light text-white font-montserrat font-extrabold text-xs tracking-wider uppercase py-3.5 rounded-lg text-center"
                >
                  Enviar Simulação ao Whatsapp
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
