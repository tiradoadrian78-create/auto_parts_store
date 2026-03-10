// Header Scroll Effect
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mock Data for Cascading Dropdowns
const carData = {
    toyota: {
        modelos: ['Corolla', 'Camry', 'Hilux', 'Supra'],
        anios: ['2020', '2021', '2022', '2023', '2024']
    },
    ford: {
        modelos: ['Mustang', 'F-150', 'Ranger', 'Bronco'],
        anios: ['2019', '2020', '2021', '2022', '2023']
    },
    bmw: {
        modelos: ['M3', 'M4', 'M5', 'X5'],
        anios: ['2021', '2022', '2023', '2024']
    },
    honda: {
        modelos: ['Civic Type R', 'Accord', 'CR-V'],
        anios: ['2018', '2019', '2020', '2022']
    },
    audi: {
        modelos: ['RS4', 'RS6', 'R8', 'Q8'],
        anios: ['2020', '2021', '2022', '2023', '2024']
    }
};

const marcaSelect = document.getElementById('marca');
const modeloSelect = document.getElementById('modelo');
const anioSelect = document.getElementById('anio');

// Update Models based on Brand
marcaSelect.addEventListener('change', (e) => {
    const marca = e.target.value;
    
    // Reset secondary dropdowns
    modeloSelect.innerHTML = '<option value="">Selecciona</option>';
    anioSelect.innerHTML = '<option value="">Selecciona</option>';
    
    if (marca && carData[marca]) {
        modeloSelect.disabled = false;
        // Populate models
        carData[marca].modelos.forEach(modelo => {
            const option = document.createElement('option');
            option.value = modelo.toLowerCase();
            option.textContent = modelo;
            modeloSelect.appendChild(option);
        });
    } else {
        modeloSelect.disabled = true;
        anioSelect.disabled = true;
    }
});

// Update Years based on Model (Simplified to use brand years)
modeloSelect.addEventListener('change', (e) => {
    const modelo = e.target.value;
    const marca = marcaSelect.value;
    
    anioSelect.innerHTML = '<option value="">Selecciona</option>';
    
    if (modelo && marca && carData[marca]) {
        anioSelect.disabled = false;
        carData[marca].anios.forEach(anio => {
            const option = document.createElement('option');
            option.value = anio;
            option.textContent = anio;
            anioSelect.appendChild(option);
        });
    } else {
        anioSelect.disabled = true;
    }
});

// Toast Notifications System
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Auto remove element after animation
    setTimeout(() => {
        if(toast.parentElement) {
            toast.remove();
        }
    }, 3000);
}

// Shopping Cart Logic (Mock)
let cartCount = 0;
const badge = document.querySelector('.badge');
const addToCartBtns = document.querySelectorAll('.add-to-cart');

addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        cartCount++;
        badge.textContent = cartCount;
        showToast('¡Producto agregado al carrito con éxito!');
        
        // Add subtle pop animation to badge
        badge.style.transform = 'scale(1.5)';
        setTimeout(() => badge.style.transform = 'scale(1)', 200);
    });
});

// Form Submission
const searchForm = document.getElementById('searchForm');
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const marca = marcaSelect.options[marcaSelect.selectedIndex].text;
    const modelo = modeloSelect.options[modeloSelect.selectedIndex].text;
    const anio = anioSelect.options[anioSelect.selectedIndex].text;
    
    showToast(`Buscando piezas para: ${marca} ${modelo} (${anio})...`);
});

// Smooth scroll for nav links
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Highlight active
            document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
        }
    });
});
