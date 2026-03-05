'use client'

import { useState } from 'react'
import Link from 'next/link'

// ============================================================
// Types
// ============================================================
interface QuestionDef {
  id: string
  category: string
  question: string
  options: { label: string; icon: React.ReactNode }[]
  multiple?: boolean
}

type Answers = Record<string, string | string[]>

// ============================================================
// Icones SVG
// ============================================================
const Icon = ({ d, className = 'w-6 h-6' }: { d: string; className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
)

const icons = {
  home: <Icon d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />,
  building: <Icon d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />,
  shop: <Icon d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.15c0 .415.336.75.75.75z" />,
  other: <Icon d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />,
  primary: <Icon d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />,
  secondary: <Icon d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />,
  key: <Icon d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />,
  arrowDown: <Icon d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />,
  arrowUpDown: <Icon d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />,
  arrowUp: <Icon d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />,
  door: <Icon d="M3 21h18M5.25 21V3.75a.75.75 0 01.75-.75h12a.75.75 0 01.75.75V21M15.75 10.5h.008v.008h-.008V10.5z" />,
  alarm: <Icon d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />,
  camera: <Icon d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z M15 12.75a3 3 0 11-6 0 3 3 0 016 0z" />,
  lock: <Icon d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />,
  fog: <Icon d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />,
  gate: <Icon d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />,
  clipboard: <Icon d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H10.5A2.25 2.25 0 008.148 4.008m-5.8 0c-.065.21-.1.433-.1.664V18a2.25 2.25 0 002.25 2.25h3" />,
  pencil: <Icon d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />,
  envelope: <Icon d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />,
  check: <Icon d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
}

// ============================================================
// Questions de simulation (Étape 1)
// ============================================================
const QUESTIONS: QuestionDef[] = [
  {
    id: 'logement',
    category: 'Logement',
    question: 'Quel type d\'habitation souhaitez-vous protéger ?',
    options: [
      { label: 'Maison', icon: icons.home },
      { label: 'Appartement', icon: icons.building },
      { label: 'Local professionnel', icon: icons.shop },
      { label: 'Autre', icon: icons.other },
    ],
  },
  {
    id: 'residence',
    category: 'Résidence',
    question: 'Quel type de résidence ?',
    options: [
      { label: 'Principale', icon: icons.primary },
      { label: 'Secondaire', icon: icons.secondary },
      { label: 'Location', icon: icons.key },
    ],
  },
  {
    id: 'etage',
    category: 'Étage',
    question: 'À quel étage se situe votre bien ?',
    options: [
      { label: 'Rez-de-chaussée', icon: icons.arrowDown },
      { label: 'Étage intermédiaire', icon: icons.arrowUpDown },
      { label: 'Dernier étage', icon: icons.arrowUp },
      { label: 'Maison individuelle', icon: icons.home },
    ],
  },
  {
    id: 'pieces',
    category: 'Pièces',
    question: 'Combien de pièces souhaitez-vous protéger ?',
    options: [
      { label: '1 à 2 pièces', icon: icons.door },
      { label: '3 à 4 pièces', icon: icons.door },
      { label: '5 à 6 pièces', icon: icons.door },
      { label: '7 pièces ou plus', icon: icons.door },
    ],
  },
  {
    id: 'acces',
    category: 'Accès',
    question: 'Combien d\'accès (portes et fenêtres) à protéger ?',
    options: [
      { label: '1 à 3', icon: icons.lock },
      { label: '4 à 6', icon: icons.lock },
      { label: '7 à 10', icon: icons.lock },
      { label: 'Plus de 10', icon: icons.lock },
    ],
  },
  {
    id: 'besoins',
    category: 'Besoins',
    question: 'Quels systèmes de sécurité vous intéressent ?',
    multiple: true,
    options: [
      { label: 'Alarme anti-intrusion', icon: icons.alarm },
      { label: 'Vidéosurveillance', icon: icons.camera },
      { label: 'Contrôle d\'accès', icon: icons.lock },
      { label: 'Brouillard anti-intrusion', icon: icons.fog },
      { label: 'Portiques antivols', icon: icons.gate },
    ],
  },
]

const STEPS = [
  { label: 'Simulation', icon: icons.clipboard },
  { label: 'Informations', icon: icons.pencil },
  { label: 'Contact', icon: icons.envelope },
]

// ============================================================
// Composant principal
// ============================================================
export default function DevisWizard() {
  const [step, setStep] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [infos, setInfos] = useState({ superficie: '', budget: '', commentaires: '' })
  const [contact, setContact] = useState({ nom: '', prenom: '', email: '', telephone: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const currentQuestion = QUESTIONS[questionIndex]

  const selectOption = (questionId: string, label: string, multiple?: boolean) => {
    setAnswers((prev) => {
      if (multiple) {
        const current = (prev[questionId] as string[]) || []
        if (current.includes(label)) {
          return { ...prev, [questionId]: current.filter((l) => l !== label) }
        }
        return { ...prev, [questionId]: [...current, label] }
      }
      return { ...prev, [questionId]: label }
    })
  }

  const isSelected = (questionId: string, label: string) => {
    const val = answers[questionId]
    if (Array.isArray(val)) return val.includes(label)
    return val === label
  }

  const canGoNext = () => {
    if (step === 0) {
      const val = answers[currentQuestion.id]
      if (!val) return false
      if (Array.isArray(val) && val.length === 0) return false
      return true
    }
    return true
  }

  const goNextQuestion = () => {
    if (step === 0) {
      if (questionIndex < QUESTIONS.length - 1) {
        setQuestionIndex((i) => i + 1)
      } else {
        setStep(1)
      }
    } else if (step === 1) {
      setStep(2)
    }
  }

  const goPrevQuestion = () => {
    if (step === 0 && questionIndex > 0) {
      setQuestionIndex((i) => i - 1)
    } else if (step === 1) {
      setStep(0)
      setQuestionIndex(QUESTIONS.length - 1)
    } else if (step === 2) {
      setStep(1)
    }
  }

  const handleSubmit = async () => {
    if (!contact.nom || !contact.prenom || !contact.email) {
      setFeedback('Veuillez remplir tous les champs obligatoires.')
      setStatus('error')
      return
    }

    setStatus('loading')
    setFeedback('')

    const simulationLines = QUESTIONS.map((q) => {
      const val = answers[q.id]
      const answer = Array.isArray(val) ? val.join(', ') : val || 'Non renseigné'
      return `${q.category} : ${answer}`
    })

    const fullMessage = [
      '=== SIMULATION DEVIS EN LIGNE ===',
      '',
      ...simulationLines,
      '',
      `Superficie : ${infos.superficie || 'Non renseignée'}`,
      `Budget : ${infos.budget || 'Non renseigné'}`,
      infos.commentaires ? `Commentaires : ${infos.commentaires}` : '',
      '',
      '=== MESSAGE ===',
      contact.message || '(Aucun message supplémentaire)',
    ]
      .filter(Boolean)
      .join('\n')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: contact.nom,
          prenom: contact.prenom,
          email: contact.email,
          telephone: contact.telephone,
          sujet: 'devis-simulation',
          message: fullMessage,
        }),
      })

      const json = await res.json()

      if (res.ok) {
        setStatus('success')
        setFeedback(json.message || 'Votre demande de devis a bien été envoyée !')
      } else {
        setStatus('error')
        setFeedback(json.error || 'Une erreur est survenue.')
      }
    } catch {
      setStatus('error')
      setFeedback('Impossible de contacter le serveur. Veuillez réessayer.')
    }
  }

  // ============================================================
  // Rendu
  // ============================================================
  return (
    <div className="pt-32 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold tracking-widest uppercase text-sm mb-3">
            Devis en ligne
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Simulez votre devis gratuitement
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Répondez à quelques questions pour recevoir une estimation personnalisée sous 24h.
          </p>
        </div>

        {/* Barre de progression (3 étapes) */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10">
          {STEPS.map((s, i) => (
            <div key={s.label} className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => {
                  if (i < step) setStep(i)
                }}
                className={`flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full text-sm font-medium transition-all ${
                  i === step
                    ? 'bg-orange-500 text-white shadow-md'
                    : i < step
                      ? 'bg-orange-100 text-orange-700 hover:bg-orange-200 cursor-pointer'
                      : 'bg-gray-100 text-gray-400 cursor-default'
                }`}
                disabled={i > step}
              >
                <span className="w-5 h-5">{s.icon}</span>
                <span className="hidden sm:inline">{s.label}</span>
                <span className="sm:hidden">{i + 1}</span>
              </button>
              {i < STEPS.length - 1 && (
                <div className={`w-8 sm:w-12 h-0.5 ${i < step ? 'bg-orange-400' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Contenu principal */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          {step === 0 && (
            <aside className="hidden lg:block">
              <div className="bg-gray-50 rounded-2xl p-5 sticky top-40">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                  Progression
                </h3>
                <ul className="space-y-1">
                  {QUESTIONS.map((q, i) => {
                    const answered = !!answers[q.id] && (!Array.isArray(answers[q.id]) || (answers[q.id] as string[]).length > 0)
                    const isCurrent = i === questionIndex
                    return (
                      <li key={q.id}>
                        <button
                          onClick={() => setQuestionIndex(i)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                            isCurrent
                              ? 'bg-orange-500 text-white font-semibold shadow-sm'
                              : answered
                                ? 'text-gray-700 hover:bg-gray-100'
                                : 'text-gray-400 hover:bg-gray-100'
                          }`}
                        >
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                            isCurrent
                              ? 'bg-white/20 text-white'
                              : answered
                                ? 'bg-orange-100 text-orange-600'
                                : 'bg-gray-200 text-gray-400'
                          }`}>
                            {answered && !isCurrent ? (
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                              </svg>
                            ) : (
                              i + 1
                            )}
                          </span>
                          <span>{q.category}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </aside>
          )}

          {/* Zone principale */}
          <div className={step === 0 ? 'lg:col-span-3' : 'lg:col-span-4'}>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 min-h-[400px] flex flex-col">

              {/* ===== ÉTAPE 0 : SIMULATION ===== */}
              {step === 0 && (
                <>
                  {/* Progression mobile */}
                  <div className="flex items-center gap-2 mb-6 lg:hidden overflow-x-auto pb-2">
                    {QUESTIONS.map((q, i) => {
                      const answered = !!answers[q.id] && (!Array.isArray(answers[q.id]) || (answers[q.id] as string[]).length > 0)
                      return (
                        <button
                          key={q.id}
                          onClick={() => setQuestionIndex(i)}
                          className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                            i === questionIndex
                              ? 'bg-orange-500 text-white'
                              : answered
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          {q.category}
                        </button>
                      )
                    })}
                  </div>

                  {/* Question */}
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-orange-500 uppercase tracking-wider mb-2">
                      Question {questionIndex + 1} / {QUESTIONS.length}
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
                      {currentQuestion.question}
                    </h2>
                    {currentQuestion.multiple && (
                      <p className="text-sm text-gray-500 mb-4">Vous pouvez sélectionner plusieurs options.</p>
                    )}

                    {/* Options */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentQuestion.options.map((opt) => {
                        const selected = isSelected(currentQuestion.id, opt.label)
                        return (
                          <button
                            key={opt.label}
                            onClick={() => selectOption(currentQuestion.id, opt.label, currentQuestion.multiple)}
                            className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                              selected
                                ? 'border-orange-500 bg-orange-50 shadow-sm'
                                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                            }`}
                          >
                            <span className={`flex-shrink-0 ${selected ? 'text-orange-500' : 'text-gray-400'}`}>
                              {opt.icon}
                            </span>
                            <span className={`font-medium ${selected ? 'text-orange-700' : 'text-gray-700'}`}>
                              {opt.label}
                            </span>
                            {selected && (
                              <span className="ml-auto text-orange-500">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* ===== ÉTAPE 1 : INFORMATIONS ===== */}
              {step === 1 && (
                <div className="flex-1">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                    Informations complémentaires
                  </h2>
                  <p className="text-gray-500 mb-8">
                    Aidez-nous à affiner votre estimation.
                  </p>

                  {/* Récap des choix */}
                  <div className="bg-gray-50 rounded-xl p-5 mb-8">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
                      Récapitulatif de votre simulation
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {QUESTIONS.map((q) => {
                        const val = answers[q.id]
                        const display = Array.isArray(val) ? val.join(', ') : val || '—'
                        return (
                          <div key={q.id} className="bg-white rounded-lg p-3 border border-gray-100">
                            <p className="text-xs font-semibold text-orange-500 mb-1">{q.category}</p>
                            <p className="text-sm text-gray-800 font-medium">{display}</p>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Champs infos */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="superficie" className="block text-sm font-medium text-gray-700 mb-1">
                        Superficie estimée (m²)
                      </label>
                      <input
                        type="text"
                        id="superficie"
                        value={infos.superficie}
                        onChange={(e) => setInfos((p) => ({ ...p, superficie: e.target.value }))}
                        placeholder="Ex: 80 m²"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">
                        Budget envisagé
                      </label>
                      <select
                        id="budget"
                        value={infos.budget}
                        onChange={(e) => setInfos((p) => ({ ...p, budget: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm bg-white"
                      >
                        <option value="">Sélectionner</option>
                        <option value="Moins de 500€">Moins de 500 €</option>
                        <option value="500€ - 1000€">500 € - 1 000 €</option>
                        <option value="1000€ - 2000€">1 000 € - 2 000 €</option>
                        <option value="2000€ - 5000€">2 000 € - 5 000 €</option>
                        <option value="Plus de 5000€">Plus de 5 000 €</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="commentaires" className="block text-sm font-medium text-gray-700 mb-1">
                      Commentaires ou précisions
                    </label>
                    <textarea
                      id="commentaires"
                      value={infos.commentaires}
                      onChange={(e) => setInfos((p) => ({ ...p, commentaires: e.target.value }))}
                      rows={3}
                      placeholder="Détails supplémentaires sur votre projet..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm resize-none"
                    />
                  </div>
                </div>
              )}

              {/* ===== ÉTAPE 2 : CONTACT ===== */}
              {step === 2 && (
                <div className="flex-1">
                  {status === 'success' ? (
                    <div className="text-center py-12">
                      <div className="text-orange-500 flex justify-center mb-4">
                        <svg className="w-16 h-16" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-3">Demande envoyée !</h2>
                      <p className="text-gray-600 mb-8 max-w-md mx-auto">{feedback}</p>
                      <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition-colors"
                      >
                        Retour à l&apos;accueil
                      </Link>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                        Vos coordonnées
                      </h2>
                      <p className="text-gray-500 mb-8">
                        Nous vous recontacterons sous 24h avec votre estimation personnalisée.
                      </p>

                      <div className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
                              Nom <span className="text-red-400">*</span>
                            </label>
                            <input
                              type="text"
                              id="nom"
                              value={contact.nom}
                              onChange={(e) => setContact((p) => ({ ...p, nom: e.target.value }))}
                              required
                              autoComplete="family-name"
                              disabled={status === 'loading'}
                              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm disabled:opacity-60"
                            />
                          </div>
                          <div>
                            <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-1">
                              Prénom <span className="text-red-400">*</span>
                            </label>
                            <input
                              type="text"
                              id="prenom"
                              value={contact.prenom}
                              onChange={(e) => setContact((p) => ({ ...p, prenom: e.target.value }))}
                              required
                              autoComplete="given-name"
                              disabled={status === 'loading'}
                              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm disabled:opacity-60"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="email"
                            id="contact-email"
                            value={contact.email}
                            onChange={(e) => setContact((p) => ({ ...p, email: e.target.value }))}
                            required
                            autoComplete="email"
                            disabled={status === 'loading'}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm disabled:opacity-60"
                          />
                        </div>

                        <div>
                          <label htmlFor="contact-telephone" className="block text-sm font-medium text-gray-700 mb-1">
                            Téléphone
                          </label>
                          <input
                            type="tel"
                            id="contact-telephone"
                            value={contact.telephone}
                            onChange={(e) => setContact((p) => ({ ...p, telephone: e.target.value }))}
                            autoComplete="tel"
                            disabled={status === 'loading'}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm disabled:opacity-60"
                          />
                        </div>

                        <div>
                          <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1">
                            Message complémentaire
                          </label>
                          <textarea
                            id="contact-message"
                            value={contact.message}
                            onChange={(e) => setContact((p) => ({ ...p, message: e.target.value }))}
                            rows={3}
                            placeholder="Précisions sur votre demande..."
                            disabled={status === 'loading'}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm resize-none disabled:opacity-60"
                          />
                        </div>

                        <p className="text-xs text-gray-500">
                          * Champs obligatoires. Vos données sont traitées conformément à notre{' '}
                          <Link href="/confidentialite" className="text-orange-500 hover:underline">
                            politique de confidentialité
                          </Link>
                          .
                        </p>
                      </div>

                      {feedback && status === 'error' && (
                        <div className="mt-4 px-4 py-3 rounded-xl text-sm font-medium bg-red-50 text-red-800 border border-red-200" role="alert">
                          {feedback}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* ===== BOUTONS NAVIGATION ===== */}
              {status !== 'success' && (
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                  <button
                    onClick={goPrevQuestion}
                    disabled={step === 0 && questionIndex === 0}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Précédent
                  </button>

                  {step === 2 ? (
                    <button
                      onClick={handleSubmit}
                      disabled={status === 'loading'}
                      className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-orange-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
                    >
                      {status === 'loading' ? 'Envoi en cours...' : 'Envoyer ma demande'}
                      {status !== 'loading' && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={goNextQuestion}
                      disabled={!canGoNext()}
                      className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-orange-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
                    >
                      Question suivante
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
