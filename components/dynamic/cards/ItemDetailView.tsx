'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import customLoader from '@/lib/image-loader'

interface DetailItem {
  detailTitle?: string
  detailDescription?: string
  detailFeatures?: string[]
  largeImage?: { url?: string; alt?: string }
  title?: string
  adoptText?: string
}

interface ItemDetailViewProps {
  item: DetailItem
  itemKey: string
}

export default function ItemDetailView({ item, itemKey }: ItemDetailViewProps) {
  if (!item) return null

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        key={`image-${itemKey}`}
        className="rounded-2xl h-64 flex items-center justify-center overflow-hidden p-4 relative"
        style={{ minHeight: '256px' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {item.largeImage?.url ? (
          <div className="relative w-full h-64">
            <Image
              src={item.largeImage.url}
              alt={item.largeImage.alt || item.title || ''}
              fill
              className="object-contain rounded-xl"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loader={item.largeImage.url.startsWith('/') ? undefined : customLoader}
            />
          </div>
        ) : (
          <div className="w-full h-64 bg-gray-100 rounded-xl flex items-center justify-center">
            <span className="text-gray-400 text-sm">Image non disponible</span>
          </div>
        )}
      </motion.div>

      <motion.div
        key={`content-${itemKey}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <h4 className="text-2xl font-bold text-gray-900 mb-4">{item.detailTitle}</h4>
        <p className="text-gray-600 mb-6">{item.detailDescription}</p>
        <div className="space-y-2">
          {item.detailFeatures?.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
        {item.adoptText && (
          <p className="mt-4 text-sm text-orange-500 font-semibold">{item.adoptText}</p>
        )}
      </motion.div>
    </div>
  )
}
