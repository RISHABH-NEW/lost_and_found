/**
 * Campus Lost & Found - Local Storage Data Store
 * Handcrafted Vanilla JavaScript for a college project demo.
 * 
 * Storage Concept:
 * Uses the browser's built-in localStorage API so no backend server or database is required.
 * 
 * IMPORTANT DEMO LIMITATION:
 * Data is saved only in this browser profile. Submissions from another student's phone
 * or laptop will not reach this host dashboard without a shared central database.
 * 
 * Privacy Protection:
 * - Public callers get public safe data only (no private marks, phone numbers, or emails).
 * - Host callers get full details to verify genuine ownership before handovers.
 */

// Local storage key constants
const STORAGE_KEYS = {
  ITEMS: 'clf_items',
  CLAIMS: 'clf_claims',
  AUDIT: 'clf_audit_history',
  ROLE: 'clf_current_role', // 'student' or 'host'
  USER: 'clf_user'
};

// EMPTY initial state: No pre-filled sample items, claims, or fake reports.
// The host and students add real records manually.
const INITIAL_ITEMS = [];
const INITIAL_CLAIMS = [];
const INITIAL_AUDIT = [];

/**
 * Initialize storage. If empty or if legacy mock items are detected, initialize to empty arrays.
 */
function initStorage() {
  const rawItems = localStorage.getItem(STORAGE_KEYS.ITEMS);
  if (rawItems) {
    try {
      const parsed = JSON.parse(rawItems);
      // Clean up legacy mock data if detected
      if (Array.isArray(parsed) && parsed.some(i => i.id === 'FD-5512' || i.id === 'FD-4091')) {
        localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify([]));
        localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify([]));
        localStorage.setItem(STORAGE_KEYS.AUDIT, JSON.stringify([]));
      }
    } catch (e) {
      localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify([]));
    }
  } else {
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify([]));
  }

  if (!localStorage.getItem(STORAGE_KEYS.CLAIMS)) {
    localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.AUDIT)) {
    localStorage.setItem(STORAGE_KEYS.AUDIT, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ROLE)) {
    localStorage.setItem(STORAGE_KEYS.ROLE, 'student');
  }
}

/**
 * Wipe all data in localStorage to start completely empty
 */
function clearAllData() {
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify([]));
  localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify([]));
  localStorage.setItem(STORAGE_KEYS.AUDIT, JSON.stringify([]));
  localStorage.setItem(STORAGE_KEYS.ROLE, 'student');
  localStorage.removeItem(STORAGE_KEYS.USER);
}

/**
 * Reset demo storage (resets to empty lists)
 */
function resetDemoStorage() {
  clearAllData();
}

/**
 * Get all items from storage
 * @param {boolean} isHost - If false, strictly strips confidential finder info and private proof
 */
function getAllItems(isHost = false) {
  initStorage();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
    const items = raw ? JSON.parse(raw) : [];

    if (isHost) {
      return items;
    }

    // PRIVACY ENFORCEMENT: Public views receive ONLY public safe data
    return items.map(item => ({
      id: item.id,
      title: item.title,
      type: item.type,
      category: item.category,
      location: item.location,
      locationDetail: item.locationDetail || '',
      date: item.date,
      timeFrame: item.timeFrame || 'Morning',
      publicDescription: item.publicDescription,
      imagePath: item.imagePath || '',
      custodyPoint: item.custodyPoint || 'Central Library Safety Desk',
      status: item.status,
      createdAt: item.createdAt,
      completedAt: item.completedAt || null
    }));
  } catch (e) {
    console.error('Error reading items from localStorage:', e);
    return [];
  }
}

/**
 * Get active items (excluding Returned / Done items)
 */
function getActiveItems(isHost = false) {
  const all = getAllItems(isHost);
  return all.filter(item => item.status !== 'Returned');
}

/**
 * Get completed items (Returned / Done items)
 */
function getCompletedItems(isHost = false) {
  const all = getAllItems(isHost);
  return all.filter(item => item.status === 'Returned');
}

/**
 * Get a single item by ID
 */
function getItemById(id, isHost = false) {
  const items = getAllItems(isHost);
  return items.find(item => item.id === id) || null;
}

/**
 * Save a new Found Item Report
 */
function addFoundItem(itemData) {
  initStorage();
  const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
  const items = raw ? JSON.parse(raw) : [];

  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const newItem = {
    id: `FD-${randomSuffix}`,
    title: (itemData.title || '').trim(),
    type: 'Found',
    category: itemData.category || 'other',
    location: (itemData.location || '').trim(),
    locationDetail: (itemData.locationDetail || '').trim(),
    date: itemData.date || new Date().toISOString().split('T')[0],
    timeFrame: itemData.timeFrame || 'Morning',
    publicDescription: (itemData.publicDescription || '').trim(),
    privateDetails: (itemData.privateDetails || '').trim() || 'No private markings noted.',
    imagePath: itemData.imagePath || '',
    custodyPoint: (itemData.custodyPoint || 'Central Library Safety Desk (Room 104)').trim(),
    finderName: (itemData.finderName || '').trim() || 'Anonymous Student',
    finderEmail: (itemData.finderEmail || '').trim(),
    finderPhone: (itemData.finderPhone || '').trim(),
    status: itemData.status || 'In Custody', // 'In Custody', 'Under Verification', 'Returned'
    createdAt: new Date().toISOString(),
    completedAt: null
  };

  items.unshift(newItem);
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));

  // Add audit log entry
  addAuditLog({
    targetType: 'Item',
    targetId: newItem.id,
    action: 'New Found Item Logged into Custody',
    fromStatus: 'None',
    toStatus: newItem.status,
    hostName: 'Desk Intake',
    note: `Reported by ${newItem.finderName} (${newItem.finderPhone || newItem.finderEmail || 'No contact'}). Item stored at: ${newItem.custodyPoint}.`
  });

  return newItem;
}

/**
 * Host Action: Update every field of a Found Item Report
 */
function updateFoundItem(itemId, updatedData) {
  initStorage();
  const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
  const items = raw ? JSON.parse(raw) : [];
  const index = items.findIndex(i => i.id === itemId);

  if (index === -1) {
    throw new Error('Found item record not found.');
  }

  const existing = items[index];
  const oldStatus = existing.status;
  const newStatus = updatedData.status || existing.status;

  const updatedItem = {
    ...existing,
    title: updatedData.title !== undefined ? updatedData.title.trim() : existing.title,
    category: updatedData.category !== undefined ? updatedData.category : existing.category,
    location: updatedData.location !== undefined ? updatedData.location.trim() : existing.location,
    locationDetail: updatedData.locationDetail !== undefined ? updatedData.locationDetail.trim() : existing.locationDetail,
    date: updatedData.date !== undefined ? updatedData.date : existing.date,
    timeFrame: updatedData.timeFrame !== undefined ? updatedData.timeFrame : existing.timeFrame,
    publicDescription: updatedData.publicDescription !== undefined ? updatedData.publicDescription.trim() : existing.publicDescription,
    privateDetails: updatedData.privateDetails !== undefined ? updatedData.privateDetails.trim() : existing.privateDetails,
    custodyPoint: updatedData.custodyPoint !== undefined ? updatedData.custodyPoint.trim() : existing.custodyPoint,
    finderName: updatedData.finderName !== undefined ? updatedData.finderName.trim() : existing.finderName,
    finderEmail: updatedData.finderEmail !== undefined ? updatedData.finderEmail.trim() : existing.finderEmail,
    finderPhone: updatedData.finderPhone !== undefined ? updatedData.finderPhone.trim() : existing.finderPhone,
    imagePath: updatedData.imagePath !== undefined ? updatedData.imagePath : existing.imagePath,
    status: newStatus,
    completedAt: newStatus === 'Returned' ? (existing.completedAt || new Date().toISOString()) : null
  };

  items[index] = updatedItem;
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));

  // If status changed to Returned, update any associated approved claims
  if (newStatus === 'Returned' && oldStatus !== 'Returned') {
    const rawClaims = localStorage.getItem(STORAGE_KEYS.CLAIMS);
    const claims = rawClaims ? JSON.parse(rawClaims) : [];
    let claimsUpdated = false;
    claims.forEach(c => {
      if (c.itemId === itemId && c.status === 'Approved') {
        c.status = 'Returned';
        c.completedAt = new Date().toISOString();
        claimsUpdated = true;
      }
    });
    if (claimsUpdated) {
      localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));
    }
  }

  addAuditLog({
    targetType: 'Item',
    targetId: itemId,
    action: oldStatus !== newStatus ? `Item status changed to ${newStatus}` : 'Item Record Edited by Host',
    fromStatus: oldStatus,
    toStatus: newStatus,
    hostName: 'Campus Host',
    note: updatedData.verificationNotes || 'Item fields updated in host dashboard.'
  });

  return updatedItem;
}

/**
 * Host Action: Delete a Found Item record
 */
function deleteItem(itemId) {
  initStorage();
  const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
  const items = raw ? JSON.parse(raw) : [];
  const index = items.findIndex(i => i.id === itemId);

  if (index === -1) {
    throw new Error('Item not found.');
  }

  const deleted = items.splice(index, 1)[0];
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));

  // If any claims are linked to this item, unlink them
  const rawClaims = localStorage.getItem(STORAGE_KEYS.CLAIMS);
  const claims = rawClaims ? JSON.parse(rawClaims) : [];
  let claimsChanged = false;
  claims.forEach(c => {
    if (c.itemId === itemId) {
      c.itemId = 'Unlinked (Deleted Item)';
      claimsChanged = true;
    }
  });
  if (claimsChanged) {
    localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));
  }

  addAuditLog({
    targetType: 'Item',
    targetId: itemId,
    action: 'Found Item Deleted',
    fromStatus: deleted.status,
    toStatus: 'Deleted',
    hostName: 'Campus Host',
    note: `Deleted item "${deleted.title}" (#${itemId}) from inventory.`
  });

  return true;
}

/**
 * Update an item's photo
 */
function updateItemPhoto(itemId, photoDataUrl) {
  return updateFoundItem(itemId, { imagePath: photoDataUrl });
}

/**
 * Get all claims (strictly accessible in Host View)
 */
function getAllClaims() {
  initStorage();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CLAIMS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Get active claims (excluding Returned / Done claims)
 */
function getActiveClaims() {
  const all = getAllClaims();
  return all.filter(c => c.status !== 'Returned');
}

/**
 * Get completed claims (Returned / Done claims)
 */
function getCompletedClaims() {
  const all = getAllClaims();
  return all.filter(c => c.status === 'Returned');
}

/**
 * Get a claim by ID
 */
function getClaimById(id) {
  const claims = getAllClaims();
  return claims.find(c => c.id === id) || null;
}

/**
 * Save a new Lost Item Claim
 */
function addLostClaim(claimData) {
  initStorage();
  const raw = localStorage.getItem(STORAGE_KEYS.CLAIMS);
  const claims = raw ? JSON.parse(raw) : [];

  const randomSuffix = Math.floor(100 + Math.random() * 900);
  const newClaim = {
    id: `CLM-${randomSuffix}`,
    itemId: claimData.itemId || 'General Inquiry',
    itemTitle: (claimData.itemTitle || 'Lost Item').trim(),
    category: claimData.category || 'other',
    claimantName: (claimData.claimantName || '').trim(),
    claimantEmail: (claimData.claimantEmail || '').trim(),
    claimantPhone: (claimData.claimantPhone || '').trim(),
    approxLossDate: claimData.approxLossDate || new Date().toISOString().split('T')[0],
    approxLossLocation: (claimData.approxLossLocation || 'Campus Grounds').trim(),
    publicSummary: (claimData.publicSummary || '').trim(),
    ownershipProof: (claimData.ownershipProof || '').trim(),
    status: claimData.status || 'Pending Verification',
    hostNotes: claimData.hostNotes || 'Awaiting host review against found records.',
    createdAt: new Date().toISOString(),
    verifiedAt: null,
    verifiedBy: null,
    completedAt: null
  };

  claims.unshift(newClaim);
  localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));

  // If this claim references a specific found item in custody, update item to 'Under Verification'
  if (claimData.itemId && claimData.itemId.startsWith('FD-')) {
    const rawItems = localStorage.getItem(STORAGE_KEYS.ITEMS);
    const items = rawItems ? JSON.parse(rawItems) : [];
    const targetItem = items.find(i => i.id === claimData.itemId);
    if (targetItem && targetItem.status === 'In Custody') {
      targetItem.status = 'Under Verification';
      localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
    }
  }

  addAuditLog({
    targetType: 'Claim',
    targetId: newClaim.id,
    action: 'New Ownership Claim Submitted',
    fromStatus: 'None',
    toStatus: newClaim.status,
    hostName: 'Student Submission',
    note: `Claimant: ${newClaim.claimantName} (${newClaim.claimantEmail}). Item: "${newClaim.itemTitle}".`
  });

  return newClaim;
}

/**
 * Host Action: Update every field of a Lost Item Claim
 */
function updateLostClaim(claimId, updatedData) {
  initStorage();
  const raw = localStorage.getItem(STORAGE_KEYS.CLAIMS);
  const claims = raw ? JSON.parse(raw) : [];
  const index = claims.findIndex(c => c.id === claimId);

  if (index === -1) {
    throw new Error('Claim record not found.');
  }

  const existing = claims[index];
  const oldStatus = existing.status;
  const newStatus = updatedData.status || existing.status;

  const updatedClaim = {
    ...existing,
    claimantName: updatedData.claimantName !== undefined ? updatedData.claimantName.trim() : existing.claimantName,
    claimantEmail: updatedData.claimantEmail !== undefined ? updatedData.claimantEmail.trim() : existing.claimantEmail,
    claimantPhone: updatedData.claimantPhone !== undefined ? updatedData.claimantPhone.trim() : existing.claimantPhone,
    itemTitle: updatedData.itemTitle !== undefined ? updatedData.itemTitle.trim() : existing.itemTitle,
    itemId: updatedData.itemId !== undefined ? updatedData.itemId : existing.itemId,
    category: updatedData.category !== undefined ? updatedData.category : existing.category,
    approxLossLocation: updatedData.approxLossLocation !== undefined ? updatedData.approxLossLocation.trim() : existing.approxLossLocation,
    approxLossDate: updatedData.approxLossDate !== undefined ? updatedData.approxLossDate : existing.approxLossDate,
    publicSummary: updatedData.publicSummary !== undefined ? updatedData.publicSummary.trim() : existing.publicSummary,
    ownershipProof: updatedData.ownershipProof !== undefined ? updatedData.ownershipProof.trim() : existing.ownershipProof,
    hostNotes: updatedData.hostNotes !== undefined ? updatedData.hostNotes.trim() : existing.hostNotes,
    status: newStatus,
    verifiedBy: updatedData.verifiedBy || existing.verifiedBy || 'Campus Host',
    verifiedAt: oldStatus !== newStatus ? new Date().toISOString() : existing.verifiedAt,
    completedAt: newStatus === 'Returned' ? (existing.completedAt || new Date().toISOString()) : null
  };

  claims[index] = updatedClaim;
  localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));

  // Synchronize item status if linked
  if (updatedClaim.itemId && updatedClaim.itemId.startsWith('FD-')) {
    const rawItems = localStorage.getItem(STORAGE_KEYS.ITEMS);
    const items = rawItems ? JSON.parse(rawItems) : [];
    const item = items.find(i => i.id === updatedClaim.itemId);
    if (item) {
      if (newStatus === 'Returned') {
        item.status = 'Returned';
        item.completedAt = new Date().toISOString();
      } else if (newStatus === 'Approved') {
        item.status = 'Under Verification';
      } else if (newStatus === 'Rejected') {
        const otherPending = claims.some(c => c.id !== claimId && c.itemId === item.id && (c.status === 'Pending Verification' || c.status === 'Approved'));
        if (!otherPending && item.status !== 'Returned') {
          item.status = 'In Custody';
        }
      }
      localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
    }
  }

  addAuditLog({
    targetType: 'Claim',
    targetId: claimId,
    action: oldStatus !== newStatus ? `Claim status updated to ${newStatus}` : 'Claim Record Edited by Host',
    fromStatus: oldStatus,
    toStatus: newStatus,
    hostName: updatedClaim.verifiedBy || 'Campus Host',
    note: updatedClaim.hostNotes || 'Claim details updated.'
  });

  return updatedClaim;
}

/**
 * Host Action: Delete a Lost Item Claim
 */
function deleteClaim(claimId) {
  initStorage();
  const raw = localStorage.getItem(STORAGE_KEYS.CLAIMS);
  const claims = raw ? JSON.parse(raw) : [];
  const index = claims.findIndex(c => c.id === claimId);

  if (index === -1) {
    throw new Error('Claim not found.');
  }

  const deleted = claims.splice(index, 1)[0];
  localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));

  addAuditLog({
    targetType: 'Claim',
    targetId: claimId,
    action: 'Claim Deleted',
    fromStatus: deleted.status,
    toStatus: 'Deleted',
    hostName: 'Campus Host',
    note: `Deleted claim #${claimId} submitted by ${deleted.claimantName}.`
  });

  return true;
}

/**
 * Host Action: Update Claim Status and record Host Verification Notes
 */
function updateClaimStatus(claimId, newStatus, hostNote, hostName = 'Campus Host') {
  return updateLostClaim(claimId, {
    status: newStatus,
    hostNotes: hostNote,
    verifiedBy: hostName
  });
}

/**
 * Host Action: Link a claim to a specific found item in inventory
 */
function linkClaimToItem(claimId, itemId) {
  initStorage();
  const rawClaims = localStorage.getItem(STORAGE_KEYS.CLAIMS);
  const claims = rawClaims ? JSON.parse(rawClaims) : [];
  const claim = claims.find(c => c.id === claimId);
  if (!claim) throw new Error('Claim not found');

  claim.itemId = itemId;
  const rawItems = localStorage.getItem(STORAGE_KEYS.ITEMS);
  const items = rawItems ? JSON.parse(rawItems) : [];
  const item = items.find(i => i.id === itemId);
  if (item) {
    claim.itemTitle = item.title;
  }
  localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));

  addAuditLog({
    targetType: 'Claim & Item',
    targetId: `${claimId} / ${itemId}`,
    action: 'Linked Claim to Found Item',
    fromStatus: 'Unlinked',
    toStatus: 'Linked',
    hostName: 'Campus Host',
    note: `Claim #${claimId} linked to item #${itemId} for comparison.`
  });
}

/**
 * Host Action: Mark item as physically Handed Over / Returned / Done to the verified student owner
 */
function markItemReturned(itemId, hostNote, hostName = 'Campus Host') {
  return updateFoundItem(itemId, {
    status: 'Returned',
    verificationNotes: hostNote || 'Physical item collected by verified student owner.'
  });
}

/**
 * Add an audit log entry
 */
function addAuditLog(entry) {
  initStorage();
  const raw = localStorage.getItem(STORAGE_KEYS.AUDIT);
  const logs = raw ? JSON.parse(raw) : [];

  const newLog = {
    id: `LOG-${Math.floor(100 + Math.random() * 900)}`,
    timestamp: new Date().toISOString(),
    targetType: entry.targetType || 'System',
    targetId: entry.targetId || 'N/A',
    action: entry.action || 'Status Change',
    fromStatus: entry.fromStatus || 'N/A',
    toStatus: entry.toStatus || 'N/A',
    hostName: entry.hostName || 'Campus Host',
    note: entry.note || ''
  };

  logs.unshift(newLog);
  if (logs.length > 100) logs.pop();
  localStorage.setItem(STORAGE_KEYS.AUDIT, JSON.stringify(logs));
  return newLog;
}

/**
 * Get all audit log entries
 */
function getAuditLogs() {
  initStorage();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUDIT);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Get case-specific audit history for a given item ID or claim ID
 */
function getCaseHistory(caseId) {
  if (!caseId) return [];
  const logs = getAuditLogs();
  const cleanId = String(caseId).trim().toUpperCase();
  return logs.filter(log => {
    const target = String(log.targetId).toUpperCase();
    return target.includes(cleanId);
  });
}

/**
 * Get role state ('student' or 'host')
 */
function getActiveRole() {
  initStorage();
  return localStorage.getItem(STORAGE_KEYS.ROLE) || 'student';
}

/**
 * Switch role state
 */
function setActiveRole(role) {
  if (role === 'host' || role === 'student') {
    localStorage.setItem(STORAGE_KEYS.ROLE, role);
  }
}

/**
 * Friendly category names
 */
const CATEGORY_NAMES = {
  electronics: 'Electronics & Gadgets',
  keys: 'Keys & Lanyards',
  cards: 'Student IDs & Cards',
  books: 'Books & Notebooks',
  wallets: 'Wallets & Bags',
  clothing: 'Clothing & Jackets',
  other: 'Other Campus Items'
};

function formatCategory(cat) {
  return CATEGORY_NAMES[cat] || cat || 'General Item';
}

/**
 * Friendly date formatters
 */
function formatSimpleDate(dateString) {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return dateString;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function formatRelativeTime(dateString) {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return '';
  const diffHours = Math.round((new Date() - d) / (1000 * 60 * 60));
  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours} hr${diffHours > 1 ? 's' : ''} ago`;
  const diffDays = Math.round(diffHours / 24);
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return formatSimpleDate(dateString);
}

// Ensure storage initialized on script parse
initStorage();
