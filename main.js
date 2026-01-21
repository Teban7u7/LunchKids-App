import * as THREE from 'https://esm.sh/three@0.160.0';

// --- 3D Background Logic ---
const init3DBackground = () => {
    const container = document.getElementById('canvas-container');
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xFFFFFF, 10, 50);
    scene.background = new THREE.Color(0xFFFFFF); // White base

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Lighting - Brighter for Pastel Look
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1); // Increased intensity
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.3);
    directionalLight.position.set(5, 10, 7);
    scene.add(directionalLight);

    // Floating Shapes
    const shapes = [];
    const geometries = [
        new THREE.TorusGeometry(1, 0.4, 16, 50), // Donut
        new THREE.SphereGeometry(0.8, 32, 32),   // Ball/Fruit
        new THREE.ConeGeometry(0.8, 1.5, 32),    // Ice cream coneish
        new THREE.BoxGeometry(1, 1, 1)           // Cube/Box
    ];

    const colors = [0xFF9AA2, 0xC7CEEA, 0xB5EAD7, 0xFFFFD1]; // Pastel Pink, Blue, Green, Yellow

    for (let i = 0; i < 20; i++) {
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        // Changed to MeshToonMaterial for a flatter, cuter look
        const material = new THREE.MeshToonMaterial({
            color: colors[Math.floor(Math.random() * colors.length)],
        });

        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.x = (Math.random() - 0.5) * 40;
        mesh.position.y = (Math.random() - 0.5) * 40;
        mesh.position.z = (Math.random() - 0.5) * 20 - 10;

        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;

        mesh.userData = {
            rotX: (Math.random() - 0.5) * 0.02,
            rotY: (Math.random() - 0.5) * 0.02,
            floatSpeed: Math.random() * 0.01 + 0.005,
            floatOffset: Math.random() * Math.PI * 2
        };

        scene.add(mesh);
        shapes.push(mesh);
    }

    camera.position.z = 5;

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX) / 100;
        mouseY = (event.clientY - windowHalfY) / 100;
    });

    // Animation Loop
    const animate = () => {
        requestAnimationFrame(animate);

        targetX = mouseX * 0.5;
        targetY = mouseY * 0.5;

        camera.position.x += (mouseX - camera.position.x) * 0.05;
        camera.position.y += (-mouseY - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        const time = Date.now() * 0.001;

        shapes.forEach(mesh => {
            mesh.rotation.x += mesh.userData.rotX;
            mesh.rotation.y += mesh.userData.rotY;
            mesh.position.y += Math.sin(time + mesh.userData.floatOffset) * mesh.userData.floatSpeed;
        });

        renderer.render(scene, camera);
    };

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

// --- App Data & Logic ---
const menuItems = [
    {
        id: 1,
        name: "Sándwich Dino",
        description: "Cortado en forma de dinosaurio con jamón y queso.",
        price: 2.50,
        calories: 320,
        image: "./assets/dino_sandwich.png"
    },
    {
        id: 2,
        name: "Fruta Mágica",
        description: "Brochetas de fruta de temporada con chispas.",
        price: 1.75,
        calories: 110,
        image: "./assets/fruit_skewers.png"
    },
    {
        id: 3,
        name: "Juguito Feliz",
        description: "Jugo de naranja natural exprimido al momento.",
        price: 1.25,
        calories: 90,
        image: "./assets/orange_juice.png"
    },
    {
        id: 4,
        name: "Wrap de Pollo",
        description: "Tortilla suave con pollito a la plancha y lechuga.",
        price: 3.00,
        calories: 380,
        image: "./assets/chicken_wrap.png"
    },
    {
        id: 5,
        name: "Galleta Gigante",
        description: "Galleta de avena con chispas de chocolate.",
        price: 1.00,
        calories: 210,
        image: "./assets/giant_cookie.png"
    },
    {
        id: 6,
        name: "Yogurt Mix",
        description: "Yogurt griego con granola y miel.",
        price: 2.00,
        calories: 180,
        image: "./assets/yogurt_bowl.png"
    }
];

let cart = [];

const renderMenu = () => {
    const container = document.getElementById('menuContainer');
    container.innerHTML = menuItems.map(item => `
    <div class="card">
      <div class="card-image-container">
         <img src="${item.image}" alt="${item.name}">
      </div>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      
      <div class="allergen-row" title="Alérgenos Comunes: Trigo, Lácteos, Nueces, Huevo">
        <!-- Demo allergens based on ID -->
        <span class="allergen-icon" title="Contiene Trigo">🌾</span>
        <span class="allergen-icon" title="Contiene Lácteos">🥛</span>
        ${item.id % 2 === 0 ? '<span class="allergen-icon" title="Contiene Frutos Secos">🥜</span>' : ''}
      </div>

      <span class="calories-tag">🔥 ${item.calories} kcal</span>
      <div class="price-row">
        <span class="price">$${item.price.toFixed(2)}</span>
        <button class="add-btn" onclick="document.dispatchEvent(new CustomEvent('addToCart', { detail: ${item.id} }))">
          Agregar +
        </button>
      </div>
    </div>
  `).join('');
};

const updateCartUI = () => {
    const cartLayout = document.getElementById('cartItems');
    const countSpan = document.getElementById('cartCount');
    const totalSpan = document.getElementById('cartTotal');

    countSpan.innerText = cart.length;

    if (cart.length === 0) {
        cartLayout.innerHTML = '<p class="empty-msg">Tu lonchera está vacía ☹️</p>';
        totalSpan.innerText = '$0.00';
        return;
    }

    // Calculate totals
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalSpan.innerText = `$${total.toFixed(2)}`;

    // Render items
    cartLayout.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="item-details">
        <h4>${item.name}</h4>
        <span>$${item.price.toFixed(2)}</span>
      </div>
      <button class="remove-btn" onclick="document.dispatchEvent(new CustomEvent('removeFromCart', { detail: ${index} }))">
        ✕
      </button>
    </div>
  `).join('');
};

// Event Listeners setup
const setupEvents = () => {
    // Add to Cart Logic (using custom events to bridge HTML inline onclick to Module scope)
    document.addEventListener('addToCart', (e) => {
        const item = menuItems.find(i => i.id === e.detail);
        if (item) {
            cart.push(item);
            updateCartUI();
            // Open sidebar on add
            document.getElementById('cartSidebar').classList.add('open');
        }
    });

    document.addEventListener('removeFromCart', (e) => {
        cart.splice(e.detail, 1);
        updateCartUI();
    });

    // Sidebar Toggles
    const cartBtn = document.getElementById('cartBtn');
    const closeCart = document.getElementById('closeCart');
    const sidebar = document.getElementById('cartSidebar');

    cartBtn.addEventListener('click', () => {
        sidebar.classList.add('open');
    });

    closeCart.addEventListener('click', () => {
        sidebar.classList.remove('open');
    });

    // Navigation Logic
    const menuBtn = document.getElementById('menuBtn');
    const aboutBtn = document.getElementById('aboutBtn');
    const homeView = document.getElementById('homeView');
    const aboutView = document.getElementById('aboutView');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.add('active');
        aboutBtn.classList.remove('active');
        homeView.classList.remove('hidden');
        aboutView.classList.add('hidden');
    });

    aboutBtn.addEventListener('click', () => {
        aboutBtn.classList.add('active');
        menuBtn.classList.remove('active');
        aboutView.classList.remove('hidden');
        homeView.classList.add('hidden');
    });

    // Checkout Logic
    const checkoutBtn = document.querySelector('.checkout-btn');
    const nameInput = document.getElementById('childName');
    const surnameInput = document.getElementById('childSurname');
    const gradeInput = document.getElementById('schoolGrade');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');

    const showToast = (message) => {
        toastMsg.innerText = message;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    };

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('⚠️ Tu lonchera está vacía');
            return;
        }

        let valid = true;
        const inputs = [nameInput, surnameInput, gradeInput];

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('error');
                setTimeout(() => input.classList.remove('error'), 1000);
                valid = false;
            }
        });

        if (!valid) {
            showToast('⚠️ Por favor completa todos los datos del estudiante');
            return;
        }

        // WhatsApp Redirection Logic
        const phoneNumber = "593962385884"; // Updated number

        let message = `¡Hola LunchKids! 🥪\nNuevo pedido escolar:\n\n`;
        message += `👤 *Estudiante:* ${nameInput.value} ${surnameInput.value}\n`;
        message += `📚 *Grado/Curso:* ${gradeInput.value}\n`;
        message += `� *Lugar:* Patio de la Escuela\n\n`;
        message += `*Pedido:*\n`;

        cart.forEach(item => {
            message += `• ${item.name} - $${item.price.toFixed(2)}\n`;
        });

        const total = document.getElementById('cartTotal').innerText;
        message += `\n*Total a pagar: ${total}*\n\n`;
        message += `ℹ️ *Método de pago:* Transferencia\n`;
        message += `📅 *Nota:* Si es planificación semanal, realizo el pago del 50%.`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        // Open WhatsApp
        window.open(whatsappUrl, '_blank');

        // Clear cart
        cart = [];
        updateCartUI();
        inputs.forEach(input => input.value = '');
        sidebar.classList.remove('open');

        showToast('🚀 ¡Redirigiendo a WhatsApp!');
    });
};

// Initialization
window.addEventListener('load', () => {
    init3DBackground();
    renderMenu();
    setupEvents();
});
