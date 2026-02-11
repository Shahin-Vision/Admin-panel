const KEY = "crm_companies";

/* ===== HELPERS ===== */
const getAll = () => JSON.parse(localStorage.getItem(KEY)) || [];
const saveAll = (data) =>
  localStorage.setItem(KEY, JSON.stringify(data));

/* ===== GET ===== */
export const getCompanies = async () => getAll();

export const getCompanyById = async (id) =>
  getAll().find((c) => String(c.id) === String(id));

/* ===== CREATE ===== */
export const createCompany = async (payload) => {
  const companies = getAll();

  const newCompany = {
    id: Date.now(),
    name: payload.name,
    email: payload.email || "",
    phone: payload.phone || "",
    city: payload.city || "",
    country: payload.country || "",
    industry: payload.industry || "",
    website: payload.website || "",

    // Multiple owners support
    owners: payload.owners || (payload.owner ? [payload.owner] : []),
    owner: payload.owner || "", // Keep for backward compatibility

    // Rich text description/notes
    description: payload.description || "",
    notes: payload.notes || "",

    // Attachments
    attachments: payload.attachments || [],

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),

    // Related data
    contacts: payload.contacts || [],
    tasks: payload.tasks || [],
    deals: payload.deals || [],
    tickets: payload.tickets || [],

    // Activity timeline
    activity: [
      {
        id: Date.now(),
        type: "note",
        title: "Company created",
        text: "Company created",
        at: new Date().toISOString(),
        owner: payload.owners?.[0] || payload.owner || "",
      },
    ],
  };

  companies.push(newCompany);
  saveAll(companies);

  return newCompany;
};

/* ===== UPDATE ===== */
export const updateCompany = async (id, payload) => {
  const companies = getAll();
  const index = companies.findIndex((c) => String(c.id) === String(id));

  if (index === -1) return null;

  const existing = companies[index];

  // Add activity for update
  const activity = existing.activity || [];
  activity.push({
    id: Date.now(),
    type: "note",
    title: "Company updated",
    text: "Company information updated",
    at: new Date().toISOString(),
    owner: payload.owners?.[0] || payload.owner || "",
  });

  companies[index] = {
    ...existing,
    ...payload,
    id: existing.id, // Preserve ID
    createdAt: existing.createdAt, // Preserve creation date
    updatedAt: new Date().toISOString(),
    activity,
  };

  saveAll(companies);
  return companies[index];
};

/* ===== DELETE ===== */
export const deleteCompany = async (id) => {
  const companies = getAll();
  const company = companies.find((c) => c.id === id);
  saveAll(companies.filter((c) => c.id !== id));
  return company;
};

/* ===== TASKS ===== */
export const addTask = async (companyId, task) => {
  const companies = getAll();
  const index = companies.findIndex((c) => String(c.id) === String(companyId));

  if (index === -1) return null;

  const newTask = {
    id: Date.now(),
    ...task,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  companies[index].tasks = [...(companies[index].tasks || []), newTask];

  // Add to activity
  companies[index].activity = companies[index].activity || [];
  companies[index].activity.push({
    id: Date.now() + 1,
    type: "task",
    title: `Task: ${task.title}`,
    date: task.dueDate,
    at: new Date().toISOString(),
    owner: task.assignee || "",
  });

  saveAll(companies);
  return newTask;
};

export const updateTask = async (companyId, taskId, updates) => {
  const companies = getAll();
  const companyIndex = companies.findIndex((c) => String(c.id) === String(companyId));

  if (companyIndex === -1) return null;

  companies[companyIndex].tasks = companies[companyIndex].tasks.map((t) =>
    t.id === taskId ? { ...t, ...updates } : t
  );

  saveAll(companies);
  return companies[companyIndex].tasks.find((t) => t.id === taskId);
};

export const deleteTask = async (companyId, taskId) => {
  const companies = getAll();
  const companyIndex = companies.findIndex((c) => String(c.id) === String(companyId));

  if (companyIndex === -1) return null;

  companies[companyIndex].tasks = companies[companyIndex].tasks.filter(
    (t) => t.id !== taskId
  );

  saveAll(companies);
  return true;
};

/* ===== ACTIVITIES ===== */
export const addActivity = async (companyId, activity) => {
  const companies = getAll();
  const index = companies.findIndex((c) => String(c.id) === String(companyId));

  if (index === -1) return null;

  const newActivity = {
    id: Date.now(),
    ...activity,
    at: new Date().toISOString(),
  };

  companies[index].activity = [...(companies[index].activity || []), newActivity];
  saveAll(companies);

  return newActivity;
};

/* ===== TICKETS ===== */
export const addTicket = async (companyId, ticket) => {
  const companies = getAll();
  const index = companies.findIndex((c) => String(c.id) === String(companyId));

  if (index === -1) return null;

  const newTicket = {
    id: Date.now(),
    ...ticket,
    status: ticket.status || "open",
    createdAt: new Date().toISOString(),
  };

  companies[index].tickets = [...(companies[index].tickets || []), newTicket];

  // Add to activity
  companies[index].activity = companies[index].activity || [];
  companies[index].activity.push({
    id: Date.now() + 1,
    type: "ticket",
    title: `Ticket: ${ticket.title}`,
    description: ticket.description,
    at: new Date().toISOString(),
    owner: ticket.assignee || "",
  });

  saveAll(companies);
  return newTicket;
};

/* ===== MEETINGS ===== */
export const addMeeting = async (companyId, meeting) => {
  const companies = getAll();
  const index = companies.findIndex((c) => String(c.id) === String(companyId));

  if (index === -1) return null;

  companies[index].meetings = [...(companies[index].meetings || []), meeting];

  // Add to activity
  companies[index].activity = companies[index].activity || [];
  companies[index].activity.push({
    id: Date.now(),
    type: "meeting",
    title: `Meeting: ${meeting.title}`,
    description: meeting.description,
    date: meeting.date,
    at: new Date().toISOString(),
    owner: meeting.organizer || "",
  });

  saveAll(companies);
  return meeting;
};

/* ===== COMMUNICATIONS ===== */
export const sendEmail = async (companyId, emailData) => {
  const companies = getAll();
  const index = companies.findIndex((c) => String(c.id) === String(companyId));

  if (index === -1) return null;

  // Add to activity
  companies[index].activity = companies[index].activity || [];
  companies[index].activity.push({
    id: Date.now(),
    type: "email",
    title: `Email: ${emailData.subject}`,
    description: `To: ${emailData.to}\n${emailData.body.substring(0, 100)}...`,
    at: new Date().toISOString(),
    owner: "Current User", // In real app, get from auth
  });

  saveAll(companies);
  return true;
};

export const initiateCall = async (companyId, phoneNumber) => {
  const companies = getAll();
  const index = companies.findIndex((c) => String(c.id) === String(companyId));

  if (index === -1) return null;

  // Add to activity
  companies[index].activity = companies[index].activity || [];
  companies[index].activity.push({
    id: Date.now(),
    type: "call",
    title: `Call to ${phoneNumber}`,
    description: "Outbound call",
    at: new Date().toISOString(),
    owner: "Current User",
  });

  saveAll(companies);
  return true;
};

/* ===== SEARCH ===== */
export const searchCompanies = async (query, filters = {}) => {
  const companies = getAll();
  const q = query.toLowerCase();

  return companies.filter((c) => {
    // Text search
    const matchesQuery =
      !query ||
      c.name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.city?.toLowerCase().includes(q) ||
      (Array.isArray(c.owners) && c.owners.some((o) => o.toLowerCase().includes(q))) ||
      c.owner?.toLowerCase().includes(q);

    // Filter by owner
    const matchesOwner =
      !filters.owner ||
      c.owners?.includes(filters.owner) ||
      c.owner === filters.owner;

    // Filter by city
    const matchesCity =
      !filters.city ||
      c.city?.toLowerCase() === filters.city.toLowerCase();

    // Filter by industry
    const matchesIndustry =
      !filters.industry ||
      c.industry?.toLowerCase() === filters.industry.toLowerCase();

    return matchesQuery && matchesOwner && matchesCity && matchesIndustry;
  });
};

/* ===== ATTACHMENTS ===== */
export const addAttachment = async (companyId, attachment) => {
  const companies = getAll();
  const index = companies.findIndex((c) => String(c.id) === String(companyId));

  if (index === -1) return null;

  companies[index].attachments = [...(companies[index].attachments || []), attachment];
  saveAll(companies);

  return attachment;
};

export const removeAttachment = async (companyId, attachmentId) => {
  const companies = getAll();
  const index = companies.findIndex((c) => String(c.id) === String(companyId));

  if (index === -1) return null;

  companies[index].attachments = companies[index].attachments.filter(
    (a) => a.id !== attachmentId
  );
  saveAll(companies);

  return true;
};
