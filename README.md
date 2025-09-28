# Email Sender

A simple, responsive email form that uses external email APIs to send emails without requiring a backend server.

## Features

- 🎨 Modern, responsive design
- 📧 Email validation
- ⚡ Real-time form validation
- 🔄 Loading states and error handling
- 📱 Mobile-friendly interface
- 🚀 No backend required

## Setup Instructions

### Option 1: EmailJS (Recommended)

1. **Create an EmailJS account**
   - Go to [EmailJS.com](https://www.emailjs.com/)
   - Sign up for a free account

2. **Set up Email Service**
   - Add your email service (Gmail, Outlook, etc.)
   - Note down your Service ID

3. **Create Email Template**
   - Create a new template with these variables:
     - `{{from_name}}` - Sender's name
     - `{{from_email}}` - Sender's email
     - `{{to_email}}` - Recipient's email
     - `{{subject}}` - Email subject
     - `{{message}}` - Email message
   - Note down your Template ID

4. **Get Public Key**
   - Go to Account > API Keys
   - Copy your Public Key

5. **Configure the application**
   - Open `script.js`
   - Replace the placeholder values:
     ```javascript
     const EMAILJS_SERVICE_ID = 'your_service_id_here';
     const EMAILJS_TEMPLATE_ID = 'your_template_id_here';
     const EMAILJS_PUBLIC_KEY = 'your_public_key_here';
     ```

### Option 2: Formspree (Alternative)

1. **Create a Formspree account**
   - Go to [Formspree.io](https://formspree.io/)
   - Sign up for a free account

2. **Create a new form**
   - Create a new form and get the form ID
   - Replace `YOUR_FORM_ID` in the `sendWithFormspree` function

## Usage

1. Open `index.html` in your web browser
2. Fill out the email form
3. Click "Send Email"
4. The email will be sent using your configured service

## File Structure

```
email-sender/
├── index.html      # Main HTML file with form structure
├── styles.css      # CSS styling and responsive design
├── script.js       # JavaScript functionality and API integration
└── README.md       # This file
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox and gradients
- **JavaScript (ES6+)** - Form handling and API integration
- **EmailJS** - Email service API
- **Formspree** - Alternative email service

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to submit issues and enhancement requests!

## Support

If you encounter any issues:
1. Check that your EmailJS/Formspree credentials are correctly configured
2. Ensure your email service is properly set up
3. Check the browser console for any error messages
