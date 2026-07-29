'use client'

interface FavoriteButtonProps {
  listingId: string
}

export function FavoriteButton({ listingId }: FavoriteButtonProps) {
  return (
    <button
      type="button"
      aria-label={`Save listing ${listingId}`}
      onClick={(e) => {
        e.preventDefault()
        // Toggle favorite
      }}
      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-lg shadow-card hover:scale-105 transition-transform"
    >
      ♡
    </button>
  )
}
