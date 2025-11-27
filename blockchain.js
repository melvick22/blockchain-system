// DOM Elements
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const getStartedBtn = document.getElementById('get-started');
const loginModal = document.getElementById('login-modal');
const signupModal = document.getElementById('signup-modal');
const closeModalBtns = document.querySelectorAll('.close-modal');
const showSignup = document.getElementById('show-signup');
const showLogin = document.getElementById('show-login');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const uploadBtn = document.getElementById('upload-btn');
const fileInput = document.getElementById('file-input');
const fileListBody = document.getElementById('file-list-body');
const contactForm = document.getElementById('contact-form');
const fileManagerSection = document.getElementById('file-manager');

// Sample files data
const sampleFiles = [
    { name: 'Project Proposal.pdf', size: '2.4 MB', date: '2023-05-15', type: 'pdf' },
    { name: 'Financial Report.xlsx', size: '1.8 MB', date: '2023-05-10', type: 'excel' },
    { name: 'Team Photo.jpg', size: '3.2 MB', date: '2023-05-08', type: 'image' },
    { name: 'Presentation.pptx', size: '5.7 MB', date: '2023-05-05', type: 'ppt' },
    { name: 'Contract.docx', size: '1.1 MB', date: '2023-05-01', type: 'word' }
];

// File type icons mapping
const fileIcons = {
    pdf: 'fa-file-pdf',
    excel: 'fa-file-excel',
    image: 'fa-file-image',
    ppt: 'fa-file-powerpoint',
    word: 'fa-file-word',
    default: 'fa-file'
};

// Event Listeners
loginBtn.addEventListener('click', () => showModal(loginModal));
signupBtn.addEventListener('click', () => showModal(signupModal));
getStartedBtn.addEventListener('click', () => showModal(signupModal));

closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.closest('.modal')));
});

showSignup.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(loginModal);
    showModal(signupModal);
});

showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(signupModal);
    showModal(loginModal);
});

uploadBtn.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', handleFileUpload);

loginForm.addEventListener('submit', handleLogin);
signupForm.addEventListener('submit', handleSignup);
contactForm.addEventListener('submit', handleContactSubmit);

// Modal Functions
function showModal(modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target);
    }
});

// Form Handlers
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // In a real app, you would validate and send to server
    console.log('Login attempt with:', email, password);
    
    // Simulate successful login
    simulateLogin();
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    // In a real app, you would validate and send to server
    console.log('Signup attempt with:', name, email, password);
    
    // Simulate successful signup and login
    simulateLogin();
}

function handleContactSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // In a real app, you would send this to your server
    console.log('Contact form submitted:', { name, email, message });
    
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
}

// File Upload Handler
function handleFileUpload(e) {
    const files = e.target.files;
    
    if (files.length > 0) {
        // In a real app, you would upload files to your server/blockchain
        console.log('Files selected for upload:', files);
        
        // Simulate file upload
        simulateFileUpload(files);
    }
}

// Simulate Login
function simulateLogin() {
    // Close any open modals
    document.querySelectorAll('.modal').forEach(modal => {
        closeModal(modal);
    });
    
    // Show file manager section
    fileManagerSection.style.display = 'block';
    
    // Scroll to file manager
    fileManagerSection.scrollIntoView({ behavior: 'smooth' });
    
    // Load sample files
    loadFiles();
}

// Load Files
function loadFiles() {
    fileListBody.innerHTML = '';
    
    sampleFiles.forEach(file => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        
        const fileType = file.type in fileIcons ? file.type : 'default';
        
        fileItem.innerHTML = `
            <div class="file-name">
                <i class="fas ${fileIcons[fileType]} file-icon"></i>
                ${file.name}
            </div>
            <div class="file-size">${file.size}</div>
            <div class="file-date">${file.date}</div>
            <div class="file-actions">
                <i class="fas fa-share-alt" title="Share"></i>
                <i class="fas fa-download" title="Download"></i>
                <i class="fas fa-trash" title="Delete"></i>
            </div>
        `;
        
        fileListBody.appendChild(fileItem);
    });
    
    // Add event listeners to action buttons
    document.querySelectorAll('.file-actions i').forEach(icon => {
        icon.addEventListener('click', () => {
            const fileName = icon.closest('.file-item').querySelector('.file-name').textContent.trim();
            
            if (icon.classList.contains('fa-share-alt')) {
                alert(`Share file: ${fileName}`);
            } else if (icon.classList.contains('fa-download')) {
                alert(`Download file: ${fileName}`);
            } else if (icon.classList.contains('fa-trash')) {
                if (confirm(`Are you sure you want to delete ${fileName}?`)) {
                    icon.closest('.file-item').remove();
                }
            }
        });
    });
}

// Simulate File Upload
function simulateFileUpload(files) {
    const uploadPromises = Array.from(files).map(file => {
        return new Promise((resolve) => {
            // Simulate upload delay
            setTimeout(() => {
                const newFile = {
                    name: file.name,
                    size: formatFileSize(file.size),
                    date: new Date().toISOString().split('T')[0],
                    type: getFileType(file.name)
                };
                resolve(newFile);
            }, 1000);
        });
    });
    
    Promise.all(uploadPromises).then(newFiles => {
        // Add new files to the beginning of the array
        sampleFiles.unshift(...newFiles);
        
        // Reload files
        loadFiles();
        
        alert(`${files.length} file(s) uploaded successfully!`);
    });
}

// Helper Functions
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1) + ' ' + sizes[i])
}

function getFileType(filename) {
    const extension = filename.split('.').pop().toLowerCase();
    
    if (['pdf'].includes(extension)) return 'pdf';
    if (['xls', 'xlsx', 'csv'].includes(extension)) return 'excel';
    if (['jpg', 'jpeg', 'png', 'gif'].includes(extension)) return 'image';
    if (['ppt', 'pptx'].includes(extension)) return 'ppt';
    if (['doc', 'docx'].includes(extension)) return 'word';
    
    return 'default';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
