const SHEET_ID = "1HEyu_O4Bdqj0RrLBcckp8aTSI_R_JLNR4RzMJivZEsA";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const isEvent = data.formType === "acara";
    const sheetName = isEvent ? "Pemesanan Acara" : "Pemesanan Online";
    const sh = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);

    if (sh.getLastRow() === 0) {
      sh.appendRow(isEvent
        ? ["Waktu Kirim", "Nama Lengkap", "Jenis Acara", "Tanggal Acara", "Jumlah Tamu", "Nomor WhatsApp"]
        : ["Waktu Kirim", "Nama Lengkap", "Pilihan Menu", "Jumlah", "Metode Pengambilan", "Nomor WhatsApp"]);
    }
    if (isEvent) {
      sh.appendRow([new Date(), data.nama, data.jenis, data.tanggal, data.tamu, data.whatsapp]);
    } else {
      sh.appendRow([new Date(), data.nama, data.menu, data.jumlah, data.metode, data.whatsapp]);
    }
    return jsonResponse({status:"success"});
  } catch (error) {
    return jsonResponse({status:"error", message:String(error)});
  }
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

function setupSheets() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const definitions = [
    ["Pemesanan Acara", ["Waktu Kirim", "Nama Lengkap", "Jenis Acara", "Tanggal Acara", "Jumlah Tamu", "Nomor WhatsApp"]],
    ["Pemesanan Online", ["Waktu Kirim", "Nama Lengkap", "Pilihan Menu", "Jumlah", "Metode Pengambilan", "Nomor WhatsApp"]]
  ];
  definitions.forEach(([name, headers]) => {
    const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
    // Jangan hapus data yang sudah ada jika setupSheets dijalankan ulang.
    if (sheet.getLastRow() === 0) sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  });
}