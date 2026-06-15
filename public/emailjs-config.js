/**
 * ============================================================
 * EMAILJS CONFIGURATION — Arvind Jaisal Web Solutions
 * ============================================================
 *
 * SETUP INSTRUCTIONS:
 * 1. Sign up at https://www.emailjs.com
 * 2. Create an Email Service (Gmail recommended)
 * 3. Create an Email Template with the variables listed below
 * 4. Replace the placeholders with your actual credentials
 *
 * TEMPLATE VARIABLES TO USE IN EMAILJS TEMPLATE:
 * ------------------------------------------------
 * {{from_name}}          - Client's full name
 * {{business_name}}      - Client's business name
 * {{email}}              - Client's email address
 * {{mobile}}             - Client's mobile number
 * {{whatsapp}}           - Client's WhatsApp number
 * {{city}}               - Client's city
 * {{selected_package}}   - Chosen plan (Starter/Business/Premium)
 * {{website_type}}       - Type of website requested
 * {{project_description}} - Project details
 * {{drive_link}}         - Google Drive link for assets
 * {{timeline}}           - Desired delivery timeline
 * {{reference_url}}      - Reference website URL
 * {{extra_details}}      - Dynamic type-specific fields
 * {{submission_time}}    - Date & time of form submission
 * {{whatsapp_link}}      - Clickable WhatsApp link to client
 *
 * RECOMMENDED EMAIL TEMPLATE:
 * ============================================================
 * Subject: 🚀 New Website Project Request — {{from_name}} ({{selected_package}})
 *
 * Body:
 * New project inquiry received!
 *
 * CLIENT DETAILS:
 * Name: {{from_name}}
 * Business: {{business_name}}
 * Email: {{email}}
 * Mobile: {{mobile}}
 * WhatsApp: {{whatsapp}} — {{whatsapp_link}}
 * City: {{city}}
 *
 * PROJECT DETAILS:
 * Package: {{selected_package}}
 * Website Type: {{website_type}}
 * Timeline: {{timeline}}
 * Reference: {{reference_url}}
 * Drive Link: {{drive_link}}
 *
 * Description:
 * {{project_description}}
 *
 * Additional Details:
 * {{extra_details}}
 *
 * Submitted: {{submission_time}}
 * ============================================================
 */

// ==================== YOUR EMAILJS CREDENTIALS ====================
const EMAILJS_CONFIG = {
  PUBLIC_KEY: 'gmoTcDWuk1WWjhlC-',    // Your EmailJS Public Key
  SERVICE_ID: 'service_oms9w9w',       // Your EmailJS Service ID
  TEMPLATE_ID: 'template_5gfwkcn',     // Your EmailJS Template ID
};

// Initialize EmailJS with your Public Key
(function () {
  if (typeof emailjs !== 'undefined') {
    emailjs.init({
      publicKey: EMAILJS_CONFIG.PUBLIC_KEY,
      // Limit to 2 messages per day per user (spam protection)
      limitRate: {
        id: 'form_submit',
        throttle: 10000, // 10 seconds between submissions
      },
    });
    console.log('%c✅ EmailJS initialized successfully', 'color: #22c55e;');
  } else {
    console.error('❌ EmailJS library not loaded. Check your internet connection.');
  }
})();
