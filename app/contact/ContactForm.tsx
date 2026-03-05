'use client'

/**
 * app/contact/ContactForm.tsx
 * Formulaire de contact fonctionnel — appelle /api/contact.
 */

import { useState } from 'react'

interface FormData {
  nom: string
  prenom: string
  email: string
  telephone: string
  sujet: string
  message: string
}

const INITIAL: FormData = {
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  sujet: '',
  message: '',
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(INITIAL)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setFeedback('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const json = await res.json()

      if (res.ok) {
        setStatus('success')
        setFeedback(json.message || 'Message envoyé !')
        setForm(INITIAL)
      } else {
        setStatus('error')
        setFeedback(json.error || 'Une erreur est survenue.')
      }
    } catch {
      setStatus('error')
      setFeedback('Impossible de contacter le serveur. Veuillez réessayer.')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
      aria-label="Formulaire de contact"
      noValidate
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
            Nom <span aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={form.nom}
            onChange={handleChange}
            required
            autoComplete="family-name"
            disabled={status === 'loading'}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm disabled:opacity-60"
          />
        </div>
        <div>
          <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-1">
            Prénom <span aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="prenom"
            name="prenom"
            value={form.prenom}
            onChange={handleChange}
            required
            autoComplete="given-name"
            disabled={status === 'loading'}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm disabled:opacity-60"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          autoComplete="email"
          disabled={status === 'loading'}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm disabled:opacity-60"
        />
      </div>

      <div>
        <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-1">
          Téléphone
        </label>
        <input
          type="tel"
          id="telephone"
          name="telephone"
          value={form.telephone}
          onChange={handleChange}
          autoComplete="tel"
          disabled={status === 'loading'}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm disabled:opacity-60"
        />
      </div>

      <div>
        <label htmlFor="sujet" className="block text-sm font-medium text-gray-700 mb-1">
          Sujet <span aria-hidden="true">*</span>
        </label>
        <select
          id="sujet"
          name="sujet"
          value={form.sujet}
          onChange={handleChange}
          required
          disabled={status === 'loading'}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm bg-white disabled:opacity-60"
        >
          <option value="">Sélectionner un sujet</option>
          <option value="devis-alarme">Devis système d&apos;alarme</option>
          <option value="devis-videosurveillance">Devis vidéosurveillance</option>
          <option value="devis-acces">Devis contrôle d&apos;accès</option>
          <option value="devis-brouillard">Devis brouillard anti-intrusion</option>
          <option value="devis-portiques">Devis portiques antivols</option>
          <option value="sav">SAV / Maintenance</option>
          <option value="autre">Autre demande</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          required
          placeholder="Décrivez votre projet, la superficie à protéger, vos besoins spécifiques..."
          disabled={status === 'loading'}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm resize-none disabled:opacity-60"
        />
      </div>

      <p className="text-xs text-gray-500">
        * Champs obligatoires. Vos données sont traitées conformément à notre{' '}
        <a href="/confidentialite" className="text-orange-500 hover:underline">
          politique de confidentialité
        </a>
        .
      </p>

      {/* Feedback message */}
      {feedback && (
        <div
          role="alert"
          className={`px-4 py-3 rounded-xl text-sm font-medium ${
            status === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading' || status === 'success'}
        className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Envoi en cours...' : status === 'success' ? 'Message envoyé ✓' : 'Envoyer ma demande'}
      </button>
    </form>
  )
}
