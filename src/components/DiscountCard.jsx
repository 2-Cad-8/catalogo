import { useState } from 'react';

export const BlackFridayProductCard = ({ product, rate }) => {

  const hasVariants = product.variants && product.variants.length > 0;
  
  const handleBuyOnWhatsApp = (productName) => {
    const msg = `Hola! Vengo por la oferta de Black Friday, estoy interesada en el ${productName}`;
    return encodeURIComponent(msg);
  };

  // Inicializa la variante seleccionada con la primera variante si existen
  const [selectedVariant, setSelectedVariant] = useState(
    hasVariants ? product.variants[0] : null
  );

  // Precios actuales y anteriores (soporta variantes o producto base)
  const currentPrice = selectedVariant?.variant_price_adjust || product.price;
  const originalPrice = selectedVariant?.original_price || product.original_price || (currentPrice * 1.25); // Precio tachado de referencia si no viene definido

  // Lógica para el botón de Añadir al Carrito
  const handleAddToCart = () => {
    const item = {
      productId: product.id,
      name: product.name,
      price: currentPrice,
      originalPrice: originalPrice,
      variant: selectedVariant?.name || 'Base',
    };
    console.log("Producto de Black Friday añadido al carrito:", item);
  };

  // Renderiza los selectores de color si existen variantes
  const renderVariantSelectors = () => {
    if (!hasVariants) return null;

    return (
      <div className="flex flex-col items-start mt-3">
        <span className="text-xs font-semibold text-gray-500 mb-1">
          Color: {selectedVariant.name}
        </span>
        <div className="flex flex-wrap space-y-2 xl:flex-nowrap space-x-2">
          {product.variants.map((variant) => (
            <button
              key={variant.variant_id}
              className={`w-6 h-6 rounded-full border-2 transition duration-150 ease-in-out 
                ${selectedVariant.variant_id === variant.variant_id ? 'border-red-600 ring-2 ring-red-300' : 'border-gray-300 hover:border-red-400'}
                ${variant.stock === 0 ? 'opacity-40 cursor-not-allowed' : ''}
              `}
              style={{ backgroundColor: variant.value }}
              onClick={() => setSelectedVariant(variant)}
              title={variant.name + (variant.stock === 0 ? ' (Agotado)' : '')}
              disabled={variant.stock === 0}
            >
              {variant.stock === 0 && (
                <span className="block w-full h-full rounded-full relative">
                  <span className="absolute inset-0 border-t-2 border-red-500 transform rotate-45"></span>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="card w-38 lg:w-70 2xl:w-60 bg-white shadow-xl hover:shadow-2xl transition duration-300 border border-red-100 h-xs flex flex-col relative overflow-hidden">

      {/* Imagen del Producto */}
      <figure className="relative h-40 xl:h-60 overflow-hidden">
        {/* Badge Rojo de Black Friday */}
        <div className="absolute top-2 left-2 z-10 bg-red-700 text-white text-[10px] xl:text-xs font-bold uppercase px-2.5 py-1 rounded-md shadow-md tracking-wider animate-pulse">
          Black Friday
        </div>

        <img
          src={(selectedVariant && selectedVariant.variant_image_url) || product.image_url}
          alt={product.name + " - " + (selectedVariant?.name || "Base")}
          className="w-full h-full object-cover transition duration-300 hover:scale-[1.03]"
          loading='lazy'
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x300/374151/ffffff?text=Image+Missing"; }} 
        />

        {product.units === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-20">
            <span className="badge badge-error text-white text-lg font-semibold p-3.5">Agotado</span>
          </div>
        )}
      </figure>

      <div className="card-body p-3 grow flex flex-col justify-between">
        <div>
          {/* Precios: Anterior tachado y Actual con descuento */}
          <div className='flex items-baseline gap-x-2 mb-1'>
            <span className="text-xl xl:text-2xl font-extrabold text-red-600">
              ${currentPrice}
            </span>
            <span className="text-xs xl:text-sm text-gray-400 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          </div>

          <h2 className="card-title text-gray-800 text-sm xl:text-xl mb-1">{product.name}</h2>
          
          <p className="text-xs md:text-xs text-gray-500 h-12 overflow-hidden">
            Oferta válida hasta el 30/11. Aprovecha esta oportunidad haciendo clic en el botón
          </p>

          {/* Selectores de Variantes */}
          {renderVariantSelectors()}
        </div>

        {/* Botón de Acción WhatsApp */}
        <div className="card-actions flex flex-nowrap justify-center mt-3 pt-3 border-t border-gray-100 w-full">
          <a 
            className='btn btn-md w-full text-base xl:text-lg font-bold rounded-full transition duration-300 bg-red-700 hover:bg-red-800 text-white border-none shadow-md'  
            href={`https://api.whatsapp.com/send/?phone=%2B584140739409&text=${handleBuyOnWhatsApp(selectedVariant ? `${product.name} (Modelo: ${selectedVariant.name})` : product.name)}`}
          >
            ¡Lo Quiero!
          </a>
        </div>
      </div>
    </div>
  );
};