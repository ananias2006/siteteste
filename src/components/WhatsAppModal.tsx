import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, Check, Copy, Cat } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface WhatsAppModalProps {
  isOpen: boolean;
  presetService?: string;
  onClose: () => void;
}

const CAT_PROFILES = [
  '1 gatinho',
  '2 gatinhos (mesma família)',
  '3+ gatinhos',
  'Filhote',
  'Gato idoso / Cuidados especiais',
];

const SERVICES_LIST = [
  'Hospedagem para Gatos',
  'Gatificação & Recreação',
  'Cuidados Especiais & Acompanhamento',
  'Conhecer o Cy Cat Hotel',
  'Agendar Visita ao Cy Cat Hotel',
  'Enviar Depoimento',
];

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen,
  presetService,
  onClose,
}) => {
  const [tutorName, setTutorName] = useState('');
  const [catName, setCatName] = useState('');
  const [catProfile, setCatProfile] = useState('1 gatinho');
  const [service, setService] = useState('Hospedagem para Gatos');
  const [vaccinesStatus, setVaccinesStatus] = useState('Sim, vacinas em dia');
  const [neuteredStatus, setNeuteredStatus] = useState<'Sim, castrado(a)' | 'Ainda não'>('Sim, castrado(a)');
  const [needsMedication, setNeedsMedication] = useState<'Não' | 'Sim'>('Não');
  const [medicationDetails, setMedicationDetails] = useState('');
  const [observations, setObservations] = useState('');
  const [errors, setErrors] = useState<{ tutorName?: string; catName?: string }>({});
  const [sentConfirmation, setSentConfirmation] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (presetService) {
      setService(presetService);
    }
  }, [presetService]);

  useEffect(() => {
    if (!isOpen) return;
    setSentConfirmation(false);
    setCopied(false);
    setErrors({});

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const buildWhatsAppMessage = () => {
    const lines = [
      'Olá! Gostaria de falar com o *Cy Cat Hotel*.',
      '',
      `*Tutor(a):* ${tutorName.trim()}`,
      `*Nome do(s) gatinho(s):* ${catName.trim()}`,
      `*Perfil:* ${catProfile}`,
      `*Interesse:* ${service}`,
      `*Castração:* ${neuteredStatus}`,
      `*Vacinas:* ${vaccinesStatus}`,
      `*Medicação:* ${
        needsMedication === 'Sim'
          ? `Sim${medicationDetails.trim() ? ` — ${medicationDetails.trim()}` : ''}`
          : 'Não precisa tomar remédio'
      }`,
    ];

    if (observations.trim()) {
      lines.push(`*Observações:* ${observations.trim()}`);
    }

    return lines.join('\n');
  };

  const isFormValid = tutorName.trim().length > 0 && catName.trim().length > 0;
  const whatsappUrl = `https://wa.me/5511980146039?text=${encodeURIComponent(
    buildWhatsAppMessage()
  )}`;

  const handleValidateAttempt = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const nextErrors: { tutorName?: string; catName?: string } = {};
    if (!tutorName.trim()) {
      nextErrors.tutorName = 'Informe o seu nome para continuarmos.';
    }
    if (!catName.trim()) {
      nextErrors.catName = 'Informe o nome do seu gatinho.';
    }

    if (Object.keys(nextErrors).length > 0) {
      e.preventDefault();
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSentConfirmation(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#2A0F19]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#FFF8FA] text-[#431B29] rounded-[2rem] shadow-2xl overflow-hidden my-auto border border-[#CC3E6B]/25"
          >
            {/* Modal Header */}
            <div className="bg-[#CC3E6B] text-white px-6 sm:px-8 py-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <AldeiaLogoEmblem size={44} />
                <div>
                  <h2
                    id="whatsapp-modal-title"
                    className="font-display font-bold text-lg sm:text-xl leading-tight"
                  >
                    Reserva via WhatsApp
                  </h2>
                  <p className="text-xs sm:text-sm text-white/95">
                    Conte um pouco sobre seu gatinho para prepararmos a melhor estadia
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar formulário"
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-[#431B29] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Body */}
            <div className="p-6 sm:p-8 max-h-[78vh] overflow-y-auto space-y-5">
              {/* Row 1: Tutor Name & Cat Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="tutor-name"
                    className="block text-sm font-semibold text-[#431B29] mb-1.5"
                  >
                    Seu nome *
                  </label>
                  <input
                    id="tutor-name"
                    type="text"
                    value={tutorName}
                    onChange={(e) => {
                      setTutorName(e.target.value);
                      if (errors.tutorName) setErrors((prev) => ({ ...prev, tutorName: undefined }));
                    }}
                    placeholder="Ex.: Juliana Martins"
                    className={`w-full px-4 py-3 rounded-xl bg-[#FFFDFD] border text-sm text-[#431B29] placeholder:text-[#6E4251]/60 focus:outline-none focus:ring-2 focus:ring-[#CC3E6B] ${
                      errors.tutorName ? 'border-red-500' : 'border-[#CC3E6B]/30'
                    }`}
                  />
                  {errors.tutorName && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.tutorName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cat-name"
                    className="block text-sm font-semibold text-[#431B29] mb-1.5"
                  >
                    Nome do(s) gatinho(s) *
                  </label>
                  <input
                    id="cat-name"
                    type="text"
                    value={catName}
                    onChange={(e) => {
                      setCatName(e.target.value);
                      if (errors.catName) setErrors((prev) => ({ ...prev, catName: undefined }));
                    }}
                    placeholder="Ex.: Luna, Mingau..."
                    className={`w-full px-4 py-3 rounded-xl bg-[#FFFDFD] border text-sm text-[#431B29] placeholder:text-[#6E4251]/60 focus:outline-none focus:ring-2 focus:ring-[#CC3E6B] ${
                      errors.catName ? 'border-red-500' : 'border-[#CC3E6B]/30'
                    }`}
                  />
                  {errors.catName && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.catName}</p>
                  )}
                </div>
              </div>

              {/* Row 2: Service & Neutered */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="service-select"
                    className="block text-sm font-semibold text-[#431B29] mb-1.5"
                  >
                    Serviço de interesse
                  </label>
                  <select
                    id="service-select"
                    value={
                      SERVICES_LIST.includes(service) || service.startsWith('Conhecer:')
                        ? service
                        : 'Hospedagem para Gatos'
                    }
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFDFD] border border-[#CC3E6B]/30 text-sm text-[#431B29] focus:outline-none focus:ring-2 focus:ring-[#CC3E6B]"
                  >
                    {service.startsWith('Conhecer:') && (
                      <option value={service}>{service}</option>
                    )}
                    {SERVICES_LIST.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#431B29] mb-1.5">
                    Castrado(a)?
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Sim, castrado(a)', 'Ainda não'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setNeuteredStatus(opt)}
                        className={`py-3 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          neuteredStatus === opt
                            ? 'bg-[#CC3E6B]/15 border-[#CC3E6B] text-[#431B29]'
                            : 'bg-[#FFFDFD] border-[#CC3E6B]/25 text-[#6E4251]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 3: Cat Profile */}
              <div>
                <span className="block text-sm font-semibold text-[#431B29] mb-1.5">
                  Quantidade e perfil felino
                </span>
                <div className="flex flex-wrap gap-2">
                  {CAT_PROFILES.map((profile) => (
                    <button
                      key={profile}
                      type="button"
                      onClick={() => setCatProfile(profile)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                        catProfile === profile
                          ? 'bg-[#431B29] text-white border-[#431B29]'
                          : 'bg-[#FFFDFD] text-[#431B29]/85 border-[#CC3E6B]/25 hover:border-[#CC3E6B]'
                      }`}
                    >
                      {profile}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 4: Vaccines & Medications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <span className="block text-sm font-semibold text-[#431B29] mb-1.5">
                    Vacinas em dia?
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {['Sim, vacinas em dia', 'Em atualização / Dúvida'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setVaccinesStatus(status)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          vaccinesStatus === status
                            ? 'bg-[#CC3E6B]/15 border-[#CC3E6B] text-[#431B29]'
                            : 'bg-[#FFFDFD] border-[#CC3E6B]/25 text-[#6E4251]'
                        }`}
                      >
                        {status === 'Sim, vacinas em dia' ? 'Sim, em dia' : 'Em atualização'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#431B29] mb-1.5">
                    Precisa tomar algum remédio?
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Não', 'Sim'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setNeedsMedication(opt)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          needsMedication === opt
                            ? 'bg-[#CC3E6B]/15 border-[#CC3E6B] text-[#431B29]'
                            : 'bg-[#FFFDFD] border-[#CC3E6B]/25 text-[#6E4251]'
                        }`}
                      >
                        {opt === 'Sim' ? 'Sim, usa medicação' : 'Não precisa'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Conditional Medication Input */}
              {needsMedication === 'Sim' && (
                <div>
                  <label
                    htmlFor="medication-details"
                    className="block text-sm font-semibold text-[#431B29] mb-1.5"
                  >
                    Qual remédio e horários?
                  </label>
                  <input
                    id="medication-details"
                    type="text"
                    value={medicationDetails}
                    onChange={(e) => setMedicationDetails(e.target.value)}
                    placeholder="Ex.: Nome da medicação, dose e horário"
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFDFD] border border-[#CC3E6B]/45 text-sm text-[#431B29] placeholder:text-[#6E4251]/60 focus:outline-none focus:ring-2 focus:ring-[#CC3E6B]"
                  />
                </div>
              )}

              {/* Row 5: Observations */}
              <div>
                <label
                  htmlFor="pet-observations"
                  className="block text-sm font-semibold text-[#431B29] mb-1.5"
                >
                  Alguma observação especial?
                </label>
                <textarea
                  id="pet-observations"
                  rows={3}
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  placeholder="Ex.: Datas de entrada e saída, ração preferida, temperamento do gatinho..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFDFD] border border-[#CC3E6B]/30 text-sm text-[#431B29] placeholder:text-[#6E4251]/60 focus:outline-none focus:ring-2 focus:ring-[#CC3E6B] resize-none"
                />
              </div>

              {/* Confirmation notice if user already clicked */}
              {sentConfirmation && isFormValid && (
                <div className="p-4 rounded-2xl bg-[#FCEEF2] border border-[#CC3E6B]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#431B29]">
                    <Cat className="w-4 h-4 text-[#CC3E6B] shrink-0 mt-0.5" />
                    <span>
                      Mensagem pronta para envio ao WhatsApp <strong>(11) 98014-6039</strong>.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFDFD] text-xs font-semibold text-[#431B29] border border-[#CC3E6B]/30 hover:bg-white transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copiado!' : 'Copiar texto'}</span>
                  </button>
                </div>
              )}

              {/* Submit / Direct WhatsApp Link */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-[#6E4251]">
                  Atendimento direto no WhatsApp: <strong className="tabular-nums">(11) 98014-6039</strong>
                </p>
                <a
                  href={isFormValid ? whatsappUrl : '#whatsapp-enviar'}
                  target={isFormValid ? '_blank' : undefined}
                  rel={isFormValid ? 'noopener noreferrer' : undefined}
                  onClick={handleValidateAttempt}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#CC3E6B] hover:bg-[#B02E58] text-white font-bold text-sm sm:text-base rounded-full shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Enviar no WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
