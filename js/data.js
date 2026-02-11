// ==========================================
// BASE DE DATOS DEL MENÚ (ESPEJO DE PEDIDOSYA)
// ==========================================
// Contiene todos los productos actualizados al 2026.
// Precios reales extraídos de la plataforma.
// ==========================================

const menuData = {
  "Promociones": [
    { id: "promo1", nombre: "Promoción 1", desc: "Churrasco XL en promoción", precio: 30100, incluye: ["Churrasco Italiano XL", "Papas Fritas Grandes", "Bebida 1.5L"] },
    { id: "promo2", nombre: "Promoción 2", desc: "Variante XL alternativa", precio: 31800, incluye: ["Churrasco Completo XL", "Papas Fritas Grandes", "Bebida 1.5L"] },
    { id: "promo3", nombre: "Promoción 3", desc: "Variante XL familiar", precio: 44900, incluye: ["Churrasco Barros Luco XL", "Papas Fritas XL", "2 Bebidas 1.5L"] },
    { id: "promo4", nombre: "Promoción 4", desc: "2 Churrascos Lomito - Para compartir", precio: 16500, incluye: ["2 Churrascos Lomito", "Papas Fritas Grandes"] },
    { id: "promo5", nombre: "Promoción 5", desc: "2 Completos - Clásico infalible", precio: 13990, incluye: ["2 Completos Grandes", "Papas Fritas Normales"] },
    { id: "promo6", nombre: "Promoción 6", desc: "Promo dúo hamburguesas", precio: 18990, incluye: ["2 Hamburguesas Simples", "Papas Fritas Grandes", "Bebida 1.5L"] },
    { id: "promo7", nombre: "Promoción 7", desc: "Promo especial del chef", precio: 16500, incluye: ["Hamburguesa Super Italiana", "Papas Fritas Normales", "Bebida Lata"] },
    { id: "promo8", nombre: "Promoción 8", desc: "Promo familiar grande", precio: 24500, incluye: ["3 Churrascos a elección", "Papas Fritas Grandes", "Bebida 1.5L"] },
    { id: "promo9", nombre: "Promoción 9", desc: "Promo XL Carne", precio: 24500, incluye: ["Big Churrasco Italiano", "Papas Fritas Grandes", "Bebida 1.5L"] },
    { id: "promo10", nombre: "Promoción 10", desc: "Super Promo Bajonera", precio: 35990, incluye: ["2 Hamburguesas XL 32cm", "Chorrillana 2 Personas", "2 Bebidas 1.5L"] },
    { id: "promo11", nombre: "Promo 11", desc: "4 As Normales para el grupo", precio: 30990, incluye: ["4 As a elección (Normales)", "Papas Fritas XL", "Bebida 1.5L"] },
    { id: "promo12", nombre: "Promo 12", desc: "4 As Grandes (Llenadores)", precio: 46990, incluye: ["4 As a elección (Grandes)", "Chorrillana 2 Personas", "2 Bebidas 1.5L"] }
  ],
  "Churrascos": [
    { id: "ch1", nombre: "Churrasco Italiano", desc: "Carne, tomate, palta, mayo casera", precio: 11200 },
    { id: "ch2", nombre: "Churrasco Completo", desc: "Carne, americana, chucrut, tomate, mayo", precio: 8990 },
    { id: "ch3", nombre: "Churrasco Chacarero", desc: "Carne, poroto verde, tomate, ají verde", precio: 8990 },
    { id: "ch4", nombre: "Churrasco Chemilico", desc: "Carne con huevo frito al punto", precio: 9200 },
    { id: "ch5", nombre: "Churrasco Luco", desc: "Carne y queso fundido", precio: 8990 },
    { id: "ch6", nombre: "Churrasco Dinámico", desc: "Completo + una buena porción de Palta", precio: 9500 }
  ],
  "Churrascos XL": [
    { id: "chxl1", nombre: "Churrasco Italiano XL", desc: "Doble carne, tomate, palta, mayo (Gigante)", precio: 23990 },
    { id: "chxl2", nombre: "Churrasco Completo XL", desc: "Doble carne, americana, chucrut, tomate, mayo", precio: 23990 },
    { id: "chxl3", nombre: "Churrasco Barros Luco XL", desc: "Doble carne y extra queso fundido", precio: 25900 }
  ],
  "Big Churrascos": [
    { id: "big1", nombre: "Big Churrasco Italiano", desc: "Doble porción en marraqueta crujiente", precio: 13990 },
    { id: "big2", nombre: "Big Churrasco Completo", desc: "Doble porción con todo", precio: 13990 },
    { id: "big3", nombre: "Big Churrasco Luco", desc: "Doble porción carne y queso", precio: 13990 },
    { id: "big4", nombre: "Big Churrasco Dinámico", desc: "Doble porción con todo y palta", precio: 14990 }
  ],
  "Hamburguesas": [
    { id: "burg1", nombre: "Hamburguesa Simple", desc: "150gr Smash 100% vacuno", precio: 11590 },
    { id: "burg2", nombre: "Super Tapa Arterias", desc: "300gr Smash + Queso Chorreado", precio: 14990 },
    { id: "burg3", nombre: "Smash Burger", desc: "Carne smash clásica con costra perfecta", precio: 8000 },
    { id: "burg4", nombre: "Super Italiana", desc: "Hamburguesa con tomate, palta y mayo", precio: 14990 },
    { id: "burg5", nombre: "Hamburguesa XL 32cm", desc: "Tamaño XL para compartir (o no)", precio: 36500 },
    { id: "burg6", nombre: "Glotona XL 32cm", desc: "1.5 Kg Smash (MOSTRUOSA - Solo valientes)", precio: 49990 }
  ],
  "As (Al Plato/Pan)": [
    { id: "as1", nombre: "As Italiano Normal", desc: "Carne picada, tomate, palta, mayo", precio: 5600 },
    { id: "as2", nombre: "As Italiano Grande", desc: "Versión grande con más carne", precio: 9800 },
    { id: "as3", nombre: "As Completo Normal", desc: "Carne picada, americana, chucrut, tomate, mayo", precio: 5600 },
    { id: "as4", nombre: "As Completo Grande", desc: "Versión grande completa", precio: 9800 },
    { id: "as5", nombre: "As Luco Normal", desc: "Carne picada y queso fundido", precio: 5600 },
    { id: "as6", nombre: "As Luco Grande", desc: "Versión grande luco", precio: 9800 },
    { id: "as7", nombre: "As Napolitano Normal", desc: "Carne, jamón, queso, tomate, orégano", precio: 6000 },
    { id: "as8", nombre: "As Napolitano Grande", desc: "Versión grande napolitana", precio: 10990 },
    { id: "as9", nombre: "As Dinámico Normal", desc: "Completo + Palta", precio: 6000 },
    { id: "as10", nombre: "As Dinámico Grande", desc: "Versión grande dinámica", precio: 10990 }
  ],
  "Vienesas (Hot Dogs)": [
    { id: "hd1", nombre: "Hot Dog Normal", desc: "Vienesa y mayo (Simple y bueno)", precio: 2300 },
    { id: "hd2", nombre: "Hot Dog Grande", desc: "Vienesa grande y mayo", precio: 4900 },
    { id: "hd3", nombre: "Italiano Normal", desc: "Vienesa, tomate, palta, mayo", precio: 3990 },
    { id: "hd4", nombre: "Italiano Grande", desc: "Versión grande italiana (Salchicha Premium)", precio: 7000 },
    { id: "hd5", nombre: "Completo Normal", desc: "Americana, chucrut, tomate, mayo", precio: 3990 },
    { id: "hd6", nombre: "Dinámico Normal", desc: "Vienesa con todo + palta", precio: 4690 },
    { id: "hd7", nombre: "Dinámico Grande", desc: "Versión grande dinámica", precio: 7990 }
  ],
  "Fajitas": [
    { id: "faj1", nombre: "Fajita Americana", desc: "Lechuga, carne, cheddar, tocino", precio: 11500 },
    { id: "faj2", nombre: "Fajita Italiana", desc: "Lechuga, carne, tomate, palta", precio: 11500 },
    { id: "faj3", nombre: "Fajita Primavera", desc: "Lechuga, carne, maíz, pimentón", precio: 11500 },
    { id: "faj4", nombre: "Flow Hot (Picante)", desc: "Fajita con un toque picante especial", precio: 11500 }
  ],
  "Papas Fritas y Extras": [
    { id: "pap1", nombre: "Papas Fritas Normal", desc: "Porción individual crujiente", precio: 4200 },
    { id: "pap2", nombre: "Papas Fritas Grandes", desc: "Para compartir entre dos", precio: 6590 },
    { id: "pap3", nombre: "Papas Fritas XL", desc: "Para grupos", precio: 7900 },
    { id: "pap4", nombre: "Chorrillana 2 Personas", desc: "Papas, carne, cebolla y huevo frito", precio: 13990 },
    { id: "pap5", nombre: "Chorrillana XXL (4 Pers)", desc: "Versión gigante para valientes", precio: 25990 },
    { id: "pap6", nombre: "Salchipapas Grandes", desc: "Papas fritas con vienesas picadas", precio: 9500 },
    { id: "pap7", nombre: "Super Box (3-4 Pers)", desc: "Papas, cheddar, tocino, carne, empanaditas, aros cebolla, bebida 1.5L", precio: 32990 }
  ],
  "Bebestibles": [
    { id: "beb1", nombre: "Coca-Cola Lata 350ml", desc: "Bien helada", precio: 2390 },
    { id: "beb2", nombre: "Coca-Cola 1.5 Litros", desc: "Tamaño familiar", precio: 4990 }
  ]
};

window.menuData = menuData;
