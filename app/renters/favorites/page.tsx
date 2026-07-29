import Link from 'next/link'
import { PageShell } from '@/components/layout/PageShell'
import { PageHeader } from '@/components/layout/PageHeader'
import { ListingCard } from '@/components/ui/ListingCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { FAVORITE_IDS, LISTINGS } from '@/lib/data/listings'

export const metadata = { title: 'Favorites — PropertyOwnersNYC' }

export default function FavoritesPage() {
  const favorites = LISTINGS.filter((l) => FAVORITE_IDS.includes(l.id))

  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-12">
        <PageHeader
          title="Your favorites"
          description="Properties you've saved. We'll notify you if the price drops."
          backHref="/search"
          backLabel="Back to search"
        />
        {favorites.length === 0 ? (
          <EmptyState
            icon="❤️"
            title="No favorites yet"
            description="Tap the heart on any listing to save it here."
            action={<Link href="/search" className="inline-block px-5 py-2.5 bg-accent text-white font-semibold rounded-lg text-sm">Browse listings</Link>}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {favorites.map((l) => <ListingCard key={l.id} {...l} />)}
          </div>
        )}
      </div>
    </PageShell>
  )
}
