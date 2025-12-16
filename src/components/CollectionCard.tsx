import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { type Collection } from '@/lib/supabase'

interface CollectionCardProps {
  collection: Collection
  onViewProducts: (collectionId: string) => void
}

export const CollectionCard = ({ collection, onViewProducts }: CollectionCardProps) => {
  return (
    <div 
      className="jewelry-card group cursor-pointer" 
      onClick={() => onViewProducts(collection.id)}
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        {collection.image ? (
          <>
            <img 
              src={collection.image} 
              alt={collection.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground">
            Sin imagen
          </div>
        )}
        {collection.featured && (
          <span className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-3 py-1.5 rounded-sm font-medium">
            Destacado
          </span>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-foreground font-semibold text-2xl mb-2 group-hover:text-primary transition-colors">
          {collection.name}
        </h3>
        
        {collection.description && (
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {collection.description}
          </p>
        )}
        
        <div className="text-primary font-medium text-sm group-hover:underline">
          Ver Productos →
        </div>
      </div>
    </div>
  )
}