// ==========================================
// LÓGICA PRINCIPAL DE LA APLICACIÓN (ALPINE.JS)
// ==========================================

document.addEventListener('alpine:init', () => {
    Alpine.data('app', () => ({
        // --------------------------------------
        // ESTADO DE LA APP (DATOS)
        // --------------------------------------

        // Cargamos el menú desde el objeto global window.menuData (definido en data.js)
        menu: window.menuData,

        // El carrito de compras.
        // Intentamos cargarlo desde la memoria del navegador (localStorage) para que no se borre al recargar.
        // Si no hay nada guardado, iniciamos con una lista vacía [].
        cart: JSON.parse(localStorage.getItem('cart')) || [],

        // Controla si se muestra o no la ventana flotante (modal) del pedido.
        mostrarModal: false,

        // Número de teléfono del local para WhatsApp (formato internacional sin +)
        telefonoTienda: '56920833163',

        // Estado de la búsqueda
        busqueda: '',

        // Controla qué tab está activo en el modal ('cart' o 'menu')
        activeTab: 'cart',

        // Producto seleccionado para ver detalles
        selectedProduct: null,

        // Controla si se muestra el modal de detalle de producto
        showProductDetail: false,

        // Sistema de delivery
        showDeliveryModal: false,
        showLocationModal: false,
        deliveryMethod: null, // 'retiro' | 'envio'
        deliveryLocation: null, // { lat, lng, address }
        map: null, // Leaflet map instance
        marker: null, // Map marker


        // --------------------------------------
        // FUNCIONES (ACCIONES)
        // --------------------------------------

        /**
         * Inicialización: Se ejecuta automáticamente al cargar la página.
         * Aquí configuramos "escuchadores" para guardar automáticamente el carrito cuando cambie.
         */
        init() {
            // $watch observa cambios en la variable 'cart'.
            // Cada vez que agregamos o quitamos algo, lo guardamos en el navegador.
            this.$watch('cart', (valorNuevo) => {
                localStorage.setItem('cart', JSON.stringify(valorNuevo));
            });
        },

        /**
         * Agrega un producto al carrito.
         * @param {Object} producto - El objeto del producto seleccionado.
         */
        agregarAlCarrito(producto) {
            // Creamos una copia del producto para agregarlo al carrito.
            // Es importante agregarle el campo 'notas' vacío para que el usuario pueda escribir.
            // Usamos { ...producto } para clonar el objeto y no modificar el original del menú.
            this.cart.push({
                ...producto,
                notas: '' // Nota vacía por defecto
            });

            // Opcional: Podríamos mostrar una pequeña alerta o vibración aquí.
        },

        /**
         * Muestra el modal de detalle del producto.
         * @param {Object} producto - El producto a mostrar.
         */
        mostrarDetalleProducto(producto) {
            this.selectedProduct = producto;
            this.showProductDetail = true;
        },

        /**
         * Agrega el producto seleccionado desde el modal de detalle al carrito.
         */
        agregarDesdeDetalle() {
            if (this.selectedProduct) {
                this.agregarAlCarrito(this.selectedProduct);
                this.showProductDetail = false;
                this.selectedProduct = null;
            }
        },

        /**
         * Abre el modal de selección de delivery (retiro o envío)
         */
        openDeliverySelection() {
            if (this.cart.length === 0) return;
            this.mostrarModal = false; // Cerrar modal del carrito
            this.showDeliveryModal = true;
        },

        /**
         * Selecciona el método de entrega
         */
        selectDeliveryMethod(method) {
            this.deliveryMethod = method;
            this.showDeliveryModal = false;

            if (method === 'retiro') {
                // Enviar directo a WhatsApp
                this.enviarPedidoWhatsApp();
            } else if (method === 'envio') {
                // Solicitar ubicación y mostrar mapa
                this.requestLocationAndShowMap();
            }
        },

        /**
         * Solicita ubicación del usuario y muestra el mapa
         */
        requestLocationAndShowMap() {
            if (!navigator.geolocation) {
                alert('Tu navegador no soporta geolocalización');
                this.deliveryMethod = null;
                return;
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.deliveryLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        address: 'Obteniendo dirección...'
                    };
                    this.showLocationModal = true;
                },
                (error) => {
                    alert('No se pudo obtener tu ubicación. Por favor, permite el acceso.');
                    this.deliveryMethod = null;
                }
            );
        },

        /**
         * Inicializa el mapa de Leaflet
         */
        initMap() {
            if (!this.deliveryLocation) return;

            // Esperar a que Leaflet esté completamente cargado y el DOM renderizado
            setTimeout(() => {
                const { lat, lng } = this.deliveryLocation;

                // Limpiar mapa existente si hay
                if (this.map) {
                    this.map.remove();
                    this.map = null;
                }

                try {
                    // Crear mapa
                    this.map = L.map('map').setView([lat, lng], 16);

                    // Agregar capa de tiles (OpenStreetMap)
                    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                        attribution: '© OpenStreetMap contributors',
                        maxZoom: 19
                    }).addTo(this.map);

                    // Agregar marcador arrastrable
                    this.marker = L.marker([lat, lng], { draggable: true }).addTo(this.map);

                    // Obtener dirección inicial
                    this.getAddressFromCoords(lat, lng);

                    // Actualizar dirección al arrastrar
                    this.marker.on('dragend', (e) => {
                        const pos = e.target.getLatLng();
                        this.deliveryLocation.lat = pos.lat;
                        this.deliveryLocation.lng = pos.lng;
                        this.getAddressFromCoords(pos.lat, pos.lng);
                    });

                    // Forzar recalculo del tamaño del mapa después de renderizar
                    setTimeout(() => {
                        if (this.map) {
                            this.map.invalidateSize();
                        }
                    }, 100);
                } catch (error) {
                    console.error('Error inicializando mapa:', error);
                    alert('Error al cargar el mapa. Por favor, intenta de nuevo.');
                }
            }, 200);
        },

        /**
         * Obtiene la dirección desde coordenadas (geocodificación inversa)
         */
        async getAddressFromCoords(lat, lng) {
            try {
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
                );
                const data = await response.json();
                this.deliveryLocation.address = data.display_name;
            } catch (error) {
                this.deliveryLocation.address = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
            }
        },

        /**
         * Confirma la ubicación y envía el pedido
         */
        confirmLocationAndSend() {
            this.showLocationModal = false;
            this.enviarPedidoWhatsApp();
        },

        /**
         * Elimina un producto del carrito según su posición en la lista.
         * @param {Number} index - La posición (índice) del producto a eliminar.
         */
        eliminarDelCarrito(index) {
            // .splice quita elementos de un array. (posición, cantidad)
            this.cart.splice(index, 1);
        },

        /**
         * Calcula el precio total sumando todos los items del carrito.
         * @returns {Number} La suma total.
         */
        get totalCarrito() {
            // .reduce recorre el array sumando el precio de cada item.
            // Empezamos la cuenta en 0.
            return this.cart.reduce((suma, item) => suma + item.precio, 0);
        },

        /**
         * Formatea un número como precio en pesos chilenos.
         * Ej: 1000 -> $1.000
         */
        formatearPrecio(precio) {
            return new Intl.NumberFormat('es-CL', {
                style: 'currency',
                currency: 'CLP'
            }).format(precio);
        },

        /**
         * Formatea el nombre de una categoría para que se vea bonito.
         */
        formatearCategoria(texto) {
            return texto.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        },

        /**
         * Devuelve la ruta de la imagen correspondiente según la categoría y el nombre.
         */
        obtenerImagen(categoria, nombre) {
            const cat = String(categoria).toLowerCase();
            const nom = String(nombre).toLowerCase();

            // Asignación de activos generados por IA (REALISTAS)
            if (nom.includes('hamburguesa') || nom.includes('smash') || cat.includes('hamburguesa')) {
                return 'assets/img/real_burger_glamor_shot_1768539265230.png';
            }
            if (nom.includes('churrasco') || cat.includes('churrasco') || cat.includes('big')) {
                return 'assets/img/real_churrasco_italiano_1768539281501.png';
            }
            if (nom.includes('completo') || nom.includes('italiano') || nom.includes('hot dog') || nom.includes('as ') || cat.includes('vienesas') || cat.includes('fajita')) {
                return 'assets/img/real_completo_italiano_1768539297673.png';
            }
            if (nom.includes('papas') || nom.includes('chorrillana') || cat.includes('papas') || cat.includes('extras')) {
                return 'assets/img/real_loaded_fries_1768539326745.png';
            }
            if (cat.includes('bebestibles')) {
                return 'https://source.unsplash.com/random/400x400/?soda,coke'; // Fallback para bebidas
            }

            // Imagen por defecto general
            return 'assets/img/real_burger_glamor_shot_1768539265230.png';
        },

        /**
         * Genera el enlace de WhatsApp con el pedido y redirige.
         */
        enviarPedidoWhatsApp() {
            if (this.cart.length === 0) return;

            let mensaje = '';

            // 1. Encabezado según método de entrega
            if (this.deliveryMethod === 'retiro') {
                mensaje += `*🏪 PEDIDO PARA RETIRAR EN LOCAL*\n`;
                mensaje += `------------------------------\n\n`;
            } else if (this.deliveryMethod === 'envio') {
                mensaje += `*🚚 PEDIDO PARA ENVÍO A DOMICILIO*\n`;
                mensaje += `------------------------------\n`;
                mensaje += `📍 *Dirección de entrega:*\n`;
                mensaje += `${this.deliveryLocation.address}\n`;
                mensaje += `🗺️ Ver ubicación: https://www.google.com/maps?q=${this.deliveryLocation.lat},${this.deliveryLocation.lng}\n\n`;
                mensaje += `------------------------------\n\n`;
            }

            // 2. Productos
            mensaje += `*PRODUCTOS:*\n`;
            this.cart.forEach((item) => {
                mensaje += `• 1x ${item.nombre} (${this.formatearPrecio(item.precio)})\n`;

                // Si el usuario escribió una nota, la agregamos
                if (item.notas && item.notas.trim() !== '') {
                    mensaje += `  _Nota: ${item.notas}_\n`;
                }
            });

            // 3. Total
            mensaje += `\n------------------------------\n`;
            mensaje += `*TOTAL A PAGAR: ${this.formatearPrecio(this.totalCarrito)}*\n\n`;

            // 4. Nota final según método
            if (this.deliveryMethod === 'retiro') {
                mensaje += `📍 *Retirar en:* Gral. Urrutia 343, San Bernardo\n`;
            }

            mensaje += `¡Gracias por tu pedido!`;

            // 5. Codificamos y enviamos
            const mensajeCodificado = encodeURIComponent(mensaje);
            const url = `https://wa.me/${this.telefonoTienda}?text=${mensajeCodificado}`;
            window.open(url, '_blank');

            // 6. Reset
            this.deliveryMethod = null;
            this.deliveryLocation = null;
            if (this.map) {
                this.map.remove();
                this.map = null;
            }
        }
    }));
});
