import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  // Local state form variables
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [hasLand, setHasLand] = useState<'Sim' | 'Não'>('Sim');
  const [projectType, setProjectType] = useState('Moradia de Raiz');
  const [message, setMessage] = useState('');
  
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Por favor, preencha o seu nome comercial ou próprio.');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('Por favor, preencha o seu contacto móvel (M-Pesa/Mcel/Vodacom).');
      return;
    }

    setSubmitted(true);

    // Format deep link with form contents beautifully
    const formattedText = `Olá Projeto para Tua Casa! 🏡%0A%0A*Novo Formulário Recebido*%0A👤 *Nome*: ${encodeURIComponent(name)}%0A📞 *Telefone*: ${encodeURIComponent(phone)}%0A⛰️ *Já tem terreno?*: ${hasLand}%0A📐 *Tipo de projeto*: ${encodeURIComponent(projectType)}%0A💬 *Mensagem*: ${encodeURIComponent(message || 'Sem mensagem adicional.')}`;
    
    // Smooth timer fallback to target actual WhatsApp chat
    setTimeout(() => {
      window.open(`https://wa.me/258834666316?text=${formattedText}`, '_blank', 'noreferrer');
      setSubmitted(false);
      setName('');
      setPhone('');
      setHasLand('Sim');
      setProjectType('Moradia de Raiz');
      setMessage('');
    }, 2000);
  };

  return (
    <section className="py-20 sm:py-28 bg-gray-light" id="contacto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Tag */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="font-montserrat text-xs sm:text-sm font-extrabold tracking-widest text-gold-primary uppercase">
            Entre Em Contacto
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-dark mt-2 tracking-tight">
            Fale Com o Nosso Arquiteto
          </h2>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4" />
          <p className="mt-4 text-stone-500 text-sm font-sans leading-relaxed">
            Esclareça as suas dúvidas técnicas ou de preços imediatamente. Respondemos ou agendamos chamadas na hora.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Left Panel: Verified Location Data Cards */}
          <div className="lg:col-span-5 space-y-6" id="contact-info-panel">
            <h3 className="font-serif text-2xl font-bold text-gray-dark mb-4">
              Informações Gerais
            </h3>
            
            <div className="space-y-4">
              {/* Address card */}
              <div className="bg-white border border-stone-bege/55 p-5 rounded-xl flex items-start space-x-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 bg-gold-soft/30 rounded-full text-gold-primary flex-shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-montserrat text-xs font-bold uppercase tracking-widest text-gray-medium">
                    Sede Matola
                  </h4>
                  <p className="font-sans text-sm font-semibold text-gray-dark mt-1">
                    Matola C700, Matola, Moçambique
                  </p>
                </div>
              </div>

              {/* Telephone Card */}
              <div className="bg-white border border-stone-bege/55 p-5 rounded-xl flex items-start space-x-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 bg-gold-soft/30 rounded-full text-gold-primary flex-shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-montserrat text-xs font-bold uppercase tracking-widest text-gray-medium">
                    Contacto Telefónico
                  </h4>
                  <p className="font-sans text-sm font-semibold text-gray-dark mt-1">
                    +258 834 666 316
                  </p>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-white border border-stone-bege/55 p-5 rounded-xl flex items-start space-x-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 bg-gold-soft/30 rounded-full text-gold-primary flex-shrink-0">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-montserrat text-xs font-bold uppercase tracking-widest text-gray-medium">
                    WhatsApp Direto
                  </h4>
                  <p className="font-sans text-sm font-semibold text-gray-dark mt-1">
                    wa.me/258834666316
                  </p>
                </div>
              </div>

              {/* Work Hours Card */}
              <div className="bg-white border border-stone-bege/55 p-5 rounded-xl flex items-start space-x-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 bg-gold-soft/30 rounded-full text-gold-primary flex-shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-montserrat text-xs font-bold uppercase tracking-widest text-gray-medium">
                    Horário de Atendimento
                  </h4>
                  <p className="font-sans text-sm font-semibold text-gray-dark mt-1">
                    Sempre Disponível — 24/7 Atendimento Digital
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Clean White Validate Form Container */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-stone-bege/60 shadow-xl" id="contact-form-panel">
            <h3 className="font-serif text-2xl font-bold text-gray-dark mb-6">
              Pedir Orçamento Gratuito
            </h3>

            {/* In-app submission messaging alerts */}
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center animate-fade-in" id="submit-success-alert">
                <CheckCircle2 className="h-10 w-10 text-green-500 mx-auto mb-4 stroke-[2]" />
                <h4 className="font-montserrat text-sm font-bold text-gray-dark uppercase tracking-wide">
                  Formulário Validado!
                </h4>
                <p className="font-sans text-xs text-stone-600 mt-2">
                  A abrir o seu chat do WhatsApp para enviar os detalhes técnicos diretamente ao arquiteto de plantão...
                </p>
                <div className="mt-4 flex items-center justify-center space-x-1.5 text-xs text-gold-primary font-bold">
                  <span className="animate-spin h-3.5 w-3.5 border-2 border-t-transparent border-gold-primary rounded-full" />
                  <span>A Redirecionar...</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" id="budget-form">
                
                {/* Form general validation errors */}
                {errorMessage && (
                  <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs px-4 py-3 rounded-lg flex items-center space-x-2 animate-pulse">
                    <AlertCircle className="h-4.5 w-4.5 text-amber-600 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-montserrat font-bold uppercase tracking-wider text-gray-dark mb-2">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Emídio Muchanga"
                      className="w-full bg-white border border-stone-bege px-4 py-3 rounded-xl text-sm font-sans text-gray-dark focus:outline-none focus:border-gold-primary focus:ring-3 focus:ring-gold-primary/20 transition-all placeholder:text-stone-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-montserrat font-bold uppercase tracking-wider text-gray-dark mb-2">
                      Número de Telefone / Whatsapp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ex: +258 834 666 316"
                      className="w-full bg-white border border-stone-bege px-4 py-3 rounded-xl text-sm font-sans text-gray-dark focus:outline-none focus:border-gold-primary focus:ring-3 focus:ring-gold-primary/20 transition-all placeholder:text-stone-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                  {/* Styled toggler for "Já tem terreno?" */}
                  <div>
                    <label className="block text-xs font-montserrat font-bold uppercase tracking-wider text-gray-dark mb-2">
                      Já Disponibiliza de Terreno?
                    </label>
                    <div className="grid grid-cols-2 bg-gray-light rounded-xl p-1 border border-stone-bege" id="toggle-hasland">
                      <button
                        type="button"
                        onClick={() => setHasLand('Sim')}
                        className={`py-2 rounded-lg font-montserrat text-xs font-extrabold uppercase transition-all ${
                          hasLand === 'Sim'
                            ? 'bg-gold-primary text-white shadow-sm'
                            : 'bg-transparent text-gray-medium hover:text-gray-dark'
                        }`}
                      >
                        Sim, Já tenho
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => setHasLand('Não')}
                        className={`py-2 rounded-lg font-montserrat text-xs font-extrabold uppercase transition-all ${
                          hasLand === 'Não'
                            ? 'bg-gold-primary text-white shadow-sm'
                            : 'bg-transparent text-gray-medium hover:text-gray-dark'
                        }`}
                      >
                        Não, Ainda não
                      </button>
                    </div>
                  </div>

                  {/* Dropdown for Type of Project */}
                  <div>
                    <label className="block text-xs font-montserrat font-bold uppercase tracking-wider text-gray-dark mb-1">
                      Tipo de Projecto Desejado
                    </label>
                    <span className="text-[10px] text-gray-medium font-sans block mb-2 leading-none">
                      Escolha o serviço principal
                    </span>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full bg-white border border-stone-bege px-4 py-3.5 rounded-xl text-xs sm:text-sm font-montserrat font-semibold text-gray-dark focus:outline-none focus:border-gold-primary focus:ring-3 focus:ring-gold-primary/20 transition-all cursor-pointer"
                    >
                      <option value="Moradia de Raiz">Moradia de Raiz (Duplex/Térrea)</option>
                      <option value="Remodelação & Ampliação">Remodelação ou Ampliação</option>
                      <option value="Projetos Técnicos (Plantas)">Apenas Plantas Técnicas</option>
                      <option value="Fiscalização de Obra">Fiscalização de Obra</option>
                      <option value="Arranjo Exterior e Jardim">Quintal, Piscina ou Jardim</option>
                      <option value="Consultoria">Consultoria e Estimativa de Custos</option>
                    </select>
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-xs font-montserrat font-bold uppercase tracking-wider text-gray-dark mb-2">
                    Gostaria de detalhar alguma ideia adicional? (Opcional)
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ex: Quero uma moradia duplex T4 com suite closet espaçosa, garagem na frente e varandas na sala principal..."
                    className="w-full bg-white border border-stone-bege px-4 py-3 rounded-xl text-sm font-sans text-gray-dark focus:outline-none focus:border-gold-primary focus:ring-3 focus:ring-gold-primary/20 transition-all placeholder:text-stone-300"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full shimmer-btn bg-gold-primary hover:bg-gold-light text-white font-montserrat font-extrabold text-sm uppercase tracking-widest py-4.5 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
                    id="submit-contact-btn"
                  >
                    Enviar Mensagem Direto Ao WhatsApp
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
