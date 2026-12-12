/**
 * Google Apps Script Web App connector for the Free Pipeline Audit form (/audit).
 * Target Spreadsheet: https://docs.google.com/spreadsheets/d/1QtkQajanyoPFS7Mhbp9XUaM66NRK7qxxDyiLJjw8QIE/edit?gid=0#gid=0
 *
 * Deployment steps:
 * 1. Open the spreadsheet above -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and click Save.
 * 3. Click Deploy -> New deployment -> Type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Authorize permissions and copy the Web app URL into .env.local as:
 *    GOOGLE_APPS_SCRIPT_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 */

var SPREADSHEET_ID = "1QtkQajanyoPFS7Mhbp9XUaM66NRK7qxxDyiLJjw8QIE";
var TARGET_GID = 0;

var HEADERS = [
  "Submitted At",
  "Submission ID",
  "Stage",
  "Full Name",
  "Work Email",
  "Company Name",
  "Company Website",
  "What Company Sells",
  "Ideal Customer",
  "Acquisition Channels",
  "Acquisition Challenges",
  "Monthly Marketing Budget",
  "Average Deal Size",
  "Monthly Website Traffic",
  "Monthly Qualified Leads",
  "Primary Pipeline Goal",
  "Enrichment Submitted At",
];

function getTargetSheet_() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId() === TARGET_GID) {
      return sheets[i];
    }
  }
  return sheets[0];
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#141418");
    headerRange.setFontColor("#F5E6BA");
    sheet.setFrozenRows(1);
  }
}

function findRowBySubmission_(sheet, submissionId, workEmail, companyName) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;

  var rows = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
  for (var i = rows.length - 1; i >= 0; i--) {
    var rowId = String(rows[i][1] || "").trim();
    if (submissionId && rowId === submissionId) {
      return i + 2;
    }
  }

  for (var j = rows.length - 1; j >= 0; j--) {
    var rowEmail = String(rows[j][4] || "").trim().toLowerCase();
    var rowCompany = String(rows[j][5] || "").trim().toLowerCase();
    if (
      workEmail &&
      rowEmail === workEmail.toLowerCase() &&
      (!companyName || rowCompany === companyName.toLowerCase())
    ) {
      return j + 2;
    }
  }

  return -1;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    var payload = JSON.parse(e.postData.contents || "{}");
    var sheet = getTargetSheet_();
    ensureHeaders_(sheet);

    var nowFormatted = Utilities.formatDate(
      new Date(),
      "Asia/Kolkata",
      "yyyy-MM-dd HH:mm:ss 'IST'"
    );

    if (payload.stage === "enrichment") {
      var targetRow = findRowBySubmission_(
        sheet,
        payload.submissionId,
        payload.workEmail,
        payload.companyName
      );

      var enrichedAt = payload.enrichedAt || nowFormatted;

      if (targetRow > 1) {
        sheet.getRange(targetRow, 3).setValue("Core + Enriched");
        sheet
          .getRange(targetRow, 12, 1, 6)
          .setValues([
            [
              payload.monthlyMarketingBudget || "Not specified",
              payload.averageDealSize || "Not specified",
              payload.monthlyWebsiteTraffic || "Not specified",
              payload.monthlyQualifiedLeads || "Not specified",
              payload.primaryPipelineGoal || "Not specified",
              enrichedAt,
            ],
          ]);
      } else {
        sheet.appendRow([
          enrichedAt,
          payload.submissionId || "",
          "Enrichment Only",
          payload.fullName || "",
          payload.workEmail || "",
          payload.companyName || "",
          "",
          "",
          "",
          "",
          "",
          payload.monthlyMarketingBudget || "Not specified",
          payload.averageDealSize || "Not specified",
          payload.monthlyWebsiteTraffic || "Not specified",
          payload.monthlyQualifiedLeads || "Not specified",
          payload.primaryPipelineGoal || "Not specified",
          enrichedAt,
        ]);
      }

      return ContentService.createTextOutput(
        JSON.stringify({ success: true, stage: "enrichment" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var submittedAt = payload.submittedAt || nowFormatted;
    sheet.appendRow([
      submittedAt,
      payload.submissionId || "",
      "Core Audit",
      payload.fullName || "",
      payload.workEmail || "",
      payload.companyName || "",
      payload.companyWebsite || "",
      payload.whatCompanySells || "",
      payload.idealCustomer || "",
      payload.acquisitionChannels || "None specified",
      payload.acquisitionChallenges || "",
      "",
      "",
      "",
      "",
      "",
      "",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ success: true, stage: "core" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({
        success: false,
        error: err && err.message ? err.message : String(err),
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
