'use client'

/**
 * components/layout/Header.tsx
 * Migration fidèle depuis Header.jsx + MegaMenu.jsx + MobileMenu.jsx
 * React Router → Next.js Link / usePathname
 * useHeaderSettings / useMenuState supprimés → données passées en props
 */

import React, { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '@/components/ui/ThemeProvider'

// ─── Types ─────────────────────────────────────────────────────────────────────

interface WPMenuItem {
  id: number
  title: string
  url: string
  slug?: string
  children?: WPMenuItem[]
}

interface MegaMenuGroup {
  group_title: string
  lien_titre_du_groupe?: string
  // ACF peut retourner false au lieu d'un tableau vide
  group_links: { link_label: string; link_url: string }[] | false | null
  links?: { name: string; href: string }[]
}

interface MegaMenuItem {
  menu_label: string
  menu_link?: string
  // ACF peut retourner false au lieu d'un tableau vide
  dropdown_groups?: MegaMenuGroup[] | false | null
  // CTA buttons from WordPress ACF
  titre_button?: string
  button_de_menu?: string
  titre_button_2?: string
  button_de_menu_2?: string
}

interface HeaderProps {
  menus?: WPMenuItem[]
  megaMenus?: MegaMenuItem[]
  contactEmail?: string
  contactAddress?: string
  contactPhone?: string
  logo?: string
}

// ─── URL conversion ─────────────────────────────────────────────────────────────

function convertUrl(url: string): string {
  if (!url || url === '#' || url === '') return '#'
  try {
    if (url.startsWith('/')) return url
    if (url.startsWith('http')) {
      const parsed = new URL(url)
      const pathname = parsed.pathname.replace(/\/$/, '')
      if (!pathname || pathname === '') return '#'
      return pathname
    }
    return `/${url.replace(/^\//, '').replace(/\/$/, '')}`
  } catch {
    return '#'
  }
}

function getMenuUrl(label: string, menuLink?: string): string {
  if (menuLink && menuLink !== '#' && menuLink !== '') return convertUrl(menuLink)
  return `/${label.toLowerCase().replace(/\s+/g, '-')}`
}

// ─── Normalize megaMenu groups so links always have { name, href } ──────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function safeLinks(raw: any): { name: string; href: string }[] {
  const result: { name: string; href: string }[] = []
  if (!Array.isArray(raw)) return result
  for (let i = 0; i < raw.length; i++) {
    const l = raw[i]
    if (l && typeof l === 'object') {
      const name = String(l.link_label ?? '').trim()
      if (!name) continue
      const href = convertUrl(String(l.link_url ?? ''))
      result.push({ name, href })
    }
  }
  return result
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeGroups(groups: any[]): Array<{ group_title: string; lien_titre_du_groupe?: string; links: { name: string; href: string }[] }> {
  const result: Array<{ group_title: string; lien_titre_du_groupe?: string; links: { name: string; href: string }[] }> = []
  if (!Array.isArray(groups)) return result
  for (let i = 0; i < groups.length; i++) {
    const g = groups[i]
    if (!g || typeof g !== 'object') continue
    const links = Array.isArray(g.links)
      ? g.links.filter((l: { name?: string }) => l.name && l.name.trim() !== '')
      : safeLinks(g.group_links)
    result.push({
      group_title: String(g.group_title ?? ''),
      lien_titre_du_groupe: g.lien_titre_du_groupe,
      links,
    })
  }
  return result
}

// ─── Build subMenus map (menuIndex → groups[]) ──────────────────────────────────

function buildSubMenus(megaMenus: MegaMenuItem[]): Record<number, ReturnType<typeof normalizeGroups>> {
  const map: Record<number, ReturnType<typeof normalizeGroups>> = {}
  if (!Array.isArray(megaMenus)) return map
  megaMenus.forEach((menu, index) => {
    const menuIndex = index + 1
    if (Array.isArray(menu.dropdown_groups) && menu.dropdown_groups.length > 0) {
      map[menuIndex] = normalizeGroups(menu.dropdown_groups)
    }
  })
  return map
}

// ─── ContactBar ─────────────────────────────────────────────────────────────────

const ContactBar = React.memo(function ContactBar({
  contactEmail,
  contactAddress,
  toggleTheme,
  isDark,
}: {
  contactEmail: string
  contactAddress: string
  toggleTheme: () => void
  isDark: boolean
}) {
  return (
    <div
      className={`text-white py-3 px-4 hidden md:block ${
        isDark ? 'bg-gray-800' : 'bg-gray-800'
      }`}
      role="banner"
      aria-label="Informations de contact et réseaux sociaux"
    >
      <div className="container mx-auto flex justify-between items-center text-sm">
        {/* Email à gauche */}
        <div className="flex items-center space-x-2">
          <svg className="w-4 h-4 text-gonext-orange" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
          </svg>
          <a
            href={`mailto:${contactEmail}`}
            className="font-poppins hover:text-gonext-orange transition-colors focus:outline-none focus:ring-2 focus:ring-gonext-orange focus:ring-offset-2 focus:ring-offset-gray-800 rounded"
            aria-label={`Envoyer un email à ${contactEmail}`}
            tabIndex={0}
          >
            {contactEmail}
          </a>
        </div>

        {/* Adresse au centre */}
        <div className="hidden lg:flex items-center space-x-2">
          <svg className="w-4 h-4 text-gonext-orange" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span className="font-poppins" aria-label={`Adresse : ${contactAddress}`}>{contactAddress}</span>
        </div>

        {/* Réseaux sociaux et thème à droite */}
        <div className="flex items-center space-x-4">
          <span className="font-poppins font-medium hidden lg:inline">Contact</span>
          <div className="flex space-x-2">
            <a
              href="#"
              className="w-8 h-8 bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 rounded"
              aria-label="Suivez-nous sur Facebook"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  e.currentTarget.click()
                }
              }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="#"
              className="w-8 h-8 bg-blue-500 flex items-center justify-center text-white hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-gray-800 rounded"
              aria-label="Suivez-nous sur LinkedIn"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  e.currentTarget.click()
                }
              }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>

            {/* Bouton de basculement du thème */}
            <button
              onClick={toggleTheme}
              className="w-8 h-8 bg-gonext-orange flex items-center justify-center text-white hover:bg-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-gonext-orange focus:ring-offset-2 focus:ring-offset-gray-800 rounded"
              title={isDark ? 'Mode clair' : 'Mode sombre'}
              aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
              aria-pressed={isDark}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  toggleTheme()
                }
              }}
            >
              {isDark ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
})

// ─── MegaMenuDropdown ───────────────────────────────────────────────────────────

interface NormalizedGroup {
  group_title: string
  lien_titre_du_groupe?: string
  links: { name: string; href: string }[]
}

const MegaMenuDropdown = React.memo(function MegaMenuDropdown({
  subMenus,
  menuIndex,
  activeMenuIndex,
  getMenuButtons,
  headerHeight,
  onMouseEnter,
  onMouseLeave,
  onClose,
  isDark,
}: {
  subMenus: Record<number, NormalizedGroup[]>
  menuIndex: number
  activeMenuIndex: number | null
  getMenuButtons: (idx: number) => { title1: string; url1: string; title2: string; url2: string }
  headerHeight: number
  onMouseEnter: () => void
  onMouseLeave: () => void
  onClose: () => void
  isDark: boolean
}) {
  const router = useRouter()
  const currentButtons = getMenuButtons(activeMenuIndex ?? 1)

  // Navigation programmatique pour éviter les conflits motion.div / Link
  const navigateTo = useCallback((href: string) => {
    if (href && href !== '#') {
      onClose()
      router.push(href)
    }
  }, [onClose, router])

  const groups = subMenus[menuIndex] ?? []
  const colCount = Math.min(groups.length, 4)
  const colClass = colCount <= 2 ? 'w-1/2' : colCount === 3 ? 'w-1/3' : 'w-1/4'

  return (
    <motion.div
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ duration: 0.15 }}
      className={`fixed mt-2 rounded-lg shadow-2xl border z-[1000] ${
        isDark
          ? 'bg-gray-800 border-gray-700'
          : 'bg-white border-gray-200'
      }`}
      style={{
        top: `${headerHeight}px`,
        left: '0',
        right: '0',
        margin: '0 auto',
        width: groups.length > 4 ? '1200px' : '1000px',
        maxWidth: '95vw',
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="p-6">
        <div className="w-full max-w-6xl mx-auto">
          <div className="flex flex-wrap">
            {groups.map((group, groupIndex) => (
              <motion.div
                key={groupIndex}
                className={`${colClass} px-3 mb-4`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: groupIndex * 0.1 }}
              >
                {group.group_title && (
                  <motion.h4
                    className="font-poppins font-bold text-xs text-gonext-orange text-left border-b border-gonext-orange/30 pb-2 mb-3"
                    whileHover={{ scale: 1.02 }}
                  >
                    {group.lien_titre_du_groupe && convertUrl(group.lien_titre_du_groupe) !== '#' ? (
                      <span
                        className="hover:text-orange-400 transition-colors cursor-pointer"
                        onClick={() => navigateTo(convertUrl(group.lien_titre_du_groupe!))}
                      >
                        <span className="flex items-center gap-2">
                          {group.group_title}
                          <i
                            className="bx bx-chevron-right"
                            style={{ color: '#f97316', fontSize: '26px', marginLeft: '6px', opacity: '0.8' }}
                          />
                        </span>
                      </span>
                    ) : (
                      group.group_title
                    )}
                  </motion.h4>
                )}

                <div className="space-y-1">
                  {group.links.map((link, linkIndex) => (
                    <motion.div
                      key={linkIndex}
                      className={`font-poppins text-xs font-medium transition-all duration-200 rounded group px-3 py-2 text-left cursor-pointer ${
                        isDark
                          ? 'text-gray-300 hover:text-white hover:bg-gonext-orange'
                          : 'text-gray-700 hover:text-white hover:bg-gonext-orange'
                      }`}
                      whileHover={{ x: 4, transition: { duration: 0.2 } }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: groupIndex * 0.1 + linkIndex * 0.05 }}
                      onClick={() => navigateTo(link.href)}
                    >
                      <span className="group-hover:font-semibold transition-all text-xs">
                        {link.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* Footer du mega menu */}
      <motion.div
        className={`border-t p-4 text-center ${
          isDark
            ? 'bg-gray-900 border-gray-700'
            : 'bg-gray-50 border-gray-200'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex justify-center items-center space-x-3 flex-wrap">
          <motion.div
            className="inline-flex items-center space-x-1 font-poppins bg-gray-700 text-white px-4 py-2 font-bold text-xs rounded hover:bg-gray-800 transition-all duration-200 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigateTo('/produits')}
          >
            <span>CATALOGUE DE PRODUITS</span>
          </motion.div>

          {currentButtons.url1 && currentButtons.url1 !== '' && currentButtons.url1 !== '#' && (
            <motion.div
              className="inline-flex items-center space-x-1 font-poppins bg-gray-700 text-white px-4 py-2 font-bold text-xs rounded hover:bg-gray-800 transition-all duration-200 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigateTo(convertUrl(currentButtons.url1))}
            >
              <span>{currentButtons.title1}</span>
            </motion.div>
          )}

          {currentButtons.url2 && currentButtons.url2 !== '' && currentButtons.url2 !== '#' && (
            <motion.div
              className="inline-flex items-center space-x-1 font-poppins bg-gray-700 text-white px-4 py-2 font-bold text-xs rounded hover:bg-gray-800 transition-all duration-200 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigateTo(convertUrl(currentButtons.url2))}
            >
              <span>{currentButtons.title2}</span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
})

// ─── ContactInfoDesktop ─────────────────────────────────────────────────────────

const ContactInfoDesktop = React.memo(function ContactInfoDesktop({
  isDark,
  contactPhone,
}: {
  isDark: boolean
  contactPhone: string
}) {
  return (
    <div className="hidden lg:flex items-center space-x-6">
      <div className="text-right">
        <div className={`font-poppins text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Du lundi au vendredi de 8h00 à 19h00
        </div>
        <div className="flex items-center justify-end space-x-3">
          <motion.div
            className="w-12 h-12 bg-gonext-orange rounded-full flex items-center justify-center text-white"
            whileHover={{
              scale: 1.1,
              rotate: [0, -10, 10, 0],
              boxShadow: '0 0 20px rgba(242, 132, 0, 0.4)',
            } as any}
            transition={{ duration: 0.3 }}
          >
            <motion.svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 20 20"
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ scale: { duration: 0.2 }, rotate: { duration: 0.8, ease: 'easeInOut' } }}
            >
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </motion.svg>
          </motion.div>
          <motion.a
            href={`tel:+33${contactPhone.replace(/[^0-9]/g, '')}`}
            className={`font-poppins font-bold text-xl transition-colors ${
              isDark
                ? 'text-gray-300 hover:text-gonext-orange'
                : 'text-gray-700 hover:text-gonext-orange'
            }`}
            whileHover={{ scale: 1.05 }}
          >
            {contactPhone}
          </motion.a>
        </div>
      </div>
      <Link
        href="/devis"
        className="font-poppins bg-gonext-orange text-white px-6 py-3 font-bold text-sm hover:bg-orange-600 transition-colors"
      >
        <motion.span
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="inline-block"
        >
          DEVIS EN LIGNE
        </motion.span>
      </Link>
    </div>
  )
})

// ─── MobileControls ─────────────────────────────────────────────────────────────

const MobileControls = React.memo(function MobileControls({
  isDark,
  toggleTheme,
  mobileOpen,
  toggleMobileOpen,
  contactPhone,
}: {
  isDark: boolean
  toggleTheme: () => void
  mobileOpen: boolean
  toggleMobileOpen: () => void
  contactPhone: string
}) {
  return (
    <div className="flex lg:hidden items-center space-x-3">
      {/* Téléphone mobile */}
      <motion.a
        href={`tel:+33${contactPhone.replace(/[^0-9]/g, '')}`}
        className="flex items-center space-x-2"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="w-10 h-10 bg-gonext-orange rounded-full flex items-center justify-center text-white"
          whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0], boxShadow: '0 0 15px rgba(242, 132, 0, 0.4)' } as any}
          transition={{ duration: 0.3 }}
        >
          <motion.svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 20 20"
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ scale: { duration: 0.2 }, rotate: { duration: 0.6, ease: 'easeInOut' } }}
          >
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </motion.svg>
        </motion.div>
        <span className={`font-poppins font-bold text-sm md:text-base hidden sm:inline ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          {contactPhone}
        </span>
      </motion.a>

      {/* Bouton de basculement du thème mobile */}
      <button
        onClick={toggleTheme}
        className={`p-2 transition-colors rounded-lg ${
          isDark
            ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
        title={isDark ? 'Mode clair' : 'Mode sombre'}
      >
        {isDark ? (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" />
          </svg>
        )}
      </button>

      {/* Bouton menu mobile */}
      <button
        className={`p-2 transition-colors rounded-lg ${
          isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'
        }`}
        onClick={toggleMobileOpen}
        aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={mobileOpen}
      >
        <motion.svg
          className={`w-6 h-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          animate={{ rotate: mobileOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </motion.svg>
      </button>
    </div>
  )
})

// ─── MobileMenu ─────────────────────────────────────────────────────────────────

function MobileMenuComponent({
  isOpen,
  menuData,
  subMenus,
  mobileMenuStates,
  onToggleSubmenu,
  onClose,
  contactEmail,
  contactPhone,
  contactAddress,
  isDark,
}: {
  isOpen: boolean
  menuData: MegaMenuItem[]
  subMenus: Record<number, NormalizedGroup[]>
  mobileMenuStates: Record<number, boolean>
  onToggleSubmenu: (idx: number) => void
  onClose: () => void
  contactEmail: string
  contactPhone: string
  contactAddress: string
  isDark: boolean
}) {
  const router = useRouter()

  const navigateTo = useCallback((href: string) => {
    if (href && href !== '#') {
      onClose()
      router.push(href)
    }
  }, [onClose, router])
  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0, scale: 0.95 as number },
    visible: {
      opacity: 1,
      height: 'auto' as const,
      scale: 1 as number,
      transition: { duration: 0.5, ease: [0.0, 0.0, 0.2, 1] as [number, number, number, number] },
    },
  }

  const menuItemVariants = {
    hidden: { x: -30, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.0, 0.0, 0.2, 1] as [number, number, number, number] },
    },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={`lg:hidden border-b-2 max-h-[80vh] overflow-y-auto ${
            isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
          }`}
          variants={mobileMenuVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <div className="container mx-auto px-4 py-4">
            {/* Navigation mobile */}
            <div className="space-y-1 mb-4">
              {menuData &&
                Array.isArray(menuData) &&
                menuData.map((menu, index) => {
                  const menuIndex = index + 1
                  const label = menu.menu_label
                  if (!label) return null

                  const hasSubMenus = Array.isArray(menu.dropdown_groups) && menu.dropdown_groups.length > 0
                  const hasMainLink = !!menu.menu_link && menu.menu_link !== '#' && menu.menu_link !== ''

                  // Menu simple
                  if (!hasSubMenus) {
                    const simpleHref = hasMainLink ? convertUrl(menu.menu_link!) : getMenuUrl(label, menu.menu_link)
                    return (
                      <motion.div
                        key={menuIndex}
                        className={`font-poppins block py-3 px-4 font-medium text-sm transition-colors cursor-pointer ${
                          isDark
                            ? 'text-gray-300 hover:text-gonext-orange'
                            : 'text-gray-700 hover:text-gonext-orange hover:bg-gray-50'
                        }`}
                        variants={menuItemVariants}
                        whileHover={{ x: 5 }}
                        onClick={() => navigateTo(simpleHref)}
                      >
                        {label}
                      </motion.div>
                    )
                  }

                  // Menu avec sous-menus
                  const isMobileOpen = !!mobileMenuStates[menuIndex]

                  return (
                    <div key={menuIndex}>
                      <div className="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-gray-50/50 transition-colors duration-200">
                        {hasMainLink ? (
                          <motion.div
                            className={`font-poppins flex-1 py-3 px-4 font-medium text-sm transition-all duration-300 rounded-lg group cursor-pointer ${
                              isDark
                                ? 'text-gray-300 hover:text-white hover:bg-gonext-orange/10 hover:border-gonext-orange'
                                : 'text-gray-700 hover:text-gonext-orange hover:bg-gonext-orange/5 hover:border-gonext-orange'
                            } border border-transparent`}
                            onClick={() => navigateTo(convertUrl(menu.menu_link!))}
                            whileHover={{ x: 3 }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold">{label}</span>
                              <svg
                                className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </div>
                          </motion.div>
                        ) : (
                          <span className={`font-poppins flex-1 py-3 px-4 font-medium text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {label}
                          </span>
                        )}

                        <motion.button
                          onClick={() => onToggleSubmenu(menuIndex)}
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${
                            isMobileOpen
                              ? 'bg-gonext-orange text-white shadow-lg'
                              : isDark
                              ? 'bg-gray-700 text-gray-300 hover:bg-gonext-orange hover:text-white border border-gray-600'
                              : 'bg-gray-200 text-gray-700 hover:bg-gonext-orange hover:text-white border border-gray-300'
                          }`}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          title={`${isMobileOpen ? 'Fermer' : 'Ouvrir'} le sous-menu ${label}`}
                        >
                          <motion.span
                            className="font-bold"
                            animate={{ rotate: isMobileOpen ? 45 : 0, scale: isMobileOpen ? 1.1 : 1 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                          >
                            +
                          </motion.span>
                        </motion.button>
                      </div>

                      {/* Sous-menu */}
                      <AnimatePresence>
                        {isMobileOpen && subMenus[menuIndex] && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <motion.div
                              className={`mx-4 my-2 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="p-4 space-y-6">
                                {subMenus[menuIndex].map((group, groupIndex) => (
                                  <motion.div
                                    key={groupIndex}
                                    className="space-y-3"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: groupIndex * 0.1 }}
                                  >
                                    {group.group_title && (
                                      <motion.h5
                                        className={`font-poppins font-bold text-sm border-b-2 pb-2 mb-3 ${
                                          isDark
                                            ? 'text-gonext-orange border-gonext-orange/30'
                                            : 'text-gonext-orange border-gonext-orange/30'
                                        }`}
                                        whileHover={{ scale: 1.02 }}
                                      >
                                        {group.lien_titre_du_groupe && convertUrl(group.lien_titre_du_groupe) !== '#' ? (
                                          <span
                                            className="hover:text-orange-400 transition-colors cursor-pointer"
                                            onClick={() => navigateTo(convertUrl(group.lien_titre_du_groupe!))}
                                          >
                                            <span className="flex items-center gap-2">
                                              {group.group_title}
                                              <i className="bx bx-chevron-right" style={{ color: '#f97316', fontSize: '26px' }} />
                                            </span>
                                          </span>
                                        ) : (
                                          <span className="flex items-center gap-2">{group.group_title}</span>
                                        )}
                                      </motion.h5>
                                    )}
                                    <div className="space-y-2">
                                      {group.links.map((link, linkIndex) => (
                                        <motion.div
                                          key={linkIndex}
                                          className={`font-poppins flex items-center space-x-3 py-3 px-4 text-sm font-medium transition-all duration-300 rounded-lg border group cursor-pointer ${
                                            isDark
                                              ? 'text-gray-400 hover:text-white hover:bg-gonext-orange border-transparent hover:border-gonext-orange hover:shadow-lg'
                                              : 'text-gray-600 hover:text-white hover:bg-gonext-orange border-gray-200 hover:border-gonext-orange hover:shadow-lg'
                                          }`}
                                          whileHover={{ x: 8, scale: 1.02 }}
                                          whileTap={{ scale: 0.98 }}
                                          onClick={() => navigateTo(link.href)}
                                          initial={{ opacity: 0, x: -20 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          transition={{ delay: groupIndex * 0.1 + linkIndex * 0.05 }}
                                        >
                                          <span className="flex-1 group-hover:font-semibold transition-all">{link.name}</span>
                                          <motion.svg
                                            className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            whileHover={{ x: 3 }}
                                          >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                          </motion.svg>
                                        </motion.div>
                                      ))}
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}

              {/* Menu Blog fixe */}
              <motion.div
                className={`font-poppins block py-3 px-4 font-medium text-sm transition-colors cursor-pointer ${
                  isDark
                    ? 'text-gray-300 hover:text-gonext-orange'
                    : 'text-gray-700 hover:text-gonext-orange hover:bg-gray-50'
                }`}
                variants={menuItemVariants}
                whileHover={{ x: 5 }}
                onClick={() => navigateTo('/blog')}
              >
                Blog
              </motion.div>

            </div>

            {/* Informations de contact mobile */}
            <motion.div
              className={`border-t-2 pt-4 ${isDark ? 'border-gray-700' : 'border-gray-200'}`}
              variants={menuItemVariants}
            >
              <div className="space-y-3">
                <div className="text-center">
                  <div className={`font-poppins text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Du lundi au vendredi de 8h00 à 19h00
                  </div>
                  <motion.a
                    href={`tel:+33${contactPhone.replace(/[^0-9]/g, '')}`}
                    className={`flex items-center justify-center space-x-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.div
                      className="w-10 h-10 bg-gonext-orange rounded-full flex items-center justify-center text-white"
                      whileHover={{ scale: 1.2, rotate: [0, -15, 15, 0] } as any}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </motion.div>
                    <span className="font-poppins font-bold text-lg">{contactPhone}</span>
                  </motion.a>
                </div>

                <motion.a
                  href="#"
                  className="font-poppins block bg-gonext-orange text-white px-6 py-3 font-bold text-sm text-center hover:bg-orange-600 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  DEVIS EN LIGNE
                </motion.a>

                <div className={`text-center text-sm space-y-2 pt-3 border-t ${isDark ? 'text-gray-400 border-gray-700' : 'text-gray-600 border-gray-200'}`}>
                  <motion.a
                    href={`mailto:${contactEmail}`}
                    className="font-poppins block hover:text-gonext-orange transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    {contactEmail}
                  </motion.a>
                  <div className="flex items-center justify-center space-x-2">
                    <svg className="w-4 h-4 text-gonext-orange" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-poppins">{contactAddress}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Main Header ────────────────────────────────────────────────────────────────

export default function Header({
  menus: _menus = [],
  megaMenus = [],
  contactEmail = 'contact@gonextsecurity.fr',
  contactAddress = '10 avenue Alfred Capus, 13090 Aix-En-Provence',
  contactPhone = '09.75.97.26.47',
  logo,
}: HeaderProps) {
  const { isDark, toggleTheme } = useTheme()
  const pathname = usePathname()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileMenuStates, setMobileMenuStates] = useState<Record<number, boolean>>({})
  const [activeMenuIndex, setActiveMenuIndex] = useState<number | null>(null)
  const [headerHeight, setHeaderHeight] = useState(170)
  const headerRef = useRef<HTMLElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) setHeaderHeight(headerRef.current.offsetHeight)
    }
    updateHeight()
    window.addEventListener('resize', updateHeight)
    return () => window.removeEventListener('resize', updateHeight)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
    setMobileMenuStates({})
  }, [pathname])

  const subMenus = buildSubMenus(megaMenus)


  const openDesktopMenu = useCallback((menuIndex: number) => {
    setActiveMenuIndex(menuIndex)
  }, [])

  const closeDesktopMenusDelayed = useCallback((delay = 1500) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => setActiveMenuIndex(null), delay)
  }, [])

  const cancelMenuClose = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
  }, [])

  const isDesktopMenuOpen = useCallback(
    (menuIndex: number) => activeMenuIndex === menuIndex,
    [activeMenuIndex]
  )

  const toggleMobileOpen = useCallback(() => {
    setMobileOpen((v) => !v)
  }, [])

  const toggleMobileMenu = useCallback((menuIndex: number) => {
    setMobileMenuStates((prev) => ({ ...prev, [menuIndex]: !prev[menuIndex] }))
  }, [])

  const closeMobileCompletely = useCallback(() => {
    setMobileOpen(false)
    setMobileMenuStates({})
  }, [])

  // getMenuButtons — returns dynamic CTA buttons for mega menu footer
  const getMenuButtons = useCallback(
    (menuIndex: number) => {
      const menu = megaMenus[menuIndex - 1]
      if (!menu) return { title1: '', url1: '', title2: '', url2: '' }

      const button1Title = String(menu.titre_button ?? '')
      const button1Url = String(menu.button_de_menu ?? '')
      const button2Title = String(menu.titre_button_2 ?? '')
      const button2Url = String(menu.button_de_menu_2 ?? '')

      const isValid = (url: string, title: string) => {
        if (!title || !url || url === '#' || url === 'http://gonext-api.local' || url === 'http://gonext-api.local/') return false
        return url.includes('/') && url.split('/').filter(Boolean).length > 1
      }

      return {
        title1: isValid(button1Url, button1Title) ? button1Title : '',
        url1: isValid(button1Url, button1Title) ? convertUrl(button1Url) : '',
        title2: isValid(button2Url, button2Title) ? button2Title : '',
        url2: isValid(button2Url, button2Title) ? convertUrl(button2Url) : '',
      }
    },
    [megaMenus]
  )

  const logoSrc = logo || '/logo.png'

  return (
    <>
      <header
        ref={headerRef}
        className={`w-full fixed left-0 right-0 z-[999] font-poppins ${
          isDark ? 'bg-gray-900' : 'bg-white'
        }`}
      >
      {/* ── Contact Bar ── */}
      <ContactBar
        contactEmail={contactEmail}
        contactAddress={contactAddress}
        toggleTheme={toggleTheme}
        isDark={isDark}
      />

      {/* ── Main Navigation ── */}
      <div
        className={`border-b-2 ${
          isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between min-h-[100px]">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/">
                <Image
                  src={logoSrc}
                  alt="Gonext Security"
                  width={160}
                  height={80}
                  className="h-20 w-auto"
                  priority
                />
              </Link>
            </div>

            {/* Navigation desktop */}
            <nav className="hidden lg:flex items-center space-x-8" role="navigation" aria-label="Navigation principale">
              {megaMenus &&
                Array.isArray(megaMenus) &&
                megaMenus.map((menu, index) => {
                  const menuIndex = index + 1
                  const label = menu.menu_label
                  if (!label) return null

                  const hasSubMenus = Array.isArray(menu.dropdown_groups) && menu.dropdown_groups.length > 0
                  const hasMainLink = !!menu.menu_link && menu.menu_link !== '#' && menu.menu_link !== ''

                  // Menu simple sans sous-menus
                  if (!hasSubMenus) {
                    return (
                      <div
                        key={menuIndex}
                        className={`font-poppins font-medium text-xs transition-colors ${
                          isDark
                            ? 'text-white hover:text-gonext-orange'
                            : 'text-gray-700 hover:text-gonext-orange'
                        }`}
                      >
                        <Link
                          href={hasMainLink ? convertUrl(menu.menu_link!) : `/${label.toLowerCase()}`}
                          aria-label={`Aller à la page ${label}`}
                        >
                          <motion.span whileHover={{ scale: 1.05 }}>
                            {label}
                          </motion.span>
                        </Link>
                      </div>
                    )
                  }

                  // Menu avec sous-menus (mega menu)
                  const isOpen = isDesktopMenuOpen(menuIndex)

                  return (
                    <div
                      key={menuIndex}
                      className="relative"
                      onMouseEnter={() => {
                        cancelMenuClose()
                        openDesktopMenu(menuIndex)
                      }}
                      onMouseLeave={() => closeDesktopMenusDelayed(200)}
                      role="menuitem"
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center">
                        {hasMainLink ? (
                          <Link
                            href={convertUrl(menu.menu_link!)}
                            className={`font-poppins font-medium text-xs transition-colors focus:outline-none rounded ${
                              isDark
                                ? 'text-white hover:text-gonext-orange'
                                : 'text-gray-700 hover:text-gonext-orange'
                            }`}
                            aria-label={`Aller à la page ${label}`}
                          >
                            <motion.span whileHover={{ scale: 1.05 }}>
                              {label}
                            </motion.span>
                          </Link>
                        ) : (
                          <span
                            className={`font-poppins font-medium text-xs ${
                              isDark ? 'text-white' : 'text-gray-700'
                            }`}
                          >
                            {label}
                          </span>
                        )}

                        <div
                          className={`ml-1 p-1 transition-colors flex items-center ${
                            isDark
                              ? 'text-white hover:text-gonext-orange'
                              : 'text-gray-700 hover:text-gonext-orange'
                          }`}
                        >
                          <motion.svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </motion.svg>
                        </div>
                      </div>

                      {/* Invisible bridge to prevent mouse gap between nav item and dropdown */}
                      {isOpen && subMenus[menuIndex] && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '100%',
                            left: '-50vw',
                            right: '-50vw',
                            height: '60px',
                            zIndex: 999,
                          }}
                        />
                      )}

                      {/* Mega menu dropdown */}
                      <AnimatePresence>
                        {isOpen && subMenus[menuIndex] && (
                          <MegaMenuDropdown
                            subMenus={subMenus}
                            menuIndex={menuIndex}
                            activeMenuIndex={activeMenuIndex}
                            getMenuButtons={getMenuButtons}
                            headerHeight={headerHeight}
                            onMouseEnter={() => {
                              cancelMenuClose()
                              openDesktopMenu(menuIndex)
                            }}
                            onMouseLeave={() => closeDesktopMenusDelayed(200)}
                            onClose={() => closeDesktopMenusDelayed(150)}
                            isDark={isDark}
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}

              {/* Menu Blog fixe */}
              <div
                className={`font-poppins font-medium text-xs transition-colors ${
                  isDark ? 'text-white hover:text-gonext-orange' : 'text-gray-700 hover:text-gonext-orange'
                }`}
              >
                <Link href="/blog">
                  <motion.span whileHover={{ scale: 1.05 }}>Blog</motion.span>
                </Link>
              </div>

            </nav>

            {/* Contact info desktop */}
            <ContactInfoDesktop isDark={isDark} contactPhone={contactPhone} />

            {/* Mobile controls */}
            <MobileControls
              isDark={isDark}
              toggleTheme={toggleTheme}
              mobileOpen={mobileOpen}
              toggleMobileOpen={toggleMobileOpen}
              contactPhone={contactPhone}
            />
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <MobileMenuComponent
        isOpen={mobileOpen}
        menuData={megaMenus}
        subMenus={subMenus}
        mobileMenuStates={mobileMenuStates}
        onToggleSubmenu={toggleMobileMenu}
        onClose={closeMobileCompletely}
        contactEmail={contactEmail}
        contactPhone={contactPhone}
        contactAddress={contactAddress}
        isDark={isDark}
      />
        </header>
    </>
  )
}
