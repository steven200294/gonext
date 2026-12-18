'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import customLoader from '@/lib/image-loader'

interface SelectableCardItem {
  title?: string
  description?: string
  smallImage?: { url?: string; alt?: string }
}

interface SelectableCardProps {
  item: SelectableCardItem
  index: number
  isSelected: boolean
  onClick: (index: number) => void
}

export default function SelectableCard({ item, index, isSelected, onClick }: SelectableCardProps) {
  return (
    <motion.div
      onClick={() => onClick(index)}
      className={`p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-all cursor-pointer ${
        isSelected ? 'bg-orange-500 text-white shadow-xl' : 'bg-white hover:shadow-lg'
      }`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="w-32 h-32 rounded-xl mx-auto mb-4 flex items-center justify-center overflow-hidden relative">
        {item.smallImage?.url ? (
          <Image
            src={item.smallImage.url}
            alt={item.smallImage.alt || item.title || ''}
            fill
            className="object-cover rounded-xl"
            sizes="128px"
            loader={item.smallImage.url.startsWith('/') ? undefined : customLoader}
          />
        ) : (
          <span className={`text-xs ${isSelected ? 'text-white' : 'text-gray-400'}`}>IMG</span>
        )}
      </div>
      <h4 className={`font-semibold mb-2 text-sm ${isSelected ? 'text-white' : 'text-gray-900'}`}>
        {item.title}
      </h4>
      <p className={`text-xs ${isSelected ? 'text-white/90' : 'text-gray-600'}`}>
        {item.description}
      </p>
    </motion.div>
  )
}
