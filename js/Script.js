document.addEventListener('DOMContentLoaded', () => {

    let productsWeb1 = [
        { id: 1, name: 'Laptop', price: 1200.00, stock: 5, image: 'imagen/producto1.webp' },
        { id: 2, name: 'Mouse', price: 25.50, stock: 10, image: 'imagen/producto2.webp' },
        { id: 3, name: 'Teclado', price: 75.00, stock: 3, image: 'imagen/producto3.webp' },
        { id: 4, name: 'Queso', price: 15.00, stock: 7, image: 'imagen/producto4.webp' },
        { id: 5, name: 'Monitor Curvo', price: 350.00, stock: 4, image: 'imagen/producto5.webp' },
        { id: 6, name: 'Auriculares Inalámbricos', price: 99.99, stock: 12, image: 'imagen/producto6.webp' },
        { id: 7, name: 'Altavoces Bluetooth', price: 55.00, stock: 8, image: 'imagen/producto7.webp' },
        { id: 8, name: 'Cámara Web HD', price: 65.00, stock: 6, image: 'imagen/producto8.webp' },
        { id: 9, name: 'Impresora Multifunción', price: 180.00, stock: 2, image: 'imagen/producto9.webp' },
        { id: 10, name: 'Disco Duro Externo 1TB', price: 70.00, stock: 15, image: 'imagen/producto10.webp' },
        { id: 11, name: 'Silla Gamer', price: 250.00, stock: 1, image: 'imagen/producto11.webp' },
        { id: 12, name: 'Micrófono USB', price: 45.00, stock: 9, image: 'imagen/producto12.webp' },
        { id: 13, name: 'Cafetera Eléctrica', price: 85.50, stock: 5, image: 'imagen/producto13.webp' },
        { id: 14, name: 'Televisor 55 Pulgadas', price: 799.00, stock: 3, image: 'imagen/producto14.webp' }
    ];

    const adminSectionWeb1 = document.getElementById('admin-section-web1');
    const adminFormWeb1 = document.getElementById('admin-form-web1');
    const adminProductTableBodyWeb1 = document.querySelector('#admin-product-list-web1 tbody');

    const DEFAULT_ITEMS_WEB2 = [
        { id: 'a1', name: 'Arroz 1kg', price: 3.5, qty: 12, thumb: '🍚', desc: 'Arroz blanco de grano largo, ideal para acompañar.', category: 'Despensa' },
        { id: 'a2', name: 'Aceite 1L', price: 4.2, qty: 8, thumb: '🛢️', desc: 'Aceite vegetal para cocinar.', category: 'Despensa' },
        { id: 'a3', name: 'Azúcar 1kg', price: 2.1, qty: 15, thumb: '🍬', desc: 'Azúcar blanca refinada.', category: 'Despensa' },
        { id: 'a4', name: 'Leche 1L', price: 1.8, qty: 10, thumb: '🥛', desc: 'Leche entera pasteurizada.', category: 'Lácteos' },
        { id: 'a5', name: 'Café 250g', price: 3.9, qty: 5, thumb: '☕', desc: 'Café molido de tueste medio.', category: 'Bebidas' },
        { id: 'a6', name: 'Pan 1 unidad', price: 0.5, qty: 20, thumb: '🍞', desc: 'Pan fresco de la casa.', category: 'Panadería' },
        { id: 'a7', name: 'Galletas 200g', price: 1.9, qty: 18, thumb: '🍪', desc: 'Caja de galletas surtidas.', category: 'Snacks' },
        { id: 'a8', name: 'Huevos 12u', price: 2.8, qty: 12, thumb: '🥚', desc: 'Docena de huevos frescos.', category: 'Lácteos' },
        { id: 'a9', name: 'Jugo 1L', price: 2.2, qty: 10, thumb: '🧃', desc: 'Jugo natural exprimido.', category: 'Bebidas' },
        { id: 'a10', name: 'Queso 200g', price: 3.7, qty: 7, thumb: '🧀', desc: 'Queso semiduro en porción.', category: 'Lácteos' },
        { id: 'a11', name: 'Pasta 500g', price: 1.4, qty: 25, thumb: '🍝', desc: 'Pasta seca de sémola.', category: 'Despensa' },
        { id: 'a12', name: 'Sal 1kg', price: 0.9, qty: 30, thumb: '🧂', desc: 'Sal fina de mesa.', category: 'Despensa' },
        { id: 'a13', name: 'Mermelada 250g', price: 2.5, qty: 40, thumb: '🍯', desc: 'Mermelada de frutas, dulce y natural.' },
        { id: 'a14', name: 'Atún 120g', price: 2.0, qty: 50, thumb: '🐟', desc: 'Atún en lata en aceite.' },
        { id: 'a15', name: 'Salsa tomate 400g', price: 1.6, qty: 45, thumb: '🍅', desc: 'Salsa de tomate para cocinar.' },
        { id: 'a16', name: 'Levadura 50g', price: 0.8, qty: 80, thumb: '🧪', desc: 'Levadura instantánea para pan.' },
        { id: 'a17', name: 'Chocolate 100g', price: 1.7, qty: 36, thumb: '🍫', desc: 'Chocolate tableta, sabor clásico.' },
        { id: 'a18', name: 'Yogur 125g', price: 0.9, qty: 18, thumb: '🥛', desc: 'Yogur natural en porción.', category: 'Lácteos' },
        { id: 'a19', name: 'Cereal 300g', price: 2.9, qty: 16, thumb: '🥣', desc: 'Cereal integral para desayuno.', category: 'Desayuno' },
        { id: 'a20', name: 'Mantequilla 200g', price: 2.8, qty: 14, thumb: '🧈', desc: 'Mantequilla salada para cocinar.', category: 'Lácteos' },
        { id: 'a21', name: 'Jabón 90g', price: 1.2, qty: 20, thumb: '🧼', desc: 'Jabón de tocador, aroma suave.', category: 'Limpieza' },
        { id: 'a22', name: 'Arvejas 400g', price: 1.5, qty: 24, thumb: '🌱', desc: 'Arvejas en lata.', category: 'Conservas' },
        { id: 'a23', name: 'Harina 1kg', price: 1.1, qty: 30, thumb: '🌾', desc: 'Harina de trigo todo uso.', category: 'Despensa' },
        { id: 'a24', name: 'Papas 1kg', price: 0.95, qty: 20, thumb: '🥔', desc: 'Papas frescas para cocinar.', category: 'Verduras' },
        { id: 'a25', name: 'Leche en polvo 400g', price: 5.5, qty: 12, thumb: '🥛', desc: 'Leche en polvo de larga duración.', category: 'Lácteos' }
    ];

    const LS_INV_WEB2 = 'minimol_inventory_v1_web2'; /*puse el local storage por separado */
    const LS_CART_WEB2 = 'minimol_cart_v1_web2';

    let inventoryWeb2 = loadInventoryWeb2();
    let cartWeb2 = loadCartWeb2();

    const productsSectionWeb2 = document.getElementById('products-section-web2');
    const catalogWeb2 = document.getElementById('catalog-web2');
    const resultCountElWeb2 = document.getElementById('result-count-web2');

    const modeSelectionSection = document.getElementById('mode-selection');
    const modeUserBtnWeb2 = document.getElementById('mode-user-web2');
    const modeAdminBtnWeb1 = document.getElementById('mode-admin-web1');
    const modeBackBtn = document.getElementById('mode-back');

    const showSection = (section) => {
        modeSelectionSection.style.display = 'none';
        productsSectionWeb2.style.display = 'none';
        adminSectionWeb1.style.display = 'none';
        document.getElementById('cart-toggle-web2').style.display = 'none';

        section.style.display = 'block';

        if (section.id === 'products-section-web2') {
            document.getElementById('cart-toggle-web2').style.display = 'block';
        }

        modeUserBtnWeb2.style.display = 'none';
        modeAdminBtnWeb1.style.display = 'none';
        modeBackBtn.style.display = 'block';
    };

    const goBackToSelection = () => {
        document.getElementById('cart-web2-panel').classList.remove('open');
        document.getElementById('cart-backdrop-web2').hidden = true; 

        modeSelectionSection.style.display = 'block';
        productsSectionWeb2.style.display = 'none';
        adminSectionWeb1.style.display = 'none';
        document.getElementById('cart-toggle-web2').style.display = 'none';

        modeUserBtnWeb2.style.display = 'block';
        modeAdminBtnWeb1.style.display = 'block';
        modeBackBtn.style.display = 'none';
    };

    modeUserBtnWeb2.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(productsSectionWeb2);
        initWeb2App();
    });

    modeAdminBtnWeb1.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(adminSectionWeb1);
        renderAdminProductsWeb1();
    });
    
    modeBackBtn.addEventListener('click', (e) => {
        e.preventDefault();
        goBackToSelection();
    });

    const renderAdminProductsWeb1 = () => {
        adminProductTableBodyWeb1.innerHTML = '';
        productsWeb1.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><img src="${product.image}" alt="${product.name}"></td>
                <td>${product.name}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td>${product.stock}</td>
                <td>
                    <button class="edit-btn" data-id="${product.id}">Editar</button>
                    <button class="delete-btn" data-id="${product.id}">Eliminar</button>
                </td>
            `;
            adminProductTableBodyWeb1.appendChild(row);
        });

        document.querySelectorAll('#admin-product-list-web1 .edit-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                const productToEdit = productsWeb1.find(p => p.id === productId);
                if (productToEdit) {
                    document.getElementById('product-id-web1').value = productToEdit.id;
                    document.getElementById('product-name-web1').value = productToEdit.name;
                    document.getElementById('product-price-web1').value = productToEdit.price;
                    document.getElementById('product-stock-web1').value = productToEdit.stock;
                    document.getElementById('add-edit-btn-web1').textContent = 'Guardar Cambios';
                }
            });
        });

        document.querySelectorAll('#admin-product-list-web1 .delete-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                productsWeb1 = productsWeb1.filter(p => p.id !== productId);
                renderAdminProductsWeb1();
            });
        });
    };

    adminFormWeb1.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('product-id-web1').value;
        const name = document.getElementById('product-name-web1').value;
        const price = parseFloat(document.getElementById('product-price-web1').value);
        const stock = parseInt(document.getElementById('product-stock-web1').value);

        if (id) {
            const productIndex = productsWeb1.findIndex(p => p.id === parseInt(id));
            if (productIndex !== -1) {
                const image = productsWeb1[productIndex].image;
                productsWeb1[productIndex] = { id: parseInt(id), name, price, stock, image };
            }
        } else {
            const newId = productsWeb1.length > 0 ? Math.max(...productsWeb1.map(p => p.id)) + 1 : 1;
            productsWeb1.push({ id: newId, name, price, stock, image: `imagen/producto${newId}.webp` });
        }

        adminFormWeb1.reset();
        document.getElementById('product-id-web1').value = '';
        document.getElementById('add-edit-btn-web1').textContent = 'Agregar Producto';
        renderAdminProductsWeb1();
    });


    function toastWeb2(msg, ms=2200){
        const c = document.getElementById('toast-container-web2');
        if (!c) return;
        const t = document.createElement('div');
        t.className = 'toast-web2';
        t.textContent = msg;
        c.appendChild(t);
        requestAnimationFrame(()=> t.classList.add('show'));
        setTimeout(()=>{ t.classList.remove('show'); setTimeout(()=> t.remove(),300); }, ms);
    }
    
    function loadInventoryWeb2(){
        try{
            const raw = localStorage.getItem(LS_INV_WEB2);
            if(raw) return JSON.parse(raw);
        }catch(e){console.error('Error leyendo storage', e)}
        const seed = JSON.parse(JSON.stringify(DEFAULT_ITEMS_WEB2)).map(it=>{
            if(typeof it.qty !== 'number' || it.qty < 12) it.qty = 12;
            return it;
        });
        localStorage.setItem(LS_INV_WEB2, JSON.stringify(seed));
        return seed;
    }
    function saveInventoryWeb2(){
        localStorage.setItem(LS_INV_WEB2, JSON.stringify(inventoryWeb2));
    }
    function loadCartWeb2(){
        try{
            const raw = localStorage.getItem(LS_CART_WEB2);
            if(raw) return JSON.parse(raw);
        }catch(e){console.error('Error leyendo cart', e)}
        return {};
    }
    function saveCartWeb2(){
        localStorage.setItem(LS_CART_WEB2, JSON.stringify(cartWeb2));
    }
    function formatPriceWeb2(v){
        return `$ ${v.toFixed(2)}`;
    }

    function renderCatalogWeb2(){
        catalogWeb2.innerHTML = '';
        const q = (window._minimol_search_web2||'').trim().toLowerCase();
        const priceFilter = window._minimol_priceFilter_web2 || 'all';
        const categoryFilter = window._minimol_categoryFilter_web2 || 'all';
        
        const visible = inventoryWeb2.filter(item => {
            if(q){
                const hay = (item.name + ' ' + (item.desc||'')).toLowerCase();
                if(!hay.includes(q)) return false;
            }
            if(categoryFilter !== 'all' && item.category !== categoryFilter) return false;
            if(priceFilter==='cheap') return item.price < 2;
            if(priceFilter==='mid') return item.price >=2 && item.price <= 3.5;
            if(priceFilter==='exp') return item.price > 3.5;
            return true;
        });

        if(resultCountElWeb2) resultCountElWeb2.textContent = `${visible.length} resultados`;

        visible.forEach(item => {
            const card = document.createElement('article');
            card.className = 'card-web2';
            const reserved = cartWeb2[item.id]||0;
            const available = Math.max(0, item.qty - reserved);
            if(available===0) card.classList.add('out-web2');
            const thumb = `<div class="thumb-web2">${item.thumb || '📦'}</div>`;
            
            card.innerHTML = `
                ${thumb}
                <div>
                    <div class="title-web2">${item.name}</div>
                    <div class="small-web2">${formatPriceWeb2(item.price)}</div>
                    <div class="desc-web2">${item.desc ? item.desc : ''}</div>
                    <div class="cat-tag-web2">${item.category || ''}</div>
                </div>
                <div class="meta-web2">
                    <div class="small-web2">Disponibles: <strong>${available}</strong></div>
                    <div class="controls-web2">
                        <div class="qty-controls-web2">
                            <button class="btn-qty-web2" data-dec="${item.id}" aria-label="Restar">−</button>
                            <input type="number" min="1" value="1" data-id="${item.id}" aria-label="Cantidad a comprar">
                            <button class="btn-qty-web2" data-inc="${item.id}" aria-label="Sumar">+</button>
                        </div>
                        <button class="btn-web2" data-buy="${item.id}">Añadir</button>
                    </div>
                </div>
            `;
            catalogWeb2.appendChild(card);
        });
        document.querySelectorAll('#catalog-web2 [data-buy]').forEach(btn => {
            btn.addEventListener('click', onBuyWeb2);
        });
        document.querySelectorAll('#catalog-web2 [data-inc]').forEach(btn => btn.addEventListener('click', onIncWeb2));
        document.querySelectorAll('#catalog-web2 [data-dec]').forEach(btn => btn.addEventListener('click', onDecWeb2));
    }

    function renderCartWeb2(){
        const el = document.getElementById('cart-list-web2');
        const ids = Object.keys(cartWeb2);
        if(ids.length===0){
            el.innerHTML = '<div class="cart-empty-web2">Vacío</div>';
        }else{
            el.innerHTML = ids.map(id => {
                const it = inventoryWeb2.find(x=>x.id===id);
                if (!it) return '';
                const q = cartWeb2[id];
                const thumb = `<div class="thumb-web2">${it.thumb || '📦'}</div>`;
                let pct = 0;
                if(q >= 20) pct = 0.10;
                else if(q >= 10) pct = 0.05;
                const lineSubtotal = it.price * q;
                const discount = +(lineSubtotal * pct).toFixed(2);
                const lineTotal = lineSubtotal - discount;
                const discountHtml = pct>0 ? `<div class="line-discount-web2">Descuento ${Math.round(pct*100)}%: -${formatPriceWeb2(discount)}</div>` : '';
                let hintHtml = '';
                const nextQtyFor5 = 10;
                const nextQtyFor10 = 20;
                if(pct===0){
                    if(q < nextQtyFor5){
                        const need = nextQtyFor5 - q;
                        hintHtml = `<div class="line-hint-web2">Compra ${need} más para obtener 5% de descuento</div>`;
                    }
                }else if(pct===0.05){
                    if(q < nextQtyFor10){
                        const need = nextQtyFor10 - q;
                        hintHtml = `<div class="line-hint-web2">Compra ${need} más para aumentar a 10% de descuento</div>`;
                    }
                }
                return `
                    <div class="cart-item-web2" data-id="${id}">
                        <div>
                            ${thumb}
                            <div>
                                <div class="title-web2">${it.name}</div>
                                <div class="small-web2">${formatPriceWeb2(it.price)} x <input class="cart-qty-web2" data-cart-qty="${id}" type="number" min="1" value="${q}" style="width:64px"> = ${formatPriceWeb2(lineTotal)}</div>
                                ${discountHtml}
                                ${hintHtml}
                            </div>
                        </div>
                        <div class="line-actions-web2">
                            <button class="btn-web2 ghost-web2" data-cart-remove="${id}">Eliminar</button>
                        </div>
                    </div>
                `;
            }).join('');
        }
        let totalBefore = 0;
        let totalDiscount = 0;
        Object.keys(cartWeb2).forEach(id => {
            const it = inventoryWeb2.find(x=>x.id===id);
            if (!it) return;
            const q = cartWeb2[id];
            const lineSubtotal = it.price * q;
            let pct = 0;
            if(q >= 20) pct = 0.10;
            else if(q >= 10) pct = 0.05;
            const discount = +(lineSubtotal * pct);
            totalBefore += lineSubtotal;
            totalDiscount += discount;
        });
        const totalAfter = totalBefore - totalDiscount;
        const totalElem = document.getElementById('cart-total-web2');
        if(totalDiscount>0){
            totalElem.textContent = `Total: ${formatPriceWeb2(totalAfter)} (Ahorro ${formatPriceWeb2(totalDiscount)})`;
        }else{
            totalElem.textContent = `Total: ${formatPriceWeb2(totalAfter)}`;
        }
        saveCartWeb2();
        updateCartCountWeb2();
        document.querySelectorAll('#cart-list-web2 [data-cart-remove]').forEach(b=> b.addEventListener('click', onCartRemoveWeb2));
        document.querySelectorAll('#cart-list-web2 [data-cart-qty]').forEach(inp=> inp.addEventListener('change', onCartQtyChangeWeb2));
    }

    function updateCartCountWeb2(){
        const count = Object.keys(cartWeb2).reduce((s,id)=> s + (cartWeb2[id]||0), 0);
        const el = document.getElementById('cart-count-web2');
        if(el) el.textContent = String(count);
    }

    function onBuyWeb2(e){
        const id = e.currentTarget.dataset.buy;
        const input = document.querySelector(`#catalog-web2 input[data-id="${id}"]`);
        let q = parseInt(input.value,10) || 0;
        if(q<=0){ alert('Ingresa una cantidad válida'); return; }
        const item = inventoryWeb2.find(x=>x.id===id);
        if(!item) return;
        const reserved = cartWeb2[id]||0;
        const available = Math.max(0, item.qty - reserved);
        if(q>available){ toastWeb2(`Solo quedan ${available} unidades disponibles de ${item.name}`); return; }
        
        cartWeb2[id] = (cartWeb2[id]||0) + q;
        renderCatalogWeb2();
        renderCartWeb2();
        e.currentTarget.textContent = 'Añadido';
        setTimeout(()=> e.currentTarget.textContent = 'Añadir', 900);
        toastWeb2(`${item.name} añadido al carrito`);
    }
/*continuar mañana*/
    function onIncWeb2(e){
        const id = e.currentTarget.dataset.inc;
        const input = document.querySelector(`#catalog-web2 input[data-id="${id}"]`);
        input.value = Math.max(1, parseInt(input.value||'1',10) + 1);
    }
    function onDecWeb2(e){
        const id = e.currentTarget.dataset.dec;
        const input = document.querySelector(`#catalog-web2 input[data-id="${id}"]`);
        input.value = Math.max(1, parseInt(input.value||'1',10) - 1);
    }
    function onCartRemoveWeb2(e){
        const id = e.currentTarget.dataset.cartRemove;
        if(!confirm('Eliminar este item del carrito y liberar la reserva?')) return;
        delete cartWeb2[id];
        renderCatalogWeb2();
        renderCartWeb2();
        toastWeb2('Item eliminado');
    }
    function onCartQtyChangeWeb2(e){
        const id = e.currentTarget.dataset.cartQty;
        let v = parseInt(e.currentTarget.value||'0',10) || 0;
        if(v<=0){
            delete cartWeb2[id];
            renderCatalogWeb2();
            renderCartWeb2();
            return;
        }
        const it = inventoryWeb2.find(x=>x.id===id);
        if(v>it.qty){
            toastWeb2(`Máximo ${it.qty} disponibles`);
            v = it.qty;
        }
        cartWeb2[id] = v;
        renderCatalogWeb2();
        renderCartWeb2();
    }
    function clearCartWeb2(){
        if(!confirm('Vaciar el carrito y liberar reservas?')) return;
        cartWeb2 = {};
        saveCartWeb2();
        renderCatalogWeb2();
        renderCartWeb2();
        toastWeb2('Carrito vaciado');
    }

    /* Funcion de pago (no real) Descuenta el stok y vacia el carrito*/
    function checkoutWeb2(){
        /*verifica el carrito*/
        if(Object.keys(cartWeb2).length===0){ 
            alert('El carrito está vacío. Añade algunos artículos antes de pagar.'); 
            return; 
        }
        
        /*confirma compra*/
        if(!confirm('Confirmar compra y descontar stock? Esta acción es irreversible.')) return;
        
        /*Descontar stock del inventario*/
        Object.keys(cartWeb2).forEach(id => {
            const it = inventoryWeb2.find(x=>x.id===id);
            if(!it) return;
            const q = cartWeb2[id];
            it.qty = Math.max(0, it.qty - q);
        });

        /*vacio el arrito y guarda*/
        cartWeb2 = {};
        saveInventoryWeb2();
        saveCartWeb2();

        /*actualiza y notifica*/
        renderCatalogWeb2();
        renderCartWeb2();
        alert('✅ Pago simulado finalizado con éxito. El stock ha sido descontado. Gracias por tu compra.');
    }

    function initWeb2App() {
        renderCatalogWeb2();
        renderCartWeb2();
        updateCartCountWeb2();
        
        const searchWeb2 = document.getElementById('search-web2');
        const priceWeb2 = document.getElementById('price-filter-web2');
        const catWeb2 = document.getElementById('category-filter-web2');

        /*busca*/
        if(searchWeb2){
            let _deb = null;
            searchWeb2.oninput = (e) => {
                clearTimeout(_deb);
                const val = e.currentTarget.value || '';
                _deb = setTimeout(()=>{
                    window._minimol_search_web2 = val;
                    renderCatalogWeb2();
                }, 220);
            };
        }
        /*filtro precio*/
        if(priceWeb2){
            priceWeb2.onchange = (e) => {
                window._minimol_priceFilter_web2 = e.currentTarget.value || 'all';
                renderCatalogWeb2();
            };
        }
        /*filtrocategoria*/
        if(catWeb2){
            const existing = Array.from(catWeb2.querySelectorAll('option')).map(o=>o.value);
            const cats = Array.from(new Set(inventoryWeb2.map(i=>i.category).filter(Boolean)));
            cats.forEach(c => {
                if(existing.includes(c)) return;
                const opt = document.createElement('option');
                opt.value = c;
                opt.textContent = c;
                catWeb2.appendChild(opt);
            });
            catWeb2.onchange = (e) => {
                window._minimol_categoryFilter_web2 = e.currentTarget.value || 'all';
                renderCatalogWeb2();
            };
        }

        document.getElementById('clear-cart-web2').onclick = clearCartWeb2;
        document.getElementById('checkout-web2').onclick = checkoutWeb2;

        const toggle = document.getElementById('cart-toggle-web2');
        const panel = document.getElementById('cart-web2-panel');
        const close = document.getElementById('cart-close-web2');
        const backdrop = document.getElementById('cart-backdrop-web2');
        
        if (toggle) toggle.onclick = () => { panel.classList.add('open'); backdrop.hidden = false; };
        if (close) close.onclick = () => { panel.classList.remove('open'); backdrop.hidden = true; };
        if (backdrop) backdrop.onclick = () => { panel.classList.remove('open'); backdrop.hidden = true; };
    }

    goBackToSelection();
});