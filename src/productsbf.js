// Exportación de productos en oferta especial para Black Friday
// Estructura adaptada para compatibilidad directa con el componente BlackFridayProductCard

export const blackFridayProducts = [
  {
    id: 11,
    cod_product: "TU",
    name: "Tarjetero Unisex",
    units: 4,
    price: 7.0,
    original_price: 11.0,
    category: "monederos",
    delete: 0,
    image_url: "productos/tarjetero_unisex.webp"
  },
  {
    id: 16,
    cod_product: "MDCR",
    name: "Monedero de Corazón Negro",
    units: 3,
    price: 8.0,
    original_price: 12.0,
    category: "monederos",
    delete: 0,
    image_url: "productos/monedero_corazon_negro.webp"
  },
  {
        "id": 114,
        "cod_product": "CB",
        "name": "Cartera Boho",
        "units": 1,
        "price": 18.0,
        "original_price": 23.0,
        "category": "carteras y bolsos",
        "delete": 0,
        "image_url":"productos/boho.webp"
    }, 
       {
        "id": 115,
        "cod_product": "ADD",
        "name": "Anillos de Dama",
        "units": 4,
        "price": 5.0,
        "original_price": 8.0,
        "category": "accesorios para dama",
        "delete": 0,
        "image_url":"productos/anillos_dama.webp"
    },
    /*
  {
    id: 88,
    cod_product: "LDSR",
    name: "Lentes de Sol Running",
    units: 1,
    price: 6.0,
    original_price: 10.0,
    category: "lentes de sol",
    delete: 0,
    image_url: "productos/lentes-de-sol-running.webp"
  },*/
  {
    id: 36,
    cod_product: "COBL",
    name: "Cartera Oval Blanca",
    units: 1,
    price: 17.0,
    original_price: 20.0,
    category: "carteras y bolsos",
    delete: 0,
    image_url: "productos/cartera_oval_blanca.webp"
  },

  {
    id: 45,
    cod_product: "SPT",
    name: "Strap Para Teléfono y Cartera",
    units: 2,
    price: 3.0,
    original_price: 5.0,
    category: "tecnología",
    delete: 0,
    image_url: "productos/strap_tlf.webp"
  },
  {
    id: 44,
    cod_product: "SCG",
    name: "Strap de Cartera Gruesos",
    units: 3,
    price: 5.0,
    original_price: 7.0,
    category: "carteras y bolsos",
    delete: 0,
    image_url: "productos/straps_gruesos.webp"
  },
  {
    id: 43,
    cod_product: "SCF",
    name: "Strap de Cartera Finos",
    units: 4,
    price: 5.0,
    original_price: 7.0,
    category: "carteras y bolsos",
    delete: 0,
    variants: [
    
      {
        variant_id: "SCF2",
        type: "color",
        value: "#000000",
        name: "Tipo 2",
        stock: 6,
        variant_price_adjust: 5.0,
        original_price: 7.0,
        variant_image_url: "productos/straps_de_cartera_finos_2.webp"
      },
        {
        variant_id: "SCF1",
        type: "color",
        value: "#000000",
        name: "Tipo 1",
        stock: 0,
        variant_price_adjust: 5.0,
        original_price: 7.0,
        variant_image_url: "productos/straps_de_cartera_finos_1.webp"
      },
    ]
  },
  {
    id: 33,
    cod_product: "AFP",
    name: "Agenda Financiera",
    units: 3,
    price: 19.0,
    original_price: 23.0,
    category: "papeleria",
    delete: 0,
    image_url: "productos/agenda_financiera.webp"
  },
  {
        "id": 112,
        "cod_product": "BDM",
        "name": "Bolso de Mimbre",
        "units": 1,
        "price": 10.0,
        "original_price": 17.0,
        "category": "carteras y bolsos",
        "delete": 0,
        "image_url":"productos/bolso_mimbre.webp"
    }, 
     {
        "id": 113,
        "cod_product": "CBP",
        "name": "Cartera Baguette Patente",
        "units": 1,
        "price": 15.0,
        "original_price": 20.0,
        "category": "carteras y bolsos",
        "delete": 0,
        "image_url":"productos/cartera_baguette_negra.webp"
    }, 
       { 
        "id":100,
        "cod_product": "LPCC",
        "name": "Luz Led",
        "units": 1,
        "price": 18.0,
        "original_price": 25.0,
        "category": "tecnología",
        "delete": 0,
        "image_url":"productos/luzLed.webp"
    },
  {
    id: 61,
    cod_product: "MPHR",
    name: "Monedero Rosa de Hoja",
    units: 2,
    price: 7.0,
    original_price: 11.0,
    category: "monederos",
    delete: 0,
    image_url: "productos/monedero_rosa_de_hoja.webp"
  },
  {
    id: 30,
    cod_product: "LSDP",
    name: "Lentes de Sol de Pasta Viejos",
    units: 7,
    price: 5.0,
    original_price: 7.0,
    category: "lentes de sol",
    delete: 0,
    image_url: "productos/lentes_de_pasta.webp"
  },
  {
    id: 86,
    cod_product: "CE",
    name: "Cartucheras Escolares",
    units: 3,
    price: 3.0,
    original_price: 7.0,
    category: "papeleria",
    delete: 0,
    variants: [
      {
        variant_id: "CE2",
        type: "modelo",
        value: "#f8b2beff",
        name: "Fresas",
        stock: 1,
        variant_price_adjust: 5.0,
        original_price: 7.0,
        variant_image_url: "productos/cartuchera_fresas_2.webp"
      },
      {
        variant_id: "CE3",
        type: "modelo",
        value: "#7f8bf7ff",
        name: "Gatos",
        stock: 1,
        variant_price_adjust: 5.0,
        original_price: 7.0,
        variant_image_url: "productos/cartuchera_gatos1_2.webp"
      }
    ]
  },

];