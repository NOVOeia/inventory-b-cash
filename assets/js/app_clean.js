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
const submitPropertyLink = document.getElementById('submitPropertyLink');
const adminLink = document.getElementById('adminLink');
const propertiesSection = document.getElementById('propertiesSection');
const submitPropertySection = document.getElementById('submitPropertySection');
const adminSection = document.getElementById('adminSection');

// Search Elements
const searchBtn = document.getElementById('searchBtn');
const propertiesList = document.getElementById('propertiesList');
const propertyCount = document.getElementById('propertyCount');

// Form Elements
const structuredForm = document.getElementById('structuredForm');
const freeTextForm = document.getElementById('freeTextForm');
const structuredFormContent = document.getElementById('structuredFormContent');
const freeTextFormContent = document.getElementById('freeTextFormContent');
const propertySubmissionForm = document.getElementById('propertySubmissionForm');
const freeTextSubmissionForm = document.getElementById('freeTextSubmissionForm');

// Modal Elements
const propertyModal = new bootstrap.Modal(document.getElementById('propertyModal'));
const propertyModalBody = document.getElementById('propertyModalBody');
const interestBtn = document.getElementById('interestBtn');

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
        { id: 1, username: 'admin', password: 'admin123', email: 'admin@example.com', role: 'admin', status: 'active' },
        { id: 2, username: 'user1', password: 'user123', email: 'user1@example.com', role: 'user', status: 'active' }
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
            submittedDate: '2024-01-15'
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
            propertyStatus: 'negotiated',
            submittedBy: 'admin',
            submittedDate: '2024-01-16'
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

    // Property Submission
    if (propertySubmissionForm) {
        propertySubmissionForm.addEventListener('submit', handlePropertySubmission);
    }
    
    if (freeTextSubmissionForm) {
        freeTextSubmissionForm.addEventListener('submit', handleFreeTextSubmission);
    }

    // Interest Button
    if (interestBtn) {
        interestBtn.addEventListener('click', handleInterestSubmission);
    }

    // Form switching
    const submissionTypeRadios = document.querySelectorAll('input[name="submissionType"]');
    submissionTypeRadios.forEach(radio => {
        radio.addEventListener('change', handleSubmissionTypeChange);
    });
}

// Login Functions
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Check if user has pending registration
    const pendingRegistration = pendingRegistrations.find(r => r.username === username && r.password === password);
    if (pendingRegistration) {
        loginError.textContent = 'Tu registro está pendiente de aprobación. Por favor espera a que un administrador apruebe tu cuenta.';
        loginError.classList.remove('d-none');
        return;
    }
    
    // Find user
    const user = users.find(u => u.username === username && u.password === password);
    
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
        
        // Login successful
        currentUser = user;
        showMainApp();
        loadProperties();
        
        if (user.role === 'admin') {
            loadAdminData();
        }
        
        loginForm.reset();
        loginError.classList.add('d-none');
    } else {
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
}

// Navigation Functions
function showSection(section) {
    // Hide all sections
    if (propertiesSection) propertiesSection.classList.add('d-none');
    if (submitPropertySection) submitPropertySection.classList.add('d-none');
    if (adminSection) adminSection.classList.add('d-none');
    
    // Remove active class from all nav links
    if (propertiesLink) propertiesLink.classList.remove('active');
    if (submitPropertyLink) submitPropertyLink.classList.remove('active');
    if (adminLink) adminLink.classList.remove('active');
    
    // Show selected section and set active nav
    switch(section) {
        case 'properties':
            if (propertiesSection) propertiesSection.classList.remove('d-none');
            if (propertiesLink) propertiesLink.classList.add('active');
            loadProperties();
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
    if (!propertiesList) return;
    
    propertiesList.innerHTML = '';
    if (propertyCount) {
        propertyCount.textContent = `${propertiesToShow.length} propiedades`;
    }
    
    propertiesToShow.forEach(property => {
        const propertyCard = createPropertyCard(property);
        propertiesList.appendChild(propertyCard);
    });
}

function createPropertyCard(property) {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-4';
    
    const statusBadge = property.propertyStatus === 'negotiated' 
        ? '<span class="badge bg-warning position-absolute top-0 end-0 m-2">NEGOCIADA</span>'
        : property.status === 'pending' 
        ? '<span class="badge bg-info position-absolute top-0 end-0 m-2">PENDIENTE</span>'
        : '';
    
    const interestButton = property.propertyStatus === 'available' && property.status === 'approved'
        ? `<button class="btn btn-primary w-100" onclick="showPropertyDetail(${property.id})">Ver Detalles</button>`
        : `<button class="btn btn-secondary w-100" disabled>${property.propertyStatus === 'negotiated' ? 'Negociada' : 'No Disponible'}</button>`;
    
    col.innerHTML = `
        <div class="card property-card h-100">
            ${statusBadge}
            <div class="card-body">
                <h5 class="card-title">${property.address}</h5>
                <p class="card-text">
                    <strong>Tipo:</strong> ${property.type}<br>
                    <strong>Área:</strong> ${property.area} sqft<br>
                    <strong>Precio:</strong> $${property.price.toLocaleString()}<br>
                    <strong>ARV:</strong> $${property.arv.toLocaleString()}<br>
                    <strong>Renta:</strong> $${property.rent.toLocaleString()}/mes
                </p>
                ${interestButton}
            </div>
        </div>
    `;
    
    return col;
}

function showPropertyDetail(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    if (!propertyModalBody) return;
    
    propertyModalBody.innerHTML = `
        <div class="property-detail">
            <h4>${property.address}</h4>
            <div class="row">
                <div class="col-md-6">
                    <p><strong>Tipo:</strong> ${property.type}</p>
                    <p><strong>Área:</strong> ${property.area} sqft</p>
                    <p><strong>Precio:</strong> $${property.price.toLocaleString()}</p>
                    <p><strong>Reparaciones:</strong> $${property.repairs.toLocaleString()}</p>
                </div>
                <div class="col-md-6">
                    <p><strong>ARV:</strong> $${property.arv.toLocaleString()}</p>
                    <p><strong>Renta Potencial:</strong> $${property.rent.toLocaleString()}/mes</p>
                    <p><strong>Tipo de Inversión:</strong> ${property.investmentType}</p>
                    <p><strong>Estado:</strong> ${property.status}</p>
                </div>
            </div>
            <p><strong>Descripción:</strong> ${property.description}</p>
            
            ${property.status === 'approved' && property.propertyStatus === 'available' ? `
                <div class="interest-form mt-4">
                    <h5>Enviar Interés</h5>
                    <form id="interestForm">
                        <div class="mb-3">
                            <label class="form-label">Nombre</label>
                            <input type="text" class="form-control" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-control" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Teléfono</label>
                            <input type="tel" class="form-control" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Mensaje</label>
                            <textarea class="form-control" rows="3" required></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary">Enviar Interés</button>
                    </form>
                </div>
            ` : '<div class="alert alert-info">Esta propiedad no está disponible para mostrar interés.</div>'}
        </div>
    `;
    
    propertyModal.show();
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
    const minPrice = parseFloat(document.getElementById('searchMinPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('searchMaxPrice').value) || Infinity;
    const propertyType = document.getElementById('searchPropertyType').value;
    
    let filteredProperties = properties.filter(p => p.status === 'approved');
    
    if (zipcode) {
        filteredProperties = filteredProperties.filter(p => 
            p.address.includes(zipcode)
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
        area: parseInt(document.getElementById('propertyArea').value) || 0,
        price: parseFloat(document.getElementById('propertyPrice').value),
        repairs: parseFloat(document.getElementById('propertyRepairs').value) || 0,
        arv: parseFloat(document.getElementById('propertyARV').value) || 0,
        rent: parseFloat(document.getElementById('propertyRent').value) || 0,
        investmentType: document.getElementById('investmentType').value,
        description: document.getElementById('propertyDescription').value,
        comparables: document.getElementById('propertyComparables').value,
        photosLink: document.getElementById('propertyPhotosLink').value,
        status: 'pending',
        source: 'external',
        submittedBy: currentUser.username,
        submittedDate: new Date().toISOString().split('T')[0]
    };
    
    properties.push(newProperty);
    
    alert('Propiedad enviada exitosamente. Está pendiente de aprobación.');
    propertySubmissionForm.reset();
    showSection('properties');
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
        type: 'single-family', // Default
        area: parseInt(parsedData['área'] || parsedData['area']) || 0,
        price: parseFloat(parsedData['precio']?.replace(/[^0-9.]/g, '')) || 0,
        repairs: parseFloat(parsedData['reparaciones']?.replace(/[^0-9.]/g, '')) || 0,
        arv: parseFloat(parsedData['arv']?.replace(/[^0-9.]/g, '')) || 0,
        rent: parseFloat(parsedData['renta']?.replace(/[^0-9.]/g, '')) || 0,
        investmentType: 'fix-flip', // Default
        description: freeText,
        comparables: parsedData['comparables'] || '',
        photosLink: parsedData['fotos'] || parsedData['fotos'] || '',
        status: 'pending',
        source: 'external',
        submittedBy: currentUser.username,
        submittedDate: new Date().toISOString().split('T')[0]
    };
    
    properties.push(newProperty);
    
    alert('Propiedad enviada exitosamente. Está pendiente de aprobación.');
    freeTextSubmissionForm.reset();
    showSection('properties');
}

// Admin Functions
function loadAdminData() {
    loadUsers();
    loadPendingProperties();
    loadLeads();
}

function loadUsers() {
    const usersList = document.getElementById('usersList');
    if (!usersList) return;
    
    if (users.length === 0) {
        usersList.innerHTML = '<p>No hay usuarios registrados.</p>';
        return;
    }
    
    usersList.innerHTML = users.map(user => `
        <div class="user-row">
            <div class="row align-items-center">
                <div class="col-md-3">
                    <strong>${user.username}</strong>
                </div>
                <div class="col-md-3">
                    ${user.email}
                </div>
                <div class="col-md-2">
                    <span class="badge bg-${user.role === 'admin' ? 'danger' : 'primary'}">${user.role}</span>
                </div>
                <div class="col-md-2">
                    <span class="badge bg-${user.status === 'active' ? 'success' : 'secondary'}">${user.status}</span>
                </div>
                <div class="col-md-2">
                    <button class="btn btn-sm btn-outline-primary" onclick="editUser(${user.id})">Editar</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${user.id})">Eliminar</button>
                </div>
            </div>
        </div>
    `).join('');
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
        <div class="property-row">
            <div class="row align-items-center">
                <div class="col-md-4">
                    <strong>${property.address}</strong>
                </div>
                <div class="col-md-2">
                    $${property.price.toLocaleString()}
                </div>
                <div class="col-md-2">
                    <span class="badge bg-warning">${property.type}</span>
                </div>
                <div class="col-md-4">
                    <button class="btn btn-sm btn-success" onclick="approveProperty(${property.id})">Aprobar</button>
                    <button class="btn btn-sm btn-danger" onclick="rejectProperty(${property.id})">Rechazar</button>
                    <button class="btn btn-sm btn-info" onclick="viewProperty(${property.id})">Ver</button>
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

function viewProperty(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (property) {
        alert(`Detalles de la propiedad:\n\nDirección: ${property.address}\nPrecio: $${property.price.toLocaleString()}\nTipo: ${property.type}\nDescripción: ${property.description}`);
    }
}

function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        alert(`Función de editar usuario ${userId} - ${user.username}`);
    }
}

function deleteUser(userId) {
    if (confirm('¿Está seguro de eliminar este usuario?')) {
        const index = users.findIndex(u => u.id === userId);
        if (index > -1) {
            users.splice(index, 1);
            loadUsers();
        }
    }
}

function viewLead(leadId) {
    const lead = leads.find(l => l.id === leadId);
    if (lead) {
        alert(`Detalles del lead:\n\nNombre: ${lead.name}\nEmail: ${lead.email}\nTeléfono: ${lead.phone}\nMensaje: ${lead.message}\nFecha: ${lead.date}`);
    }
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
