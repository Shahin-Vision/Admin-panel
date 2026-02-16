// Call Service API
// Mock implementation - ready for Twilio backend integration

const CALL_LOG_KEY = "crm_call_log";

// Get call log from localStorage
const getCallLog = () => JSON.parse(localStorage.getItem(CALL_LOG_KEY)) || [];

// Save call log
const saveCallLog = (log) => localStorage.setItem(CALL_LOG_KEY, JSON.stringify(log));

let currentCall = null;

/**
 * Initiate a phone call
 * In production, this would call your Twilio backend
 */
export const initiateCall = async (phoneNumber, contactInfo = {}) => {
    // Simulate API delay for call connection
    await new Promise((resolve) => setTimeout(resolve, 1000));

    currentCall = {
        id: Date.now(),
        phoneNumber,
        contactName: contactInfo.name || "Unknown",
        companyId: contactInfo.companyId,
        startedAt: new Date().toISOString(),
        status: "connected",
    };

    console.log("📞 Call initiated:", currentCall);

    // In production, you would call your Twilio backend:
    // const response = await fetch('/api/calls/initiate', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ phoneNumber, ...contactInfo }),
    // });
    // return response.json();

    return currentCall;
};

/**
 * End the current call
 */
export const endCall = async () => {
    if (!currentCall) return null;

    const endedCall = {
        ...currentCall,
        endedAt: new Date().toISOString(),
        status: "ended",
        duration: Math.floor(
            (new Date() - new Date(currentCall.startedAt)) / 1000
        ),
    };

    // Log the call
    const log = getCallLog();
    log.push(endedCall);
    saveCallLog(log);

    console.log("📞 Call ended:", endedCall);

    currentCall = null;

    // In production:
    // await fetch('/api/calls/end', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ callId: endedCall.id }),
    // });

    return endedCall;
};

/**
 * Get call history for a company
 */
export const getCallsByCompany = async (companyId) => {
    const log = getCallLog();
    return log.filter((c) => c.companyId === companyId);
};

/**
 * Get all call history
 */
export const getAllCalls = async () => {
    return getCallLog();
};

/**
 * Get current call status
 */
export const getCurrentCall = () => currentCall;
