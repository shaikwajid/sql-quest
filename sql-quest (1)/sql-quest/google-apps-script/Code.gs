const ADMIN_EMAIL = 'Shaikwajid3625@gmail.com';

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
  }
  return sheet;
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);

  if (data.action === 'signup') {
    const sheet = getOrCreateSheet('Signups', ['Timestamp', 'Name', 'Character Name', 'Gender', 'Profile', 'Phone', 'Email']);
    sheet.appendRow([new Date(), data.name, data.charName, data.gender, data.profileTitle, data.phone, data.email]);

    const targetEmail = data.adminEmail || ADMIN_EMAIL;
    MailApp.sendEmail({
      to: targetEmail,
      subject: `New Account Created - ${data.name}`,
      body: `New account created in SQL Quest:\n\nName: ${data.name}\nCharacter: ${data.charName} (${data.gender}, ${data.profileTitle})\nPhone: ${data.phone}\nGmail/Email: ${data.email}`
    });
  }

  if (data.action === 'score') {
    const sheet = getOrCreateSheet('Leaderboard', ['Date', 'ID', 'Name', 'Avatar', 'Gender', 'Title', 'XP']);
    const rows = sheet.getDataRange().getValues();
    let updated = false;
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === String(data.date) && String(rows[i][1]) === String(data.id)) {
        sheet.getRange(i + 1, 3, 1, 5).setValues([[data.name, data.avatar, data.gender, data.title, data.xp]]);
        updated = true;
        break;
      }
    }
    if (!updated) {
      sheet.appendRow([data.date, data.id, data.name, data.avatar, data.gender, data.title, data.xp]);
    }
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const sheet = getOrCreateSheet('Leaderboard', ['Date', 'ID', 'Name', 'Avatar', 'Gender', 'Title', 'XP']);
  const rows = sheet.getDataRange().getValues();
  const entries = [];

  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === today) {
      entries.push({
        id: rows[i][1],
        name: rows[i][2],
        avatar: rows[i][3],
        gender: rows[i][4],
        title: rows[i][5],
        xp: Number(rows[i][6]) || 0
      });
    }
  }

  return ContentService.createTextOutput(JSON.stringify({ date: today, entries })).setMimeType(ContentService.MimeType.JSON);
}
