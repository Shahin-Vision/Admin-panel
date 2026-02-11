// Email Service API
// Mock implementation - ready for Nodemailer backend integration

const EMAIL_LOG_KEY = "crm_email_log";

// Get email log from localStorage
const getEmailLog = () => JSON.parse(localStorage.getItem(EMAIL_LOG_KEY)) || [];

// Save email log
const saveEmailLog = (log) => localStorage.setItem(EMAIL_LOG_KEY, JSON.stringify(log));

/**
 * Send an email
 * In production, this would call your backend API with Nodemailer
 */
export const sendEmail = async (emailData) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const email = {
        id: Date.now(),
        ...emailData,
        sentAt: new Date().toISOString(),
        status: "sent",
    };

    // Log the email
    const log = getEmailLog();
    log.push(email);
    saveEmailLog(log);

    console.log("📧 Email sent:", email);

    // In production, you would call your backend:
    // const response = await fetch('/api/email/send', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(emailData),
    // });
    // return response.json();

    return email;
};

/**
 * Get sent emails for a company
 */
export const getEmailsByCompany = async (companyId) => {
    const log = getEmailLog();
    return log.filter((e) => e.companyId === companyId);
};

/**
 * Get all sent emails
 */
export const getAllEmails = async () => {
    return getEmailLog();
};
