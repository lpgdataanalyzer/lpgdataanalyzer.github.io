// The only file to edit by hand when addresses change (Release.cmd updates version and downloadUrl).
// The program has the same values in LPGDbAnalyzer/Services/AppLinks.cs; tests/LPG.Tests/WebsiteTests checks they agree.
// Empty values hide the matching buttons.
window.LPGDA = {
  version: "0.1.0",
  // Set by Release.cmd, e.g. "https://github.com/lpgdataanalyzer/lpgdataanalyzer.github.io/releases/latest/download/LPGDataAnalyzer-0.1.0-x64.msi"
  downloadUrl: "https://github.com/lpgdataanalyzer/lpgdataanalyzer.github.io/releases/latest/download/LPGDataAnalyzer-0.1.0-x64.msi",
  // Donation page, e.g. "https://ko-fi.com/yourname"
  donateUrl: "",
  // Bank transfer (SEPA, euro); an empty IBAN hides the bank details.
  recipient: "VESELIN VENTSISLAVOV IVANOV (ВЕСЕЛИН ВЕНЦИСЛАВОВ ИВАНОВ)",
  iban: "BG31 TBIB 9310 4076 2204 01",
  bic: "TBIBBGSFXXX",
  bank: "TBI Bank EAD",
  email: "lpgdataanalyzer@gmail.com",
};
