import SearchSection from '@/components/SearchSection'
import PropertyList from '@/components/PropertyList'
import { getProperties } from '@/lib/data'

export default function Home() {
  const properties = getProperties()

  return (
    <div className="min-h-screen bg-gray-50">
      <SearchSection />
      <PropertyList properties={properties} />
    </div>
  )
}
