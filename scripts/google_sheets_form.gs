/**
 * ASPECT-AI Lab — Student Application Form Handler (Google Apps Script)
 *
 * Setup Instructions:
 * 1. Create a Google Sheet in your Google Drive (e.g., "ASPECT-AI Lab Student Applications").
 * 2. Open Extensions -> Apps Script.
 * 3. Replace any existing code in Code.gs with this script and save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 *    - Description: ASPECT-AI Lab Student Form
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web app URL (ends in /exec) and set `aspect_ai_form_endpoint` in `_config.yml`.
 */

const SHEET_NAME = 'Applications';
const MAX_CHAR_LENGTH = 150;
const MAX_ROLES = 2;
const MAX_REGISTRATIONS_PER_IP = 2;
const IP_WINDOW_HOURS = 24;

const ALLOWED_GENDERS = [
  'Female',
  'Male',
  'Non-binary',
  'Prefer not to say',
  'Self-describe'
];

const ALLOWED_LEVELS = ['Sophomore', 'Junior', 'Senior'];

const ALLOWED_ROLES = [
  'Educational Research',
  'Software Engineering',
  'Learning Analytics',
  'Recommendation Engine'
];

const ALLOWED_PROJECTS = [
  'Adaptive Learning Dashboard',
  'Privacy & Security Prototype',
  'Educational Analytics Platform',
  'Quizzes Feedback & Codebook',
  'Learning Resource Eval Tool',
  'Personalized Study Companion',
  'Open to Any Available Project'
];

const HEADERS = [
  'Timestamp',
  'Student ID',
  'Full Name',
  'Gender',
  'Level',
  'Preferred Roles',
  'Project',
  'Current Skills',
  'Expectation Skills',
  'Client IP'
];

function stripUnsafe_(value) {
  return String(value || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/vbscript\s*:/gi, '')
    .replace(/data\s*:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .replace(/[<>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeForSheet_(value) {
  const clean = stripUnsafe_(value);
  if (/^[=+\-@\t\r]/.test(clean)) {
    return "'" + clean;
  }
  return clean;
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setBackground('#9E1B32')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function isValidIp_(ip) {
  if (!ip) return false;
  const ipv4 = /^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
  const ipv6 = /^[0-9a-fA-F:]{3,39}$/;
  return ipv4.test(ip) || (ip.indexOf(':') !== -1 && ipv6.test(ip));
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return jsonResponse_({ ok: false, error: 'Server is busy. Please try again in a moment.' });
  }

  try {
    let data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (jsonErr) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    // Anti-bot honeypot field must remain empty
    if (stripUnsafe_(data.hp)) {
      return jsonResponse_({ ok: false, error: 'Submission rejected.' });
    }

    const studentId = stripUnsafe_(data.student_id);
    if (!/^\d{6}$/.test(studentId)) {
      return jsonResponse_({ ok: false, error: 'Please provide a valid 6-digit university Student ID.' });
    }

    const fullName = stripUnsafe_(data.full_name);
    if (!fullName || fullName.length < 2 || fullName.length > MAX_CHAR_LENGTH || !/^[A-Za-z\u00C0-\u024F'.,\-\s]+$/.test(fullName)) {
      return jsonResponse_({ ok: false, error: 'Full Name must use valid letters and be at most 150 characters.' });
    }

    const gender = stripUnsafe_(data.gender);
    if (ALLOWED_GENDERS.indexOf(gender) === -1) {
      return jsonResponse_({ ok: false, error: 'Please select a valid Gender option.' });
    }

    const level = stripUnsafe_(data.level);
    if (ALLOWED_LEVELS.indexOf(level) === -1) {
      return jsonResponse_({ ok: false, error: 'Academic Level must be Sophomore, Junior, or Senior.' });
    }

    const rawRoles = Array.isArray(data.roles)
      ? data.roles
      : String(data.roles || '').split(',');
    const roles = [];
    rawRoles.forEach(function(item) {
      const cleanRole = stripUnsafe_(item);
      if (cleanRole && ALLOWED_ROLES.indexOf(cleanRole) !== -1 && roles.indexOf(cleanRole) === -1) {
        roles.push(cleanRole);
      }
    });
    if (roles.length < 1 || roles.length > MAX_ROLES) {
      return jsonResponse_({ ok: false, error: 'Please select between 1 and 2 research roles.' });
    }

    const project = stripUnsafe_(data.project);
    if (ALLOWED_PROJECTS.indexOf(project) === -1) {
      return jsonResponse_({ ok: false, error: 'Please select a valid Project option.' });
    }

    const currentSkills = stripUnsafe_(data.current_skills);
    if (!currentSkills || currentSkills.length > MAX_CHAR_LENGTH) {
      return jsonResponse_({ ok: false, error: 'Current Skills is required and must be 150 characters or fewer.' });
    }

    const expectationSkills = stripUnsafe_(data.expectation_skills);
    if (!expectationSkills || expectationSkills.length > MAX_CHAR_LENGTH) {
      return jsonResponse_({ ok: false, error: 'Expectation Skills is required and must be 150 characters or fewer.' });
    }

    const rawIp = stripUnsafe_(data.client_ip);
    const clientIp = isValidIp_(rawIp) ? rawIp : 'Unavailable';

    const sheet = getOrCreateSheet_();
    const lastRow = sheet.getLastRow();
    const cutoffTime = Date.now() - IP_WINDOW_HOURS * 60 * 60 * 1000;
    let ipCount = 0;

    if (lastRow > 1) {
      const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
      for (let i = 0; i < rows.length; i++) {
        const existingTs = rows[i][0] instanceof Date ? rows[i][0].getTime() : 0;
        const existingId = String(rows[i][1] || '').replace(/^'/, '').trim();
        const existingIp = String(rows[i][9] || '').replace(/^'/, '').trim();

        if (existingId === studentId) {
          return jsonResponse_({
            ok: false,
            error: 'An application with this Student ID has already been recorded.'
          });
        }

        if (clientIp !== 'Unavailable' && existingIp === clientIp && existingTs >= cutoffTime) {
          ipCount++;
        }
      }
    }

    if (clientIp !== 'Unavailable' && ipCount >= MAX_REGISTRATIONS_PER_IP) {
      return jsonResponse_({
        ok: false,
        error: 'Registration limit reached for this IP address. Please contact the Lab Director if you need assistance.'
      });
    }

    sheet.appendRow([
      new Date(),
      sanitizeForSheet_(studentId),
      sanitizeForSheet_(fullName),
      sanitizeForSheet_(gender),
      sanitizeForSheet_(level),
      sanitizeForSheet_(roles.join(', ')),
      sanitizeForSheet_(project),
      sanitizeForSheet_(currentSkills),
      sanitizeForSheet_(expectationSkills),
      sanitizeForSheet_(clientIp)
    ]);

    return jsonResponse_({
      ok: true,
      message: 'Your application has been recorded.'
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: 'Unable to process submission right now.' });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return jsonResponse_({ ok: true, service: 'ASPECT-AI Lab Form Endpoint' });
}
