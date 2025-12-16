export const BrandLogoLeft = () => {
  return (
    <a href="/" aria-label="Home" className="ml-2 flex items-center group">
      <img 
        src="https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/object/public/product-images/a19f8ae8-3477-4322-89eb-2bbb8186fafe/logo.jpg" 
        alt="Lumière Jewelry"
        className="h-10 w-auto object-contain transition-opacity group-hover:opacity-80" 
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          e.currentTarget.parentElement!.innerHTML = '<span class="text-2xl font-bold text-primary" style="font-family: \'Playfair Display\', serif;">LUMIÈRE</span>';
        }}
      />
    </a>
  )
}