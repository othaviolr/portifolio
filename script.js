const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');

const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');

/**
 * Valida se um campo está vazio
 * @param {HTMLElement} input 
 * @param {HTMLElement} errorElement 
 * @param {string} errorMessage 
 * @returns {boolean} 
 */
function validateNotEmpty(input, errorElement, errorMessage) {
    const value = input.value.trim();
    
    if (value === '') {
        showError(input, errorElement, errorMessage);
        return false;
    } else {
        clearError(input, errorElement);
        return true;
    }
}

/**
 * Valida o formato do e-mail usando RegEx
 * @param {HTMLElement} input 
 * @param {HTMLElement} errorElement 
 * @returns {boolean} 
 */
function validateEmail(input, errorElement) {
    const value = input.value.trim();
    
    if (value === '') {
        showError(input, errorElement, 'Por favor, insira seu endereço de e-mail.');
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(value)) {
        showError(input, errorElement, 'Por favor, insira um e-mail válido (exemplo: usuario@dominio.com).');
        return false;
    } else {
        clearError(input, errorElement);
        return true;
    }
}

/**
 * Mostra mensagem de erro para um campo
 * @param {HTMLElement} input 
 * @param {HTMLElement} errorElement 
 * @param {string} message 
 */
function showError(input, errorElement, message) {
    input.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

/**
 * Limpa mensagem de erro de um campo
 * @param {HTMLElement} input 
 * @param {HTMLElement} errorElement 
 */
function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

/**
 * @returns {boolean} 
 */
function validateForm() {
    const isNameValid = validateNotEmpty(
        nameInput, 
        nameError, 
        'Por favor, digite seu nome completo.'
    );
    
    const isEmailValid = validateEmail(emailInput, emailError);
    
    const isMessageValid = validateNotEmpty(
        messageInput, 
        messageError, 
        'Por favor, escreva sua mensagem.'
    );
    
    return isNameValid && isEmailValid && isMessageValid;
}

function clearForm() {
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';
    
    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(messageInput, messageError);
}

function showModal() {
    modal.classList.add('show');
    
    setTimeout(() => {
        hideModal();
    }, 3000);
}

/**
 * Esconde o modal de sucesso
 */
function hideModal() {
    modal.classList.remove('show');
}

/**
 * Manipula o envio do formulário
 * @param {Event} event 
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    if (validateForm()) {
        console.log('✓ Formulário enviado com sucesso!');
        console.log({
            name: nameInput.value,
            email: emailInput.value,
            message: messageInput.value
        });
        
        clearForm();
        
        showModal();
    } else {
        console.log('✗ O formulário contém erros. Por favor, corrija-os.');
    }
}

contactForm.addEventListener('submit', handleFormSubmit);

modalClose.addEventListener('click', hideModal);

modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        hideModal();
    }
});

/**
 * Adiciona validação em tempo real conforme o usuário digita
 */
function addRealtimeValidation() {
    nameInput.addEventListener('blur', () => {
        validateNotEmpty(nameInput, nameError, 'Por favor, digite seu nome completo.');
    });

    emailInput.addEventListener('blur', () => {
        validateEmail(emailInput, emailError);
    });

    messageInput.addEventListener('blur', () => {
        validateNotEmpty(messageInput, messageError, 'Por favor, escreva sua mensagem.');
    });

    nameInput.addEventListener('input', () => {
        if (nameInput.classList.contains('error')) {
            clearError(nameInput, nameError);
        }
    });
    
    emailInput.addEventListener('input', () => {
        if (emailInput.classList.contains('error')) {
            clearError(emailInput, emailError);
        }
    });
    
    messageInput.addEventListener('input', () => {
        if (messageInput.classList.contains('error')) {
            clearError(messageInput, messageError);
        }
    });
}

addRealtimeValidation();

/**
 * Adiciona scroll suave ao clicar nos links do menu
 */
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const navHeight = document.querySelector('.nav').offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/**
 * Adiciona classe 'active' ao link do menu correspondente à seção visível
 */
function updateActiveLink() {
    const sections = document.querySelectorAll('.section');
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));

            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

/**
 * Previne o envio do formulário ao pressionar Enter em campos de texto
 * 
 */
document.querySelectorAll('input[type="text"], input[type="email"]').forEach(input => {
    input.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            const form = event.target.form;
            const index = Array.from(form.elements).indexOf(event.target);
            if (index < form.elements.length - 1) {
                form.elements[index + 1].focus();
            }
        }
    });
});

/**
 * Função executada quando o DOM está completamente carregado
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('✓ Portfólio carregado com sucesso');

    updateActiveLink();
});