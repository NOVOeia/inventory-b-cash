// Application State
let currentUser = null;
let properties = [];
let users = [];
let leads = [];
let uploadedPhotos = [];
let freeTextUploadedPhotos = [];
let pendingRegistrations = [];

// DOM Elements
const loginContainer = document.getElementById('loginContainer');
const mainApp = document.getElementById('mainApp');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const userDisplay = document.getElementById('userDisplay');
const logoutBtn = document.getElementById('logoutBtn');

// Navigation Elements
const propertiesLink = document.getElementById('propertiesLink');
const myListLink = document.getElementById('myListLink');
const submitPropertyLink = document.getElementById('submitPropertyLink');
const adminLink = document.getElementById('adminLink');
const propertiesSection = document.getElementById('propertiesSection');
const myListSection = document.getElementById('myListSection');
const submitPropertySection = document.getElementById('submitPropertySection');
const adminSection = document.getElementById('adminSection');
const myPropertiesList = document.getElementById('myPropertiesList');
const myListEmpty = document.getElementById('myListEmpty');

// Search Elements
const searchBtn = document.getElementById('searchBtn');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const searchZipcode = document.getElementById('searchZipcode');
const searchCity = document.getElementById('searchCity');
const searchCounty = document.getElementById('searchCounty');
const searchMinPrice = document.getElementById('searchMinPrice');
const searchMaxPrice = document.getElementById('searchMaxPrice');
const searchPropertyType = document.getElementById('searchPropertyType');
const availablePropertiesList = document.getElementById('availablePropertiesList');
const soldPropertiesList = document.getElementById('soldPropertiesList');
const propertyCount = document.getElementById('propertyCount');
const emailSelectedBtn = document.getElementById('emailSelectedBtn');
const selectedCount = document.getElementById('selectedCount');

// Form Elements
const structuredForm = document.getElementById('structuredForm');
const freeTextForm = document.getElementById('freeTextForm');
const structuredFormContent = document.getElementById('structuredFormContent');
const freeTextFormContent = document.getElementById('freeTextFormContent');
const propertySubmissionForm = document.getElementById('propertySubmissionForm');
const freeTextSubmissionForm = document.getElementById('freeTextSubmissionForm');
const freeTextImageInput = document.getElementById('freeTextImageInput');
const freeTextImageDropZone = document.getElementById('freeTextImageDropZone');
const freeTextImagePreview = document.getElementById('freeTextImagePreview');

// Modal Elements
const propertyModal = new bootstrap.Modal(document.getElementById('propertyModal'));
const propertyModalBody = document.getElementById('propertyModalBody');
const interestBtn = document.getElementById('interestBtn');
const downloadPropertyBtn = document.getElementById('downloadPropertyBtn');
const interestForm = document.getElementById('interestForm');
const interestSubmissionForm = document.getElementById('interestSubmissionForm');
const cancelInterestBtn = document.getElementById('cancelInterestBtn');

// Global variables
let selectedProperties = new Set();
let currentPropertyId = null;
let userInterestedProperties = []; // Store user's interested properties

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    loadSampleData();
    setupEventListeners();
    showLogin();
});

// Load Sample Data
function loadSampleData() {
    // Sample users
    users = [
        { id: 1, username: 'admin', password: 'admin123', email: 'admin@example.com', role: 'admin', status: 'active', fullName: 'Administrador Principal', phone: '305-555-0001' },
        { id: 2, username: 'user1', password: 'user123', email: 'user1@example.com', role: 'user', status: 'active', fullName: 'Juan Pérez', phone: '305-555-0002' },
        { id: 3, username: 'inversor', password: 'inv123', email: 'inversor@example.com', role: 'user', status: 'active', fullName: 'María González', phone: '305-555-0003' },
        { id: 4, username: 'agente', password: 'agent123', email: 'agente@example.com', role: 'user', status: 'active', fullName: 'Carlos Rodríguez', phone: '305-555-0004' }
    ];

    // Sample properties
    properties = [
        {
            id: 1,
            address: '123 Main St, Miami, FL 33101',
            type: 'single-family',
            area: 1500,
            price: 250000,
            repairs: 25000,
            arv: 350000,
            rent: 2500,
            investmentType: 'fix-flip',
            description: 'Great investment opportunity in Miami',
            status: 'approved',
            propertyStatus: 'available',
            submittedBy: 'admin',
            submittedDate: '2024-01-15',
            bedrooms: 3,
            bathrooms: 2,
            garages: 2,
            yearBuilt: 2005
        },
        {
            id: 2,
            address: '456 Ocean Ave, Miami Beach, FL 33139',
            type: 'condo',
            area: 1200,
            price: 300000,
            repairs: 15000,
            arv: 380000,
            rent: 2800,
            investmentType: 'buy-hold',
            description: 'Beachfront condo with great rental potential',
            status: 'approved',
            propertyStatus: 'sold',
            submittedBy: 'admin',
            submittedDate: '2024-01-16',
            bedrooms: 2,
            bathrooms: 2,
            garages: 1,
            yearBuilt: 2010,
            soldDate: '2024-02-01',
            soldPrice: 365000
        },
        {
            id: 3,
            address: '789 Palm Dr, Coral Gables, FL 33134',
            type: 'townhouse',
            area: 1800,
            price: 450000,
            repairs: 30000,
            arv: 550000,
            rent: 3500,
            investmentType: 'buy-hold',
            description: 'Luxury townhouse in prestigious Coral Gables',
            status: 'approved',
            propertyStatus: 'available',
            submittedBy: 'admin',
            submittedDate: '2024-01-20',
            bedrooms: 4,
            bathrooms: 3,
            garages: 2,
            yearBuilt: 2018
        },
        {
            id: 4,
            address: '321 Brickell Ave, Miami, FL 33131',
            type: 'multi-family',
            area: 2400,
            price: 650000,
            repairs: 45000,
            arv: 800000,
            rent: 5500,
            investmentType: 'brrrr',
            description: 'Multi-family property in downtown Miami',
            status: 'approved',
            propertyStatus: 'sold',
            submittedBy: 'admin',
            submittedDate: '2024-01-10',
            bedrooms: 6,
            bathrooms: 4,
            garages: 3,
            yearBuilt: 2000,
            soldDate: '2024-01-25',
            soldPrice: 785000
        }
    ];

    // Sample leads
    leads = [
        { id: 1, propertyId: 1, name: 'John Doe', email: 'john@example.com', phone: '305-123-4567', message: 'Interested in this property', date: '2024-01-17' }
    ];
}

// Setup Event Listeners
function setupEventListeners() {
    // Login
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Navigation
    if (propertiesLink) {
        propertiesLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('properties');
        });
    }
    
    if (myListLink) {
        myListLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('myList');
        });
    }
    
    if (submitPropertyLink) {
        submitPropertyLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('submitProperty');
        });
    }
    
    if (adminLink) {
        adminLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('admin');
        });
    }

    // Search
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', clearSearch);
    }

    // Property Submission
    if (propertySubmissionForm) {
        propertySubmissionForm.addEventListener('submit', handlePropertySubmission);
    }
    
    if (freeTextSubmissionForm) {
        freeTextSubmissionForm.addEventListener('submit', handleFreeTextSubmission);
    }

    // Interest Button
    if (interestBtn) {
        interestBtn.addEventListener('click', showInterestForm);
    }
    
    // Interest Form
    if (interestSubmissionForm) {
        interestSubmissionForm.addEventListener('submit', handleInterestSubmission);
    }
    
    // Cancel Interest Button
    if (cancelInterestBtn) {
        cancelInterestBtn.addEventListener('click', hideInterestForm);
    }
    
    // Download Property Button
    if (downloadPropertyBtn) {
        downloadPropertyBtn.addEventListener('click', () => {
            if (currentPropertyId) {
                downloadPropertySheet(currentPropertyId);
            }
        });
    }
    
    // Email Selected Properties Button
    if (emailSelectedBtn) {
        emailSelectedBtn.addEventListener('click', emailSelectedProperties);
    }
    
    // Property Checkboxes (using event delegation)
    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('property-checkbox')) {
            updateSelectedProperties();
        }
    });
    
    // Setup image upload for free text form
    setupImageUpload();

    // Form switching
    const submissionTypeRadios = document.querySelectorAll('input[name="submissionType"]');
    submissionTypeRadios.forEach(radio => {
        radio.addEventListener('change', handleSubmissionTypeChange);
    });
}

// Login Functions
function handleLogin(e) {
    e.preventDefault();
    console.log('Login function called');
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const isAdminCheckbox = document.getElementById('isAdmin');
    const isAdminSelected = isAdminCheckbox ? isAdminCheckbox.checked : false;
    
    console.log('Username:', username);
    console.log('Password:', password);
    console.log('Is admin selected:', isAdminSelected);
    console.log('Users in database:', users);
    
    // Check if user has pending registration
    const pendingRegistration = pendingRegistrations.find(r => r.username === username && r.password === password);
    if (pendingRegistration) {
        console.log('Pending registration found');
        loginError.textContent = 'Tu registro está pendiente de aprobación. Por favor espera a que un administrador apruebe tu cuenta.';
        loginError.classList.remove('d-none');
        return;
    }
    
    // Find user
    const user = users.find(u => u.username === username && u.password === password);
    console.log('Found user:', user);
    
    if (user) {
        if (user.status === 'inactive') {
            loginError.textContent = 'Tu cuenta está inactiva. Contacta al administrador.';
            loginError.classList.remove('d-none');
            return;
        }
        
        if (user.status === 'suspended') {
            loginError.textContent = 'Tu cuenta está suspendida. Contacta al administrador.';
            loginError.classList.remove('d-none');
            return;
        }
        
        // Validate admin role selection
        if (isAdminSelected && user.role !== 'admin') {
            loginError.textContent = 'No tienes permisos de administrador. Por favor desmarca la opción "Soy Administrador".';
            loginError.classList.remove('d-none');
            return;
        }
        
        if (!isAdminSelected && user.role === 'admin') {
            loginError.textContent = 'Eres un administrador. Por favor marca la opción "Soy Administrador" para acceder con todos los privilegios.';
            loginError.classList.remove('d-none');
            return;
        }
        
        // Login successful
        console.log('Login successful');
        currentUser = user;
        showMainApp();
        loadProperties();
        
        // Load admin data only if user is admin
        if (user.role === 'admin') {
            loadAdminData();
        }
        
        loginForm.reset();
        loginError.classList.add('d-none');
    } else {
        console.log('Login failed - user not found');
        loginError.textContent = 'Credenciales incorrectas. Por favor intente nuevamente.';
        loginError.classList.remove('d-none');
    }
}

function handleLogout() {
    currentUser = null;
    showLogin();
    loginForm.reset();
}

// Show/Hide Functions
function showLogin() {
    if (loginContainer) loginContainer.classList.remove('d-none');
    if (mainApp) mainApp.classList.add('d-none');
}

function showMainApp() {
    if (loginContainer) loginContainer.classList.add('d-none');
    if (mainApp) mainApp.classList.remove('d-none');
    
    if (userDisplay) {
        userDisplay.textContent = currentUser.username;
    }
    
    // Hide/show admin link based on user role
    if (adminLink) {
        if (currentUser.role === 'admin') {
            adminLink.style.display = 'block';
        } else {
            adminLink.style.display = 'none';
        }
    }
}

// Navigation Functions
function showSection(section) {
    // Hide all sections
    if (propertiesSection) propertiesSection.classList.add('d-none');
    if (myListSection) myListSection.classList.add('d-none');
    if (submitPropertySection) submitPropertySection.classList.add('d-none');
    if (adminSection) adminSection.classList.add('d-none');
    
    // Remove active class from all nav links
    if (propertiesLink) propertiesLink.classList.remove('active');
    if (myListLink) myListLink.classList.remove('active');
    if (submitPropertyLink) submitPropertyLink.classList.remove('active');
    if (adminLink) adminLink.classList.remove('active');
    
    // Show selected section and set active nav
    switch(section) {
        case 'properties':
            if (propertiesSection) propertiesSection.classList.remove('d-none');
            if (propertiesLink) propertiesLink.classList.add('active');
            loadProperties();
            break;
        case 'myList':
            if (myListSection) myListSection.classList.remove('d-none');
            if (myListLink) myListLink.classList.add('active');
            loadUserProperties();
            break;
        case 'submitProperty':
            if (submitPropertySection) submitPropertySection.classList.remove('d-none');
            if (submitPropertyLink) submitPropertyLink.classList.add('active');
            break;
        case 'admin':
            if (adminSection) adminSection.classList.remove('d-none');
            if (adminLink) adminLink.classList.add('active');
            loadAdminData();
            break;
    }
}

// Property Functions
function loadProperties() {
    const approvedProperties = properties.filter(p => p.status === 'approved');
    displayProperties(approvedProperties);
}

function displayProperties(propertiesToShow) {
    // Separate available and sold properties
    const availableProperties = propertiesToShow.filter(p => p.propertyStatus === 'available');
    const soldProperties = propertiesToShow.filter(p => p.propertyStatus === 'sold');
    
    // Display available properties
    if (availablePropertiesList) {
        availablePropertiesList.innerHTML = '';
        availableProperties.forEach(property => {
            const propertyCard = createPropertyCard(property);
            availablePropertiesList.appendChild(propertyCard);
        });
    }
    
    // Display sold properties
    if (soldPropertiesList) {
        soldPropertiesList.innerHTML = '';
        soldProperties.forEach(property => {
            const propertyCard = createPropertyCard(property);
            soldPropertiesList.appendChild(propertyCard);
        });
    }
    
    // Update property count
    if (propertyCount) {
        propertyCount.textContent = `${propertiesToShow.length} propiedades`;
    }
}

function createPropertyCard(property) {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-4';
    
    const isAvailable = property.propertyStatus === 'available';
    const isSold = property.propertyStatus === 'sold';
    
    // Status badge
    let statusBadge = '';
    if (isSold) {
        statusBadge = '<span class="badge bg-success position-absolute top-0 end-0 m-2">VENDIDA</span>';
    } else if (property.propertyStatus === 'negotiated') {
        statusBadge = '<span class="badge bg-warning position-absolute top-0 end-0 m-2">VENDIDA</span>';
    } else if (property.status === 'pending') {
        statusBadge = '<span class="badge bg-info position-absolute top-0 end-0 m-2">PENDIENTE</span>';
    }
    
    // Checkbox for available properties
    const checkboxHtml = isAvailable ? `
        <div class="form-check mb-2">
            <input class="form-check-input property-checkbox" type="checkbox" value="${property.id}" id="property-${property.id}">
            <label class="form-check-label" for="property-${property.id}">
                Seleccionar para email
            </label>
        </div>
    ` : '';
    
    // Action buttons
    const actionButtons = isAvailable
        ? `<button class="btn btn-primary w-100 mb-2" onclick="showPropertyDetail(${property.id})">
            <i class="fas fa-eye me-2"></i>Ver Detalles
           </button>`
        : `<button class="btn btn-primary w-100 mb-2" onclick="showPropertyDetail(${property.id})">
            <i class="fas fa-eye me-2"></i>Ver Ficha Final
           </button>`;
    
    // Status overlay - solo para propiedades vendidas
    const statusOverlay = isSold 
        ? `<div class="position-absolute bottom-0 end-0 m-2">
             <div class="sold-label-large">
                 VENDIDA
             </div>
           </div>`
        : '';
    
    // Sold information
    const soldInfo = isSold ? `
        <div class="alert alert-success mb-2">
            <strong>Vendida por:</strong> $${property.soldPrice?.toLocaleString() || 'N/A'}<br>
            <strong>Fecha:</strong> ${property.soldDate || 'N/A'}
        </div>
    ` : '';
    
    col.innerHTML = `
        <div class="card property-card h-100">
            ${statusBadge}
            <div class="property-image">
                <img src="https://picsum.photos/seed/property${property.id}/400/240.jpg" 
                     class="card-img-top" alt="${property.address}">
                ${statusOverlay}
            </div>
            <div class="property-body">
                <h5 class="property-title">${property.address}</h5>
                <p class="property-price">$${property.price.toLocaleString()}</p>
                <p class="property-details">
                    <i class="fas fa-home me-2"></i>${property.type}<br>
                    <i class="fas fa-expand me-2"></i>${property.area} sqft<br>
                    <i class="fas fa-bed me-2"></i>${property.bedrooms || 'N/A'} hab<br>
                    <i class="fas fa-bath me-2"></i>${property.bathrooms || 'N/A'} baños
                </p>
                ${checkboxHtml}
                ${soldInfo}
                ${actionButtons}
                ${isAvailable ? `
                <button class="btn btn-warning w-100" onclick="downloadPropertySheet(${property.id})">
                    <i class="fas fa-download me-2"></i>Descargar Ficha
                </button>` : ''}
            </div>
        </div>
    `;
    
    return col;
}

function showPropertyDetail(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    // Set current property ID for download functionality
    currentPropertyId = propertyId;
    
    if (!propertyModalBody) return;
    
    // Check if property is sold
    const isSold = property.propertyStatus === 'sold';
    
    // Calculate investment metrics
    const totalInvestment = property.price + (property.repairs || 0);
    const potentialProfit = (property.arv || 0) - totalInvestment;
    const roiPercent = totalInvestment > 0 ? ((potentialProfit / totalInvestment) * 100).toFixed(1) : 0;
    const monthlyCashFlow = (property.rent || 0) * 0.7; // Assuming 30% expenses
    const annualCashFlow = monthlyCashFlow * 12;
    const cashOnCashReturn = totalInvestment > 0 ? ((annualCashFlow / totalInvestment) * 100).toFixed(1) : 0;
    
    // Different title and price display for sold properties
    const statusTitle = isSold ? '🔑 FICHA FINAL - PROPIEDAD VENDIDA' : '📋 Ficha Técnica de la Propiedad';
    const priceDisplay = isSold 
        ? `<h3 class="text-success">$${property.soldPrice?.toLocaleString() || property.price.toLocaleString()}</h3>
           <p class="text-muted mb-0">Precio Final de Venta</p>
           <p class="text-success mb-0"><strong>Vendida el: ${property.soldDate || 'N/A'}</strong></p>`
        : `<h3 class="text-primary">$${property.price.toLocaleString()}</h3>
           <p class="text-muted mb-0">Precio de Venta</p>`;
    
    propertyModalBody.innerHTML = `
        <div class="property-detail">
            <div class="row mb-4">
                <div class="col-md-8">
                    <h4><i class="fas fa-home me-2"></i>${property.address}</h4>
                    <div class="mb-3">
                        <span class="badge bg-primary me-2">${property.type}</span>
                        <span class="badge bg-success me-2">${property.investmentType || 'N/A'}</span>
                        <span class="badge ${isSold ? 'bg-danger' : 'bg-info'}">${isSold ? 'VENDIDA' : property.status}</span>
                    </div>
                </div>
                <div class="col-md-4 text-end">
                    ${priceDisplay}
                </div>
            </div>
            
            ${isSold ? `
            <!-- Sold Property Information -->
            <div class="row mb-4">
                <div class="col-12">
                    <div class="alert alert-success">
                        <h5 class="alert-heading"><i class="fas fa-handshake me-2"></i>Información de Venta</h5>
                        <div class="row">
                            <div class="col-md-4">
                                <strong>Precio Original:</strong> $${property.price.toLocaleString()}
                            </div>
                            <div class="col-md-4">
                                <strong>Precio Final:</strong> $${property.soldPrice?.toLocaleString() || 'N/A'}
                            </div>
                            <div class="col-md-4">
                                <strong>Ganancia:</strong> $${((property.soldPrice || 0) - property.price).toLocaleString()}
                            </div>
                        </div>
                        <div class="row mt-2">
                            <div class="col-md-6">
                                <strong>Fecha de Venta:</strong> ${property.soldDate || 'N/A'}
                            </div>
                            <div class="col-md-6">
                                <strong>ROI Final:</strong> ${((property.soldPrice || property.price) / property.price * 100 - 100).toFixed(1)}%
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            ` : ''}
            
            <!-- Property Details -->
            <div class="row mb-4">
                <div class="col-md-6">
                    <h5 class="text-primary mb-3"><i class="fas fa-info-circle me-2"></i>Detalles de la Propiedad</h5>
                    <div class="row">
                        <div class="col-6">
                            <p><strong><i class="fas fa-bed me-2"></i>Habitaciones:</strong> ${property.bedrooms || 'N/A'}</p>
                            <p><strong><i class="fas fa-bath me-2"></i>Baños:</strong> ${property.bathrooms || 'N/A'}</p>
                            <p><strong><i class="fas fa-car me-2"></i>Garajes:</strong> ${property.garages || 'N/A'}</p>
                        </div>
                        <div class="col-6">
                            <p><strong><i class="fas fa-expand me-2"></i>Área:</strong> ${property.area || 'N/A'} sqft</p>
                            <p><strong><i class="fas fa-th-large me-2"></i>Terreno:</strong> ${property.lotSize || 'N/A'} sqft</p>
                            <p><strong><i class="fas fa-calendar me-2"></i>Año:</strong> ${property.yearBuilt || 'N/A'}</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <h5 class="text-primary mb-3"><i class="fas fa-dollar-sign me-2"></i>Información Financiera</h5>
                    <div class="row">
                        <div class="col-6">
                            <p><strong>Precio Original:</strong> $${property.price.toLocaleString()}</p>
                            <p><strong>Reparaciones:</strong> $${(property.repairs || 0).toLocaleString()}</p>
                            <p><strong>Total Inversión:</strong> $${totalInvestment.toLocaleString()}</p>
                        </div>
                        <div class="col-6">
                            <p><strong>ARV:</strong> $${(property.arv || 0).toLocaleString()}</p>
                            <p><strong>Renta Potencial:</strong> $${(property.rent || 0).toLocaleString()}/mes</p>
                            <p><strong>ROI Estimado:</strong> ${roiPercent}%</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Investment Charts -->
            <div class="row mb-4">
                <div class="col-md-4">
                    <div class="card text-center">
                        <div class="card-body">
                            <h6 class="card-title">Distribución de Inversión</h6>
                            <canvas id="investmentChart" width="200" height="200"></canvas>
                            <div class="mt-2">
                                <small class="text-muted">Total: $${totalInvestment.toLocaleString()}</small>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card text-center">
                        <div class="card-body">
                            <h6 class="card-title">Potencial de Ganancia</h6>
                            <canvas id="profitChart" width="200" height="200"></canvas>
                            <div class="mt-2">
                                <small class="text-muted">ROI: ${roiPercent}%</small>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card text-center">
                        <div class="card-body">
                            <h6 class="card-title">Flujo de Caja</h6>
                            <canvas id="cashFlowChart" width="200" height="200"></canvas>
                            <div class="mt-2">
                                <small class="text-muted">Cash on Cash: ${cashOnCashReturn}%</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Description and Additional Info -->
            <div class="row mb-4">
                <div class="col-12">
                    <h5 class="text-primary mb-3"><i class="fas fa-align-left me-2"></i>Descripción</h5>
                    <p>${property.description || 'No hay descripción disponible.'}</p>
                </div>
                ${property.comparables ? `
                <div class="col-12">
                    <h5 class="text-primary mb-3"><i class="fas fa-balance-scale me-2"></i>Comparables</h5>
                    <p>${property.comparables}</p>
                </div>
                ` : ''}
                ${property.photosLink || property.documentsLink ? `
                <div class="col-12">
                    <h5 class="text-primary mb-3"><i class="fas fa-link me-2"></i>Enlaces</h5>
                    ${property.photosLink ? `<p><strong>Fotos:</strong> <a href="${property.photosLink}" target="_blank">Ver Fotos</a></p>` : ''}
                    ${property.documentsLink ? `<p><strong>Documentos:</strong> <a href="${property.documentsLink}" target="_blank">Ver Documentos</a></p>` : ''}
                </div>
                ` : ''}
            </div>
            
            <!-- Interest Form -->
            ${property.status === 'approved' && (!property.propertyStatus || property.propertyStatus === 'available') ? `
                <div class="card">
                    <div class="card-header bg-primary text-white">
                        <h5 class="mb-0"><i class="fas fa-envelope me-2"></i>Enviar Interés</h5>
                    </div>
                    <div class="card-body">
                        <form id="interestForm">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label">Nombre Completo *</label>
                                    <input type="text" class="form-control" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Email *</label>
                                    <input type="email" class="form-control" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Teléfono *</label>
                                    <input type="tel" class="form-control" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Tipo de Inversionista</label>
                                    <select class="form-select">
                                        <option value="">Seleccionar</option>
                                        <option value="beginner">Principiante</option>
                                        <option value="intermediate">Intermedio</option>
                                        <option value="advanced">Avanzado</option>
                                    </select>
                                </div>
                                <div class="col-12">
                                    <label class="form-label">Mensaje</label>
                                    <textarea class="form-control" rows="3" placeholder="Cuéntanos sobre tu interés en esta propiedad..."></textarea>
                                </div>
                                <div class="col-12">
                                    <button type="submit" class="btn btn-primary">
                                        <i class="fas fa-paper-plane me-2"></i>Enviar Interés
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            ` : '<div class="alert alert-info"><i class="fas fa-info-circle me-2"></i>Esta propiedad no está disponible para mostrar interés.</div>'}
        </div>
    `;
    
    // Show/hide interest button based on property status
    setTimeout(() => {
        const interestBtn = document.getElementById('interestBtn');
        if (interestBtn) {
            if (isSold) {
                interestBtn.style.display = 'none';
            } else {
                interestBtn.style.display = 'inline-block';
                interestBtn.textContent = 'Enviar Interés';
            }
        }
    }, 100);
    
    propertyModal.show();
    
    // Draw charts after modal is shown
    setTimeout(() => {
        drawInvestmentChart(totalInvestment, property.price, property.repairs || 0);
        drawProfitChart(property.arv || 0, totalInvestment);
        drawCashFlowChart(monthlyCashFlow, property.rent || 0);
    }, 500);
}

// Chart Drawing Functions
function drawInvestmentChart(total, price, repairs) {
    const canvas = document.getElementById('investmentChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 70;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate angles
    const priceAngle = (price / total) * 2 * Math.PI;
    const repairsAngle = (repairs / total) * 2 * Math.PI;
    
    // Draw price slice
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI/2, -Math.PI/2 + priceAngle);
    ctx.closePath();
    ctx.fillStyle = '#007bff';
    ctx.fill();
    
    // Draw repairs slice
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI/2 + priceAngle, -Math.PI/2 + priceAngle + repairsAngle);
    ctx.closePath();
    ctx.fillStyle = '#dc3545';
    ctx.fill();
    
    // Add inner circle for donut effect
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.6, 0, 2 * Math.PI);
    ctx.fillStyle = 'white';
    ctx.fill();
    
    // Add labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Precio', centerX, centerY - 10);
    ctx.fillText('Reparaciones', centerX, centerY + 10);
}

function drawProfitChart(arv, investment) {
    const canvas = document.getElementById('profitChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 70;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate values
    const profit = Math.max(0, arv - investment);
    const total = arv;
    
    // Calculate angles
    const investmentAngle = (investment / total) * 2 * Math.PI;
    const profitAngle = (profit / total) * 2 * Math.PI;
    
    // Draw investment slice
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI/2, -Math.PI/2 + investmentAngle);
    ctx.closePath();
    ctx.fillStyle = '#6c757d';
    ctx.fill();
    
    // Draw profit slice
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI/2 + investmentAngle, -Math.PI/2 + investmentAngle + profitAngle);
    ctx.closePath();
    ctx.fillStyle = '#28a745';
    ctx.fill();
    
    // Add inner circle for donut effect
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.6, 0, 2 * Math.PI);
    ctx.fillStyle = 'white';
    ctx.fill();
    
    // Add labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Inversión', centerX, centerY - 10);
    ctx.fillText('Ganancia', centerX, centerY + 10);
}

function drawCashFlowChart(cashFlow, rent) {
    const canvas = document.getElementById('cashFlowChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 70;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate values
    const expenses = rent - cashFlow;
    const total = rent;
    
    // Calculate angles
    const cashFlowAngle = (cashFlow / total) * 2 * Math.PI;
    const expensesAngle = (expenses / total) * 2 * Math.PI;
    
    // Draw cash flow slice
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI/2, -Math.PI/2 + cashFlowAngle);
    ctx.closePath();
    ctx.fillStyle = '#17a2b8';
    ctx.fill();
    
    // Draw expenses slice
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI/2 + cashFlowAngle, -Math.PI/2 + cashFlowAngle + expensesAngle);
    ctx.closePath();
    ctx.fillStyle = '#ffc107';
    ctx.fill();
    
    // Add inner circle for donut effect
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.6, 0, 2 * Math.PI);
    ctx.fillStyle = 'white';
    ctx.fill();
    
    // Add labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Flujo', centerX, centerY - 10);
    ctx.fillText('Gastos', centerX, centerY + 10);
}

function handleInterestSubmission(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    const newLead = {
        id: leads.length + 1,
        propertyId: 1, // This should be dynamic
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message'),
        date: new Date().toISOString().split('T')[0]
    };
    
    leads.push(newLead);
    
    alert('¡Interés enviado exitosamente! Nos pondremos en contacto pronto.');
    form.reset();
    
    // Hide form and show button again
    const interestForm = document.getElementById('interestForm');
    if (interestForm) {
        interestForm.style.display = 'none';
    }
    if (interestBtn) {
        interestBtn.style.display = 'block';
    }
}

// Search Functions
function handleSearch() {
    const zipcode = document.getElementById('searchZipcode').value;
    const city = document.getElementById('searchCity').value;
    const county = document.getElementById('searchCounty').value;
    const minPrice = parseFloat(document.getElementById('searchMinPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('searchMaxPrice').value) || Infinity;
    const propertyType = document.getElementById('searchPropertyType').value;
    
    let filteredProperties = properties.filter(p => p.status === 'approved');
    
    if (zipcode) {
        filteredProperties = filteredProperties.filter(p => 
            p.address.includes(zipcode)
        );
    }
    
    if (city) {
        filteredProperties = filteredProperties.filter(p => 
            p.city && p.city.toLowerCase().includes(city.toLowerCase())
        );
    }
    
    if (county) {
        filteredProperties = filteredProperties.filter(p => 
            p.county && p.county.toLowerCase().includes(county.toLowerCase())
        );
    }
    
    if (propertyType) {
        filteredProperties = filteredProperties.filter(p => 
            p.type === propertyType
        );
    }
    
    filteredProperties = filteredProperties.filter(p => 
        p.price >= minPrice &&
        p.price <= maxPrice
    );
    
    displayProperties(filteredProperties);
}

function clearSearch() {
    document.getElementById('searchZipcode').value = '';
    document.getElementById('searchCity').value = '';
    document.getElementById('searchCounty').value = '';
    document.getElementById('searchMinPrice').value = '';
    document.getElementById('searchMaxPrice').value = '';
    document.getElementById('searchPropertyType').value = '';
    
    loadProperties();
}

// Property Submission Functions
function handleSubmissionTypeChange() {
    if (structuredForm && structuredForm.checked) {
        if (structuredFormContent) structuredFormContent.classList.remove('d-none');
        if (freeTextFormContent) freeTextFormContent.classList.add('d-none');
    } else {
        if (structuredFormContent) structuredFormContent.classList.add('d-none');
        if (freeTextFormContent) freeTextFormContent.classList.remove('d-none');
    }
}

function handlePropertySubmission(e) {
    e.preventDefault();
    
    const newProperty = {
        id: properties.length + 1,
        address: document.getElementById('propertyAddress').value,
        type: document.getElementById('propertyType').value,
        bedrooms: parseInt(document.getElementById('propertyBedrooms').value) || 0,
        bathrooms: parseFloat(document.getElementById('propertyBathrooms').value) || 0,
        garages: parseInt(document.getElementById('propertyGarages').value) || 0,
        yearBuilt: parseInt(document.getElementById('propertyYearBuilt').value) || 0,
        area: parseInt(document.getElementById('propertyArea').value) || 0,
        lotSize: parseInt(document.getElementById('propertyLotSize').value) || 0,
        floors: parseInt(document.getElementById('propertyFloors').value) || 1,
        price: parseFloat(document.getElementById('propertyPrice').value),
        repairs: parseFloat(document.getElementById('propertyRepairs').value) || 0,
        arv: parseFloat(document.getElementById('propertyARV').value) || 0,
        rent: parseFloat(document.getElementById('propertyRent').value) || 0,
        investmentType: document.getElementById('investmentType').value,
        roi: parseFloat(document.getElementById('propertyROI').value) || 0,
        description: document.getElementById('propertyDescription').value,
        comparables: document.getElementById('propertyComparables').value,
        photosLink: document.getElementById('propertyPhotosLink').value,
        documentsLink: document.getElementById('propertyDocumentsLink').value,
        status: 'pending',
        source: 'external',
        submittedBy: currentUser.username,
        submittedDate: new Date().toISOString().split('T')[0]
    };
    
    properties.push(newProperty);
    
    showPropertySuccessModal();
    propertySubmissionForm.reset();
}

function handleFreeTextSubmission(e) {
    e.preventDefault();
    
    const freeText = document.getElementById('freeTextProperty').value;
    
    // Simple parsing for free text
    const lines = freeText.split('\n');
    const parsedData = {};
    
    lines.forEach(line => {
        const [key, ...valueParts] = line.split(':');
        if (key && valueParts.length > 0) {
            parsedData[key.trim().toLowerCase()] = valueParts.join(':').trim();
        }
    });
    
    const newProperty = {
        id: properties.length + 1,
        address: parsedData['dirección'] || parsedData['direccion'] || 'Dirección no especificada',
        type: getPropertyType(parsedData['tipo'] || parsedData['type']) || 'single-family',
        area: parseInt(parsedData['área'] || parsedData['area']) || 0,
        price: parseFloat(parsedData['precio']?.replace(/[^0-9.]/g, '')) || 0,
        repairs: parseFloat(parsedData['reparaciones']?.replace(/[^0-9.]/g, '')) || 0,
        arv: parseFloat(parsedData['arv']?.replace(/[^0-9.]/g, '')) || 0,
        rent: parseFloat(parsedData['renta']?.replace(/[^0-9.]/g, '')) || 0,
        investmentType: getInvestmentType(parsedData['tipo de inversión'] || parsedData['investment type']) || 'fix-flip',
        description: freeText,
        comparables: parsedData['comparables'] || '',
        photosLink: parsedData['fotos'] || parsedData['fotos'] || '',
        bedrooms: parseInt(parsedData['habitaciones'] || parsedData['bedrooms']) || 0,
        bathrooms: parseFloat(parsedData['baños'] || parsedData['bathrooms']) || 0,
        garages: parseInt(parsedData['garajes'] || parsedData['garages']) || 0,
        yearBuilt: parseInt(parsedData['año'] || parsedData['year']) || 0,
        status: 'pending',
        propertyStatus: 'available',
        source: 'external',
        submittedBy: currentUser.username,
        submittedDate: new Date().toISOString().split('T')[0],
        images: freeTextUploadedPhotos || []
    };
    
    properties.push(newProperty);
    
    // Show success modal
    showPropertySuccessModal();
    
    // Reset form and images
    freeTextSubmissionForm.reset();
    if (freeTextImagePreview) {
        freeTextImagePreview.innerHTML = '';
    }
    freeTextUploadedPhotos = [];
}

// Helper functions for parsing
function getPropertyType(typeText) {
    if (!typeText) return null;
    const type = typeText.toLowerCase();
    if (type.includes('casa') || type.includes('single')) return 'single-family';
    if (type.includes('condominio') || type.includes('condo')) return 'condo';
    if (type.includes('multifamiliar') || type.includes('multi')) return 'multi-family';
    if (type.includes('townhouse')) return 'townhouse';
    return null;
}

function getInvestmentType(typeText) {
    if (!typeText) return null;
    const type = typeText.toLowerCase();
    if (type.includes('fix') || type.includes('flip')) return 'fix-flip';
    if (type.includes('buy') || type.includes('hold')) return 'buy-hold';
    if (type.includes('wholesale')) return 'wholesale';
    if (type.includes('brrrr')) return 'brrrr';
    return null;
}

// Admin Functions
function loadAdminData() {
    loadUsers();
    loadPendingProperties();
    loadAdminProperties();
    loadLeads();
}

function loadAdminProperties() {
    const adminPropertiesList = document.getElementById('adminPropertiesList');
    if (!adminPropertiesList) return;
    
    const approvedProperties = properties.filter(p => p.status === 'approved');
    
    if (approvedProperties.length === 0) {
        adminPropertiesList.innerHTML = '<p>No hay propiedades aprobadas.</p>';
        return;
    }
    
    adminPropertiesList.innerHTML = approvedProperties.map(property => {
        const statusBadge = property.propertyStatus === 'sold' 
            ? '<span class="badge bg-success">Vendida</span>'
            : property.propertyStatus === 'negotiated'
            ? '<span class="badge bg-warning">Negociada</span>'
            : '<span class="badge bg-info">Disponible</span>';
        
        return `
            <div class="property-row mb-3 p-3 border rounded">
                <div class="row align-items-center">
                    <div class="col-md-3">
                        <strong>${property.address}</strong>
                        <br><small class="text-muted">Por: ${property.submittedBy}</small>
                    </div>
                    <div class="col-md-2">
                        <strong>$${property.price.toLocaleString()}</strong>
                        <br><small class="text-muted">${property.area || 0} sqft</small>
                    </div>
                    <div class="col-md-2">
                        <span class="badge bg-primary">${property.type}</span>
                        <br>${statusBadge}
                    </div>
                    <div class="col-md-2">
                        <small class="text-muted">Aprobado: ${property.approvedDate || 'N/A'}</small>
                        ${property.soldDate ? `<br><small class="text-success">Vendido: ${property.soldDate}</small>` : ''}
                    </div>
                    <div class="col-md-3">
                        <div class="btn-group-sm" role="group">
                            <button class="btn btn-sm btn-info" onclick="viewProperty(${property.id})" title="Ver Detalles">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-primary" onclick="editProperty(${property.id})" title="Editar">
                                <i class="fas fa-edit"></i>
                            </button>
                            ${property.propertyStatus !== 'sold' ? `
                                <button class="btn btn-sm btn-success" onclick="markAsSold(${property.id})" title="Marcar como Vendida">
                                    <i class="fas fa-dollar-sign"></i>
                                </button>
                            ` : ''}
                            <button class="btn btn-sm btn-outline-danger" onclick="deleteProperty(${property.id})" title="Eliminar">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function deleteProperty(propertyId) {
    if (confirm('¿Está seguro de eliminar esta propiedad? Esta acción no se puede deshacer.')) {
        const index = properties.findIndex(p => p.id === propertyId);
        if (index > -1) {
            properties.splice(index, 1);
            loadAdminData();
            loadProperties();
            alert('Propiedad eliminada exitosamente.');
        }
    }
}

function loadUsers() {
    const usersList = document.getElementById('usersList');
    if (!usersList) return;
    
    // Include pending registrations
    const allUsers = [
        ...users.map(u => ({...u, source: 'approved'})),
        ...pendingRegistrations.map(r => ({...r, source: 'pending'}))
    ];
    
    if (allUsers.length === 0) {
        usersList.innerHTML = '<p>No hay usuarios registrados.</p>';
        return;
    }
    
    usersList.innerHTML = allUsers.map(user => {
        const statusBadge = user.source === 'pending' 
            ? '<span class="badge bg-warning">Pendiente</span>'
            : `<span class="badge bg-${user.status === 'active' ? 'success' : user.status === 'inactive' ? 'secondary' : 'danger'}">${user.status}</span>`;
        
        const roleBadge = `<span class="badge bg-${user.role === 'admin' ? 'danger' : 'primary'}">${user.role || 'user'}</span>`;
        
        const actionButtons = user.source === 'pending'
            ? `<button class="btn btn-sm btn-success" onclick="approveUser(${user.id})">Aprobar</button>
               <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">Rechazar</button>`
            : `<button class="btn btn-sm btn-outline-primary" onclick="editUser(${user.id})">Editar</button>
               <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${user.id})">Eliminar</button>`;
        
        return `
            <div class="user-row mb-2 p-2 border rounded">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <strong>${user.username}</strong>
                        ${user.source === 'pending' ? '<small class="text-warning">(Nuevo)</small>' : ''}
                    </div>
                    <div class="col-md-2">
                        ${user.email}
                    </div>
                    <div class="col-md-1">
                        ${roleBadge}
                    </div>
                    <div class="col-md-1">
                        ${statusBadge}
                    </div>
                    <div class="col-md-2">
                        <small class="text-muted">${user.registrationDate || user.submittedDate || 'N/A'}</small>
                    </div>
                    <div class="col-md-4">
                        <div class="btn-group" role="group">
                            ${actionButtons}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function loadPendingProperties() {
    const pendingPropertiesList = document.getElementById('pendingPropertiesList');
    if (!pendingPropertiesList) return;
    
    const pendingProperties = properties.filter(p => p.status === 'pending');
    
    if (pendingProperties.length === 0) {
        pendingPropertiesList.innerHTML = '<p>No hay propiedades pendientes de aprobación.</p>';
        return;
    }
    
    pendingPropertiesList.innerHTML = pendingProperties.map(property => `
        <div class="property-row mb-3 p-3 border rounded">
            <div class="row align-items-center">
                <div class="col-md-3">
                    <strong>${property.address}</strong>
                    <br><small class="text-muted">Por: ${property.submittedBy}</small>
                </div>
                <div class="col-md-2">
                    <strong>$${property.price.toLocaleString()}</strong>
                    <br><small class="text-muted">${property.area || 0} sqft</small>
                </div>
                <div class="col-md-2">
                    <span class="badge bg-primary">${property.type}</span>
                    <br><small class="text-muted">${property.bedrooms || 0} bed/${property.bathrooms || 0} bath</small>
                </div>
                <div class="col-md-2">
                    <small class="text-muted">${property.submittedDate}</small>
                </div>
                <div class="col-md-3">
                    <div class="btn-group-sm" role="group">
                        <button class="btn btn-sm btn-success" onclick="approveProperty(${property.id})" title="Aprobar">
                            <i class="fas fa-check"></i>
                        </button>
                        <button class="btn btn-sm btn-info" onclick="editProperty(${property.id})" title="Editar">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-warning" onclick="viewProperty(${property.id})" title="Ver Detalles">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="rejectProperty(${property.id})" title="Rechazar">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function loadLeads() {
    const leadsList = document.getElementById('leadsList');
    if (!leadsList) return;
    
    if (leads.length === 0) {
        leadsList.innerHTML = '<p>No hay leads registrados.</p>';
        return;
    }
    
    leadsList.innerHTML = leads.map(lead => `
        <div class="lead-row">
            <div class="row align-items-center">
                <div class="col-md-3">
                    <strong>${lead.name}</strong>
                </div>
                <div class="col-md-3">
                    ${lead.email}
                </div>
                <div class="col-md-2">
                    ${lead.phone}
                </div>
                <div class="col-md-2">
                    ${lead.date}
                </div>
                <div class="col-md-2">
                    <button class="btn btn-sm btn-info" onclick="viewLead(${lead.id})">Ver</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Admin Actions
function approveProperty(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (property) {
        property.status = 'approved';
        property.propertyStatus = 'available';
        property.approvedDate = new Date().toISOString().split('T')[0];
        loadAdminData();
        alert('Propiedad aprobada exitosamente.');
    }
}

function rejectProperty(propertyId) {
    if (confirm('¿Está seguro de rechazar esta propiedad?')) {
        const index = properties.findIndex(p => p.id === propertyId);
        if (index > -1) {
            properties.splice(index, 1);
            loadAdminData();
            alert('Propiedad rechazada y eliminada.');
        }
    }
}

function editProperty(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    // Create edit modal
    const modalHtml = `
        <div class="modal fade" id="editPropertyModal" tabindex="-1">
            <div class="modal-dialog modal-xl">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title">
                            <i class="fas fa-edit me-2"></i>Editar Propiedad
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="editPropertyForm">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label">Dirección</label>
                                    <input type="text" class="form-control" id="editAddress" value="${property.address}" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Tipo de Propiedad</label>
                                    <select class="form-select" id="editType" required>
                                        <option value="single-family" ${property.type === 'single-family' ? 'selected' : ''}>Casa Unifamiliar</option>
                                        <option value="multi-family" ${property.type === 'multi-family' ? 'selected' : ''}>Multifamiliar</option>
                                        <option value="condo" ${property.type === 'condo' ? 'selected' : ''}>Condominio</option>
                                        <option value="townhouse" ${property.type === 'townhouse' ? 'selected' : ''}>Townhouse</option>
                                    </select>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label">Habitaciones</label>
                                    <input type="number" class="form-control" id="editBedrooms" value="${property.bedrooms || 0}" min="0">
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label">Baños</label>
                                    <input type="number" class="form-control" id="editBathrooms" value="${property.bathrooms || 0}" min="0" step="0.5">
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label">Área (sqft)</label>
                                    <input type="number" class="form-control" id="editArea" value="${property.area || 0}" min="0">
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label">Precio</label>
                                    <input type="number" class="form-control" id="editPrice" value="${property.price}" min="0" required>
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label">Reparaciones</label>
                                    <input type="number" class="form-control" id="editRepairs" value="${property.repairs || 0}" min="0">
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label">ARV</label>
                                    <input type="number" class="form-control" id="editARV" value="${property.arv || 0}" min="0">
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label">Renta</label>
                                    <input type="number" class="form-control" id="editRent" value="${property.rent || 0}" min="0">
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Estado de la Propiedad</label>
                                    <select class="form-select" id="editPropertyStatus">
                                        <option value="available" ${!property.propertyStatus || property.propertyStatus === 'available' ? 'selected' : ''}>Disponible</option>
                                        <option value="negotiated" ${property.propertyStatus === 'negotiated' ? 'selected' : ''}>Negociada</option>
                                        <option value="sold" ${property.propertyStatus === 'sold' ? 'selected' : ''}>Vendida</option>
                                    </select>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Tipo de Inversión</label>
                                    <select class="form-select" id="editInvestmentType">
                                        <option value="fix-flip" ${property.investmentType === 'fix-flip' ? 'selected' : ''}>Fix & Flip</option>
                                        <option value="buy-hold" ${property.investmentType === 'buy-hold' ? 'selected' : ''}>Buy & Hold</option>
                                        <option value="wholesale" ${property.investmentType === 'wholesale' ? 'selected' : ''}>Wholesale</option>
                                        <option value="brrrr" ${property.investmentType === 'brrrr' ? 'selected' : ''}>BRRRR</option>
                                    </select>
                                </div>
                                <div class="col-12">
                                    <label class="form-label">Descripción</label>
                                    <textarea class="form-control" id="editDescription" rows="3">${property.description || ''}</textarea>
                                </div>
                                <div class="col-12">
                                    <label class="form-label">Comparables</label>
                                    <textarea class="form-control" id="editComparables" rows="2">${property.comparables || ''}</textarea>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                        <button type="button" class="btn btn-primary" onclick="savePropertyChanges(${propertyId})">
                            <i class="fas fa-save me-2"></i>Guardar Cambios
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if present
    const existingModal = document.getElementById('editPropertyModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body and show
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const modal = new bootstrap.Modal(document.getElementById('editPropertyModal'));
    modal.show();
}

function savePropertyChanges(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    // Update property with form values
    property.address = document.getElementById('editAddress').value;
    property.type = document.getElementById('editType').value;
    property.bedrooms = parseInt(document.getElementById('editBedrooms').value) || 0;
    property.bathrooms = parseFloat(document.getElementById('editBathrooms').value) || 0;
    property.area = parseInt(document.getElementById('editArea').value) || 0;
    property.price = parseFloat(document.getElementById('editPrice').value);
    property.repairs = parseFloat(document.getElementById('editRepairs').value) || 0;
    property.arv = parseFloat(document.getElementById('editARV').value) || 0;
    property.rent = parseFloat(document.getElementById('editRent').value) || 0;
    property.propertyStatus = document.getElementById('editPropertyStatus').value;
    property.investmentType = document.getElementById('editInvestmentType').value;
    property.description = document.getElementById('editDescription').value;
    property.comparables = document.getElementById('editComparables').value;
    property.lastModified = new Date().toISOString().split('T')[0];
    
    // Close modal and refresh
    const modal = bootstrap.Modal.getInstance(document.getElementById('editPropertyModal'));
    if (modal) modal.hide();
    
    loadAdminData();
    loadProperties();
    alert('Propiedad actualizada exitosamente.');
}

function markAsSold(propertyId) {
    if (confirm('¿Está seguro de marcar esta propiedad como vendida?')) {
        const property = properties.find(p => p.id === propertyId);
        if (property) {
            property.propertyStatus = 'sold';
            property.soldDate = new Date().toISOString().split('T')[0];
            loadAdminData();
            loadProperties();
            alert('Propiedad marcada como vendida exitosamente.');
        }
    }
}

function viewProperty(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (property) {
        showPropertyDetail(propertyId);
    }
}

function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    // Create edit modal
    const modalHtml = `
        <div class="modal fade" id="editUserModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title">
                            <i class="fas fa-user-edit me-2"></i>Editar Usuario
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="editUserForm">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label">Nombre de Usuario</label>
                                    <input type="text" class="form-control" id="editUsername" value="${user.username}" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Email</label>
                                    <input type="email" class="form-control" id="editEmail" value="${user.email}" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Rol</label>
                                    <select class="form-select" id="editRole">
                                        <option value="user" ${user.role === 'user' ? 'selected' : ''}>Usuario</option>
                                        <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Administrador</option>
                                    </select>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Estado</label>
                                    <select class="form-select" id="editStatus">
                                        <option value="active" ${user.status === 'active' ? 'selected' : ''}>Activo</option>
                                        <option value="inactive" ${user.status === 'inactive' ? 'selected' : ''}>Inactivo</option>
                                        <option value="suspended" ${user.status === 'suspended' ? 'selected' : ''}>Suspendido</option>
                                    </select>
                                </div>
                                <div class="col-12">
                                    <label class="form-label">Nueva Contraseña (dejar en blanco para mantener actual)</label>
                                    <input type="password" class="form-control" id="editPassword" placeholder="Nueva contraseña">
                                </div>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                        <button type="button" class="btn btn-primary" onclick="saveUserChanges(${userId})">
                            <i class="fas fa-save me-2"></i>Guardar Cambios
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if present
    const existingModal = document.getElementById('editUserModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body and show
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const modal = new bootstrap.Modal(document.getElementById('editUserModal'));
    modal.show();
}

function saveUserChanges(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    // Update user with form values
    user.username = document.getElementById('editUsername').value;
    user.email = document.getElementById('editEmail').value;
    user.role = document.getElementById('editRole').value;
    user.status = document.getElementById('editStatus').value;
    
    const newPassword = document.getElementById('editPassword').value;
    if (newPassword) {
        user.password = newPassword;
    }
    
    user.lastModified = new Date().toISOString().split('T')[0];
    
    // Close modal and refresh
    const modal = bootstrap.Modal.getInstance(document.getElementById('editUserModal'));
    if (modal) modal.hide();
    
    loadUsers();
    alert('Usuario actualizado exitosamente.');
}

function approveUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        user.status = 'active';
        user.approvedDate = new Date().toISOString().split('T')[0];
        loadUsers();
        alert('Usuario aprobado exitosamente.');
    }
}

function deleteUser(userId) {
    if (confirm('¿Está seguro de eliminar este usuario? Esta acción no se puede deshacer.')) {
        const index = users.findIndex(u => u.id === userId);
        if (index > -1) {
            users.splice(index, 1);
            loadUsers();
            alert('Usuario eliminado exitosamente.');
        }
    }
}

function viewLead(leadId) {
    const lead = leads.find(l => l.id === leadId);
    if (lead) {
        const modalHtml = `
            <div class="modal fade" id="viewLeadModal" tabindex="-1">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header bg-info text-white">
                            <h5 class="modal-title">
                                <i class="fas fa-envelope me-2"></i>Detalles del Lead
                            </h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-md-6">
                                    <p><strong>Nombre:</strong> ${lead.name}</p>
                                    <p><strong>Email:</strong> ${lead.email}</p>
                                    <p><strong>Teléfono:</strong> ${lead.phone}</p>
                                </div>
                                <div class="col-md-6">
                                    <p><strong>Fecha:</strong> ${lead.date}</p>
                                    <p><strong>ID Propiedad:</strong> ${lead.propertyId}</p>
                                </div>
                            </div>
                            <div class="mt-3">
                                <p><strong>Mensaje:</strong></p>
                                <p>${lead.message}</p>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-info" onclick="sendEmailToLead('${lead.email}', '${lead.name}', '${lead.propertyId}')">
                                <i class="fas fa-envelope me-2"></i>Enviar Email
                            </button>
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                            <button type="button" class="btn btn-danger" onclick="deleteLead(${leadId})">
                                <i class="fas fa-trash me-2"></i>Eliminar Lead
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing modal if present
        const existingModal = document.getElementById('viewLeadModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Add modal to body and show
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        const modal = new bootstrap.Modal(document.getElementById('viewLeadModal'));
        modal.show();
    }
}

function sendEmailToLead(email, name, propertyId) {
    const property = properties.find(p => p.id == propertyId);
    const propertyAddress = property ? property.address : 'Propiedad seleccionada';
    
    // Create email modal
    const modalHtml = `
        <div class="modal fade" id="emailModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title">
                            <i class="fas fa-envelope me-2"></i>Enviar Email a ${name}
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="emailForm">
                            <div class="row g-3">
                                <div class="col-12">
                                    <label class="form-label">Para</label>
                                    <input type="email" class="form-control" value="${email}" readonly>
                                </div>
                                <div class="col-12">
                                    <label class="form-label">Asunto</label>
                                    <input type="text" class="form-control" id="emailSubject" value="Información sobre ${propertyAddress}" required>
                                </div>
                                <div class="col-12">
                                    <label class="form-label">Mensaje</label>
                                    <textarea class="form-control" id="emailMessage" rows="8" required>
Estimado/a ${name},

Gracias por tu interés en la propiedad ubicada en ${propertyAddress}.

Hemos recibido tu solicitud y nos complace informarte que la propiedad está disponible para más información.

Detalles de la propiedad:
- Dirección: ${propertyAddress}
${property ? `- Precio: $${property.price.toLocaleString()}` : ''}
${property ? `- Tipo: ${property.type}` : ''}
${property ? `- Área: ${property.area || 0} sqft` : ''}
${property ? `- Habitaciones: ${property.bedrooms || 0}` : ''}
${property ? `- Baños: ${property.bathrooms || 0}` : ''}

Nos gustaría programar una llamada contigo para discutir más detalles y responder cualquier pregunta que tengas.

Por favor, indícanos qué día y hora te sería conveniente para una breve conversación.

Quedamos a tu disposición.

Saludos cordiales,
Equipo INVENTORY B CASH
${property ? `Teléfono: +1 (555) 123-4567` : ''}
${property ? `Email: info@inventorybcash.com` : ''}
${property ? `Web: www.inventorybcash.com` : ''}
                                    </textarea>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Teléfono de Contacto</label>
                                    <input type="tel" class="form-control" id="contactPhone" placeholder="+1 (555) 123-4567">
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Preferencia de Contacto</label>
                                    <select class="form-select" id="contactPreference">
                                        <option value="email">Email</option>
                                        <option value="phone">Teléfono</option>
                                        <option value="whatsapp">WhatsApp</option>
                                        <option value="both">Ambos</option>
                                    </select>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                        <button type="button" class="btn btn-primary" onclick="sendEmail()">
                            <i class="fas fa-paper-plane me-2"></i>Enviar Email
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if present
    const existingModal = document.getElementById('emailModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body and show
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const modal = new bootstrap.Modal(document.getElementById('emailModal'));
    modal.show();
}

function sendEmail() {
    const emailData = {
        to: document.querySelector('#emailForm input[type="email"]').value,
        subject: document.getElementById('emailSubject').value,
        message: document.getElementById('emailMessage').value,
        phone: document.getElementById('contactPhone').value,
        preference: document.getElementById('contactPreference').value
    };
    
    // Simulate email sending
    console.log('Enviando email:', emailData);
    
    // Close modal and show success
    const modal = bootstrap.Modal.getInstance(document.getElementById('emailModal'));
    if (modal) modal.hide();
    
    // Show success message
    const successModal = `
        <div class="modal fade" id="emailSuccessModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header bg-success text-white">
                        <h5 class="modal-title">
                            <i class="fas fa-check-circle me-2"></i>Email Enviado Exitosamente
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body text-center">
                        <i class="fas fa-envelope-open-text fa-4x text-success mb-3"></i>
                        <h5>¡Email Enviado!</h5>
                        <p>El email ha sido enviado exitosamente a ${emailData.to}</p>
                        <p class="text-muted">El lead recibirá tu mensaje y te responderá pronto.</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Entendido</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', successModal);
    const successModalInstance = new bootstrap.Modal(document.getElementById('emailSuccessModal'));
    successModalInstance.show();
    
    // Remove success modal after closing
    document.getElementById('emailSuccessModal').addEventListener('hidden.bs.modal', function() {
        this.remove();
    });
}

function deleteLead(leadId) {
    if (confirm('¿Está seguro de eliminar este lead?')) {
        const index = leads.findIndex(l => l.id === leadId);
        if (index > -1) {
            leads.splice(index, 1);
            
            // Close modal and refresh
            const modal = bootstrap.Modal.getInstance(document.getElementById('viewLeadModal'));
            if (modal) modal.hide();
            
            loadLeads();
            alert('Lead eliminado exitosamente.');
        }
    }
}

// Registration Functions
function showRegistrationForm() {
    const modal = new bootstrap.Modal(document.getElementById('registrationModal'));
    modal.show();
}

function showTerms() {
    alert('Términos y Condiciones:\n\n1. Los usuarios deben proporcionar información veraz.\n2. Las propiedades deben ser reales y verificables.\n3. El administrador se reserva el derecho de aprobar o rechazar registros.\n4. El uso indebido del sistema resultará en suspensión de la cuenta.\n5. Los datos proporcionados serán tratados con confidencialidad.');
}

function submitRegistration() {
    // Registration Elements
    const regUsername = document.getElementById('regUsername');
    const regPassword = document.getElementById('regPassword');
    const regConfirmPassword = document.getElementById('regConfirmPassword');
    const regCity = document.getElementById('regCity');
    const regCounty = document.getElementById('regCounty');
    const regFullName = document.getElementById('regFullName');
    const regEmail = document.getElementById('regEmail');
    const regPhone = document.getElementById('regPhone');
    const regInvestorType = document.getElementById('regInvestorType');
    const regExperience = document.getElementById('regExperience');
    const regComments = document.getElementById('regComments');
    const regTerms = document.getElementById('regTerms');

    const username = regUsername.value;
    const email = regEmail.value;
    const password = regPassword.value;
    const confirmPassword = regConfirmPassword.value;
    const fullName = regFullName.value;
    const phone = regPhone.value;
    const city = regCity.value;
    const county = regCounty.value;
    const investorType = regInvestorType.value;
    const experience = regExperience.value;
    const comments = regComments.value;
    const terms = regTerms.checked;

    if (password !== confirmPassword) {
        alert('Las contraseñas no coinciden.');
        return;
    }

    if (password.length < 6) {
        alert('La contraseña debe tener al menos 6 caracteres.');
        return;
    }

    // Check for existing users
    if (users.find(u => u.username === username)) {
        alert('El nombre de usuario ya está registrado.');
        return;
    }

    if (users.find(u => u.email === email)) {
        alert('El email ya está registrado.');
        return;
    }

    // Create new registration
    const newRegistration = {
        id: pendingRegistrations.length + 1,
        username,
        email,
        password,
        fullName,
        phone,
        city,
        county,
        investorType,
        experience,
        comments,
        terms,
        status: 'pending',
        registrationDate: new Date().toISOString().split('T')[0]
    };

    pendingRegistrations.push(newRegistration);

    // Show success modal
    const registrationModal = bootstrap.Modal.getInstance(document.getElementById('registrationModal'));
    if (registrationModal) registrationModal.hide();

    const successModal = new bootstrap.Modal(document.getElementById('registrationSuccessModal'));
    successModal.show();

    // Reset form
    document.getElementById('registrationForm').reset();
}

// Property Success Modal Functions
function showPropertySuccessModal() {
    const modal = new bootstrap.Modal(document.getElementById('propertySuccessModal'));
    modal.show();
}

function closePropertySuccessModal() {
    const modal = bootstrap.Modal.getInstance(document.getElementById('propertySuccessModal'));
    if (modal) modal.hide();
    showSection('properties');
}

function addNewProperty() {
    const modal = bootstrap.Modal.getInstance(document.getElementById('propertySuccessModal'));
    if (modal) modal.hide();
    showSection('submitProperty');
}

// Make functions global for onclick handlers
window.downloadPropertySheet = downloadPropertySheet;
window.showPropertyDetail = showPropertyDetail;
window.displayImagePreview = displayImagePreview;
window.removeFromMyList = removeFromMyList;

// New Functions for Property Selection and Download
function updateSelectedProperties() {
    const checkboxes = document.querySelectorAll('.property-checkbox:checked');
    selectedProperties.clear();
    
    checkboxes.forEach(checkbox => {
        selectedProperties.add(parseInt(checkbox.value));
    });
    
    // Update button state
    if (emailSelectedBtn) {
        emailSelectedBtn.disabled = selectedProperties.size === 0;
    }
    
    // Update count
    if (selectedCount) {
        selectedCount.textContent = selectedProperties.size;
    }
}

function downloadPropertySheet(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    // Create property sheet content
    const sheetContent = createPropertySheetContent(property);
    
    // Generate PDF
    generatePropertyPDF(property, sheetContent);
}

function createPropertySheetContent(property) {
    const totalInvestment = property.price + (property.repairs || 0);
    const potentialProfit = (property.arv || 0) - totalInvestment;
    const roiPercent = totalInvestment > 0 ? ((potentialProfit / totalInvestment) * 100).toFixed(1) : 0;
    
    return `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto;">
            <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #0f172a; margin-bottom: 10px;">FICHA TÉCNICA DE PROPIEDAD</h1>
                <h2 style="color: #facc15; margin-bottom: 5px;">INVENTORY B CASH</h2>
                <p style="color: #64748b; margin: 0;">Sistema de Gestión de Propiedades de Inversión</p>
            </div>
            
            <div style="background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                <h3 style="color: #0f172a; margin-bottom: 15px;">📍 Información Principal</h3>
                <p style="margin: 5px 0;"><strong>Dirección:</strong> ${property.address}</p>
                <p style="margin: 5px 0;"><strong>Tipo:</strong> ${property.type}</p>
                <p style="margin: 5px 0;"><strong>Estado:</strong> ${property.propertyStatus === 'sold' ? 'VENDIDA' : 'DISPONIBLE'}</p>
                ${property.soldDate ? `<p style="margin: 5px 0;"><strong>Fecha de Venta:</strong> ${property.soldDate}</p>` : ''}
                ${property.soldPrice ? `<p style="margin: 5px 0;"><strong>Precio de Venta:</strong> $${property.soldPrice.toLocaleString()}</p>` : ''}
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                <div style="background: #f8fafc; padding: 15px; border-radius: 10px;">
                    <h3 style="color: #0f172a; margin-bottom: 10px;">🏠 Características</h3>
                    <p style="margin: 5px 0;"><strong>Habitaciones:</strong> ${property.bedrooms || 'N/A'}</p>
                    <p style="margin: 5px 0;"><strong>Baños:</strong> ${property.bathrooms || 'N/A'}</p>
                    <p style="margin: 5px 0;"><strong>Garajes:</strong> ${property.garages || 'N/A'}</p>
                    <p style="margin: 5px 0;"><strong>Área:</strong> ${property.area || 'N/A'} sqft</p>
                    <p style="margin: 5px 0;"><strong>Año Construcción:</strong> ${property.yearBuilt || 'N/A'}</p>
                </div>
                
                <div style="background: #f8fafc; padding: 15px; border-radius: 10px;">
                    <h3 style="color: #0f172a; margin-bottom: 10px;">💰 Información Financiera</h3>
                    <p style="margin: 5px 0;"><strong>Precio:</strong> $${property.price.toLocaleString()}</p>
                    <p style="margin: 5px 0;"><strong>Reparaciones:</strong> $${(property.repairs || 0).toLocaleString()}</p>
                    <p style="margin: 5px 0;"><strong>Inversión Total:</strong> $${totalInvestment.toLocaleString()}</p>
                    <p style="margin: 5px 0;"><strong>ARV:</strong> $${(property.arv || 0).toLocaleString()}</p>
                    <p style="margin: 5px 0;"><strong>Renta Potencial:</strong> $${(property.rent || 0).toLocaleString()}/mes</p>
                    <p style="margin: 5px 0;"><strong>ROI Estimado:</strong> ${roiPercent}%</p>
                </div>
            </div>
            
            <div style="background: linear-gradient(135deg, #fffdf0 0%, #fefce8 100%); padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                <h3 style="color: #0f172a; margin-bottom: 10px;">📊 Análisis de Inversión</h3>
                <p style="margin: 5px 0;"><strong>Tipo de Inversión:</strong> ${property.investmentType || 'N/A'}</p>
                <p style="margin: 5px 0;"><strong>Ganancia Potencial:</strong> $${potentialProfit.toLocaleString()}</p>
                <p style="margin: 5px 0;"><strong>ROI:</strong> ${roiPercent}%</p>
            </div>
            
            ${property.description ? `
            <div style="background: #f8fafc; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                <h3 style="color: #0f172a; margin-bottom: 10px;">📝 Descripción</h3>
                <p style="margin: 5px 0;">${property.description}</p>
            </div>
            ` : ''}
            
            <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 2px solid #e5e7eb;">
                <p style="color: #64748b; margin: 5px 0;">Generado el ${new Date().toLocaleDateString('es-ES')}</p>
                <p style="color: #facc15; margin: 5px 0; font-weight: bold;">INVENTORY B CASH</p>
            </div>
        </div>
    `;
}

async function generatePropertyPDF(property, content) {
    try {
        // Create a temporary container for the content
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = content;
        tempDiv.style.position = 'absolute';
        tempDiv.style.left = '-9999px';
        tempDiv.style.top = '0';
        tempDiv.style.width = '800px';
        document.body.appendChild(tempDiv);
        
        // Generate canvas from HTML
        const canvas = await html2canvas(tempDiv, {
            scale: 2,
            useCORS: true,
            allowTaint: true
        });
        
        // Remove temporary div
        document.body.removeChild(tempDiv);
        
        // Create PDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        const imgData = canvas.toDataURL('image/png');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        
        // Download PDF
        pdf.save(`Ficha_Tecnica_${property.address.replace(/[^a-z0-9]/gi, '_')}.pdf`);
        
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Error al generar el PDF. Por favor intenta nuevamente.');
    }
}

function emailSelectedProperties() {
    if (selectedProperties.size === 0) {
        alert('Por favor selecciona al menos una propiedad.');
        return;
    }
    
    const selectedPropertiesList = Array.from(selectedProperties).map(id => 
        properties.find(p => p.id === id)
    ).filter(p => p);
    
    // Generate email content
    let emailContent = `
        <h2>Propiedades Seleccionadas - INVENTORY B CASH</h2>
        <p>El usuario ha seleccionado las siguientes propiedades:</p>
        <ul>
    `;
    
    selectedPropertiesList.forEach(property => {
        emailContent += `
            <li>
                <strong>${property.address}</strong><br>
                Precio: $${property.price.toLocaleString()}<br>
                Tipo: ${property.type}<br>
                ARV: $${property.arv?.toLocaleString() || 'N/A'}<br>
                <a href="${window.location.href}#property-${property.id}">Ver Detalles</a>
            </li>
        `;
    });
    
    emailContent += `
        </ul>
        <p>Generado el ${new Date().toLocaleDateString('es-ES')}</p>
        <p><strong>INVENTORY B CASH</strong></p>
    `;
    
    // Create email subject and body
    const subject = encodeURIComponent(`Propiedades Seleccionadas - INVENTORY B CASH (${selectedProperties.size} propiedades)`);
    const body = encodeURIComponent(emailContent.replace(/<[^>]*>/g, '\n').replace(/&nbsp;/g, ' '));
    
    // Open email client
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
}

// Image upload functions for free text form
function setupImageUpload() {
    if (!freeTextImageInput || !freeTextImageDropZone) return;
    
    // Handle file selection
    freeTextImageInput.addEventListener('change', handleImageSelection);
    
    // Handle drag and drop
    freeTextImageDropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        freeTextImageDropZone.classList.add('border-gold-500', 'bg-neutral-50');
    });
    
    freeTextImageDropZone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        freeTextImageDropZone.classList.remove('border-gold-500', 'bg-neutral-50');
    });
    
    freeTextImageDropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        freeTextImageDropZone.classList.remove('border-gold-500', 'bg-neutral-50');
        
        const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
        handleImageFiles(files);
    });
}

function handleImageSelection(e) {
    const files = Array.from(e.target.files);
    handleImageFiles(files);
}

function handleImageFiles(files) {
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            displayImagePreview(e.target.result, file.name);
        };
        reader.readAsDataURL(file);
    });
}

function displayImagePreview(imageSrc, fileName) {
    if (!freeTextImagePreview) return;
    
    const imageContainer = document.createElement('div');
    imageContainer.className = 'col-md-3 mb-3';
    imageContainer.innerHTML = `
        <div class="position-relative">
            <img src="${imageSrc}" class="img-fluid rounded" style="height: 150px; object-fit: cover; width: 100%;">
            <button type="button" class="btn btn-danger btn-sm position-absolute top-0 end-0 m-1" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
            <p class="small text-muted mt-1 mb-0">${fileName}</p>
        </div>
    `;
    
    freeTextImagePreview.appendChild(imageContainer);
    
    // Store image data
    if (!freeTextUploadedPhotos) freeTextUploadedPhotos = [];
    freeTextUploadedPhotos.push({ src: imageSrc, name: fileName });
}

// Interest Form Functions
function showInterestForm() {
    if (!interestForm || !interestBtn || !currentUser) return;
    
    // Hide interest button, show form
    interestBtn.classList.add('d-none');
    interestForm.classList.remove('d-none');
    
    // Fill user data
    const interestName = document.getElementById('interestName');
    const interestEmail = document.getElementById('interestEmail');
    const interestPhone = document.getElementById('interestPhone');
    
    if (interestName) interestName.value = currentUser.fullName || currentUser.username;
    if (interestEmail) interestEmail.value = currentUser.email || '';
    if (interestPhone) interestPhone.value = currentUser.phone || '';
}

function hideInterestForm() {
    if (!interestForm || !interestBtn) return;
    
    // Show interest button, hide form
    interestBtn.classList.remove('d-none');
    interestForm.classList.add('d-none');
    
    // Reset form
    if (interestSubmissionForm) {
        interestSubmissionForm.reset();
    }
}

function handleInterestSubmission(e) {
    e.preventDefault();
    
    if (!currentUser || !currentPropertyId) return;
    
    const message = document.getElementById('interestMessage')?.value || '';
    
    // Create lead
    const newLead = {
        id: leads.length + 1,
        propertyId: currentPropertyId,
        userId: currentUser.id,
        name: currentUser.fullName || currentUser.username,
        email: currentUser.email,
        phone: currentUser.phone || 'No especificado',
        message: message || 'Interés en esta propiedad',
        date: new Date().toISOString().split('T')[0],
        status: 'new'
    };
    
    leads.push(newLead);
    
    // Add to user's interested properties
    if (!userInterestedProperties.includes(currentPropertyId)) {
        userInterestedProperties.push(currentPropertyId);
    }
    
    // Show success message
    alert('¡Tu interés ha sido enviado exitosamente! Nos pondremos en contacto contigo pronto.');
    
    // Hide form and close modal
    hideInterestForm();
    propertyModal.hide();
    
    // Update user's list if they're on that page
    if (myListSection && !myListSection.classList.contains('d-none')) {
        loadUserProperties();
    }
}

// User Properties Functions
function loadUserProperties() {
    if (!myPropertiesList || !myListEmpty) return;
    
    // Get properties that user has shown interest in
    const userProperties = properties.filter(property => 
        userInterestedProperties.includes(property.id)
    );
    
    if (userProperties.length === 0) {
        myPropertiesList.innerHTML = '';
        myListEmpty.style.display = 'block';
    } else {
        myListEmpty.style.display = 'none';
        myPropertiesList.innerHTML = '';
        
        userProperties.forEach(property => {
            const propertyCard = createUserPropertyCard(property);
            myPropertiesList.appendChild(propertyCard);
        });
    }
}

function createUserPropertyCard(property) {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-4';
    
    const isSold = property.propertyStatus === 'sold';
    
    col.innerHTML = `
        <div class="card property-card h-100">
            <div class="property-image">
                <img src="https://picsum.photos/seed/property${property.id}/400/240.jpg" 
                     class="card-img-top" alt="${property.address}">
                <div class="position-absolute top-0 start-0 m-2">
                    <span class="badge bg-gold text-dark">
                        <i class="fas fa-heart me-1"></i>En mi Lista
                    </span>
                </div>
                ${isSold ? '<span class="badge bg-success position-absolute top-0 end-0 m-2">VENDIDA</span>' : ''}
            </div>
            <div class="property-body">
                <h5 class="property-title">${property.address}</h5>
                <p class="property-price">$${property.price.toLocaleString()}</p>
                <p class="property-details">
                    <i class="fas fa-home me-2"></i>${property.type}<br>
                    <i class="fas fa-expand me-2"></i>${property.area} sqft<br>
                    <i class="fas fa-bed me-2"></i>${property.bedrooms || 'N/A'} hab<br>
                    <i class="fas fa-bath me-2"></i>${property.bathrooms || 'N/A'} baños
                </p>
                <div class="d-grid gap-2">
                    <button class="btn btn-primary" onclick="showPropertyDetail(${property.id})">
                        <i class="fas fa-eye me-2"></i>Ver Detalles
                    </button>
                    <button class="btn btn-warning" onclick="downloadPropertySheet(${property.id})">
                        <i class="fas fa-download me-2"></i>Descargar Ficha
                    </button>
                    <button class="btn btn-outline-danger btn-sm" onclick="removeFromMyList(${property.id})">
                        <i class="fas fa-heart-broken me-2"></i>Eliminar de mi Lista
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

function removeFromMyList(propertyId) {
    if (!confirm('¿Estás seguro de que quieres eliminar esta propiedad de tu lista?')) return;
    
    // Remove from user's interested properties
    const index = userInterestedProperties.indexOf(propertyId);
    if (index > -1) {
        userInterestedProperties.splice(index, 1);
    }
    
    // Reload the list
    loadUserProperties();
    
    alert('Propiedad eliminada de tu lista.');
}

// Form switching functions (for direct onclick)
function showStructuredForm() {
    if (structuredForm) structuredForm.checked = true;
    if (freeTextForm) freeTextForm.checked = false;
    if (structuredFormContent) structuredFormContent.classList.remove('d-none');
    if (freeTextFormContent) freeTextFormContent.classList.add('d-none');
}

function showFreeTextForm() {
    if (structuredForm) structuredForm.checked = false;
    if (freeTextForm) freeTextForm.checked = true;
    if (structuredFormContent) structuredFormContent.classList.add('d-none');
    if (freeTextFormContent) freeTextFormContent.classList.remove('d-none');
}
