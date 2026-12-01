/**
 * Campus Lost & Found - Common UI Utilities
 * Handcrafted Vanilla JavaScript helper functions.
 * Designed so a college student can easily explain them during a project demo.
 */

// Toast notification manager
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const typeLabels = {
    success: 'Success',
    error: 'Error',
    warning: 'Notice',
    info: 'Info'
  };
  const label = typeLabels[type] || 'Info';

  toast.innerHTML = `
    <span class="toast-tag">${label}:</span>
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.2s ease';
    setTimeout(() => toast.remove(), 200);
  }, 3200);
}

// User state stored in localStorage
function getStoredUser() {
  try {
    const raw = localStorage.getItem('clf_user');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function setStoredUser(user) {
  if (user) {
    localStorage.setItem('clf_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('clf_user');
  }
}

// Role switcher helper for student vs host demo
function updateRoleUI() {
  const currentRole = getActiveRole();
  const banner = document.getElementById('roleBadgeCurrent');
  if (banner) {
    banner.textContent = currentRole === 'host' ? 'Campus Host' : 'Student';
  }

  const btnStudent = document.getElementById('roleBtnStudent');
  const btnHost = document.getElementById('roleBtnHost');
  if (btnStudent && btnHost) {
    if (currentRole === 'host') {
      btnHost.classList.add('active');
      btnStudent.classList.remove('active');
    } else {
      btnStudent.classList.add('active');
      btnHost.classList.remove('active');
    }
  }

  // Show host-only indicators if in host mode
  const hostIndicators = document.querySelectorAll('.host-only-indicator');
  hostIndicators.forEach(el => {
    el.style.display = currentRole === 'host' ? 'inline-flex' : 'none';
  });

  // Update nav-auth-btn if user is logged in
  const currentUser = getStoredUser();
  const authBtns = document.querySelectorAll('.nav-auth-btn');
  authBtns.forEach(btn => {
    if (currentUser && currentUser.name) {
      btn.textContent = `Profile (${currentUser.name.split(' ')[0]})`;
      btn.href = 'profile.html';
      btn.title = `Signed in as ${currentUser.name}`;
    } else {
      btn.textContent = 'Login';
      btn.href = 'login.html';
      btn.title = 'Sign In to Campus Lost & Found';
    }
  });
}

function switchDemoRole(role) {
  setActiveRole(role);
  updateRoleUI();
  showToast(`Switched view to ${role === 'host' ? 'Campus Host' : 'Student'} mode`, 'info');
  setTimeout(() => {
    window.location.reload();
  }, 250);
}

// Global modal helpers
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

// Close modal when clicking outside on the backdrop
document.addEventListener('click', (e) => {
  if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
    e.target.classList.remove('open');
  }
});

// Close modal when Escape key is pressed
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const openModals = document.querySelectorAll('.modal-backdrop.open');
    openModals.forEach(m => m.classList.remove('open'));
  }
});

/**
 * Convert and compress an image file into a compact base64 Data URL
 * so it can be previewed immediately and stored safely in localStorage
 * without exhausting browser storage limits.
 */
function readImageFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve('');

    // Check basic type
    if (!file.type.startsWith('image/')) {
      return reject(new Error('Selected file is not an image.'));
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Downscale large camera photos so they stay compact (~40KB-80KB) in localStorage
        const maxDim = 800;
        let width = img.width;
        let height = img.height;

        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        // Convert to lightweight JPEG data URL
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        resolve(dataUrl);
      };

      img.onerror = () => {
        // Fallback to raw data url if canvas decode fails
        resolve(e.target.result);
      };

      img.src = e.target.result;
    };

    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Render a simple modal to view status update history for any item or claim ID
 */
function showCaseHistoryModal(caseId, caseTitle = '') {
  const logs = getCaseHistory(caseId);
  let modal = document.getElementById('caseHistoryGlobalModal');

  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'caseHistoryGlobalModal';
    modal.className = 'modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="modal-content" style="max-width: 580px;">
        <div class="modal-header">
          <div>
            <h3 id="caseHistoryModalTitle" style="font-size: 17px;">Case Update History</h3>
            <span style="font-size: 12px; color: var(--text-light);">Timeline of status changes and host notes</span>
          </div>
          <button class="close-modal-btn" onclick="closeModal('caseHistoryGlobalModal')" type="button" aria-label="Close">&times;</button>
        </div>
        <div id="caseHistoryTimelineContent" class="timeline" style="max-height: 380px; overflow-y: auto;">
          <!-- Timeline items -->
        </div>
        <div style="display: flex; justify-content: flex-end; margin-top: 16px;">
          <button type="button" class="btn btn-outline btn-sm" onclick="closeModal('caseHistoryGlobalModal')">Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const titleEl = document.getElementById('caseHistoryModalTitle');
  if (titleEl) {
    titleEl.textContent = `Case History: #${caseId} ${caseTitle ? '— ' + caseTitle : ''}`;
  }

  const contentEl = document.getElementById('caseHistoryTimelineContent');
  if (contentEl) {
    if (logs.length === 0) {
      contentEl.innerHTML = `
        <div style="padding: 20px; text-align: center; color: var(--text-muted); font-size: 13px;">
          No history recorded for #${caseId} yet.
        </div>
      `;
    } else {
      contentEl.innerHTML = logs.map(log => `
        <div class="timeline-item">
          <div class="timeline-time">
            ${formatSimpleDate(log.timestamp)}<br/>
            ${new Date(log.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </div>
          <div class="timeline-body">
            <div>
              <strong>${log.action}</strong>
              <span style="font-size: 11px; color: var(--text-light); margin-left: 4px;">by ${log.hostName}</span>
            </div>
            <p style="margin-top: 3px; font-size: 13px; color: var(--text-muted);">${log.note || 'No notes added.'}</p>
          </div>
        </div>
      `).join('');
    }
  }

  openModal('caseHistoryGlobalModal');
}

// Initialize role UI on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  updateRoleUI();
});
