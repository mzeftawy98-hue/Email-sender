// EmailJS configuration
// Load credentials from environment variables or use placeholders
// Note: In a client-side application, these values will be visible in the browser
// For production, consider using a backend service to handle email sending
const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

// DOM elements
const emailForm = document.getElementById('email-form');
const statusMessage = document.getElementById('status-message');
const submitBtn = emailForm.querySelector('.submit-btn');

// Show status message
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type} show`;
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            statusMessage.classList.remove('show');
        }, 5000);
    }
}

// Hide status message
function hideStatus() {
    statusMessage.classList.remove('show');
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate form data
function validateForm(formData) {
    const { from_name, from_email, to_email, subject, message } = formData;
    
    if (!from_name.trim()) {
        throw new Error('Please enter your name');
    }
    
    if (!from_email.trim()) {
        throw new Error('Please enter your email');
    }
    
    if (!isValidEmail(from_email)) {
        throw new Error('Please enter a valid email address');
    }
    
    if (!to_email.trim()) {
        throw new Error('Please enter recipient email');
    }
    
    if (!isValidEmail(to_email)) {
        throw new Error('Please enter a valid recipient email address');
    }
    
    if (!subject.trim()) {
        throw new Error('Please enter a subject');
    }
    
    if (!message.trim()) {
        throw new Error('Please enter a message');
    }
    
    if (message.trim().length < 10) {
        throw new Error('Message must be at least 10 characters long');
    }
}

// Handle form submission
async function handleSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        from_name: document.getElementById('from_name').value,
        from_email: document.getElementById('from_email').value,
        to_email: document.getElementById('to_email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    try {
        // Hide any previous status messages
        hideStatus();
        
        // Validate form data
        validateForm(formData);
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        showStatus('Sending email...', 'loading');
        
        // Prepare template parameters for EmailJS
        const templateParams = {
            from_name: formData.from_name,
            from_email: formData.from_email,
            to_email: formData.to_email,
            subject: formData.subject,
            message: formData.message,
            reply_to: formData.from_email
        };
        
        // Send email using EmailJS
        const response = await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams
        );
        
        // Success
        showStatus('Email sent successfully!', 'success');
        emailForm.reset();
        
    } catch (error) {
        console.error('Error sending email:', error);
        
        // Handle different types of errors
        let errorMessage = 'Failed to send email. Please try again.';
        
        if (error.text) {
            // EmailJS specific error
            errorMessage = `Email service error: ${error.text}`;
        } else if (error.message) {
            // Validation error
            errorMessage = error.message;
        } else if (error.status) {
            // HTTP error
            errorMessage = `Server error (${error.status}): Please try again later.`;
        }
        
        showStatus(errorMessage, 'error');
        
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Email';
    }
}

// Alternative email service using Formspree (backup option)
async function sendWithFormspree(formData) {
    const FORMSPREE_ENDPOINT = process.env.FORMSPREE_ENDPOINT || 'https://formspree.io/f/YOUR_FORM_ID';
    
    const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: formData.from_name,
            email: formData.from_email,
            to_email: formData.to_email,
            subject: formData.subject,
            message: formData.message
        })
    });
    
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
}

// Add event listener
emailForm.addEventListener('submit', handleSubmit);

// Add input validation on blur
const inputs = emailForm.querySelectorAll('input, textarea');
inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.type === 'email' && this.value.trim()) {
            if (!isValidEmail(this.value)) {
                this.style.borderColor = '#dc3545';
                showStatus('Please enter a valid email address', 'error');
            } else {
                this.style.borderColor = '#e1e5e9';
                hideStatus();
            }
        }
    });
    
    input.addEventListener('input', function() {
        if (this.style.borderColor === 'rgb(220, 53, 69)') {
            this.style.borderColor = '#e1e5e9';
            hideStatus();
        }
    });
});

// Check if EmailJS credentials are configured
function checkEmailJSSetup() {
    if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' || 
        EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' || 
        EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        
        showStatus('Please configure EmailJS credentials in script.js', 'error');
        return false;
    }
    return true;
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Check EmailJS setup
    if (!checkEmailJSSetup()) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Setup Required';
    }
    
    // Add some nice animations
    const formContainer = document.querySelector('.email-form-container');
    formContainer.style.opacity = '0';
    formContainer.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        formContainer.style.transition = 'all 0.6s ease';
        formContainer.style.opacity = '1';
        formContainer.style.transform = 'translateY(0)';
    }, 100);
});