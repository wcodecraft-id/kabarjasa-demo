const STORAGE_KEY = "kabarjasa_demo_pesanan_v1";
const DRAFT_STORAGE_KEY = "kabarjasa_demo_draft_v1";
const NOMOR_WA_DEMO = "6280000000000";
const modalUpdate = new bootstrap.Modal(document.getElementById("modalUpdate"));
let semuaData = [];
let draftAktifKode = "";

const imgKosong = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23E3ECE7' width='100' height='100'/%3E%3C/svg%3E";

const LABEL_KATEGORI = {
  SRV: "Servis & Bengkel",
  LND: "Laundry & Cuci Sepatu",
  JHT: "Jahit & Konveksi",
  PRT: "Studio & Percetakan"
};

function buatDataAwalDemo() {
  const sekarang = Date.now();
  return [
    {
      kode_nota: "PRT-101",
      kategori_usaha: "PRT",
      nama_kategori: LABEL_KATEGORI.PRT,
      nama_pelanggan: "Pelanggan Demo",
      no_wa: NOMOR_WA_DEMO,
      nama_barang: "Cetak Brosur A5 (500 lembar)",
      status: "Diproses",
      catatan_teknisi: "Sedang proses cetak dan potong rapi (simulasi demo).",
      foto_before: "",
      foto_proses: "",
      foto_after: "",
      waktu_buat: sekarang - 3600000
    },
    {
      kode_nota: "SRV-102",
      kategori_usaha: "SRV",
      nama_kategori: LABEL_KATEGORI.SRV,
      nama_pelanggan: "Pelanggan Demo",
      no_wa: NOMOR_WA_DEMO,
      nama_barang: "Servis Laptop — Bersih Kipas & Pasta",
      status: "Siap Diambil",
      catatan_teknisi: "Sudah selesai dites dan siap diambil di kasir.",
      foto_before: "",
      foto_proses: "",
      foto_after: "",
      waktu_buat: sekarang - 7200000
    },
    {
      kode_nota: "LND-103",
      kategori_usaha: "LND",
      nama_kategori: LABEL_KATEGORI.LND,
      nama_pelanggan: "Pelanggan Demo",
      no_wa: NOMOR_WA_DEMO,
      nama_barang: "Cuci Sepatu Suede & Tas",
      status: "Diproses",
      catatan_teknisi: "Tahap pengeringan terkontrol (simulasi demo).",
      foto_before: "",
      foto_proses: "",
      foto_after: "",
      waktu_buat: sekarang - 5400000
    },
    {
      kode_nota: "JHT-104",
      kategori_usaha: "JHT",
      nama_kategori: LABEL_KATEGORI.JHT,
      nama_pelanggan: "Pelanggan Demo",
      no_wa: NOMOR_WA_DEMO,
      nama_barang: "Permak Celana & Sablon Custom",
      status: "Diterima",
      catatan_teknisi: "Antrean jahit masuk (simulasi demo).",
      foto_before: "",
      foto_proses: "",
      foto_after: "",
      waktu_buat: sekarang - 6300000
    }
  ];
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function muatStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const awal = buatDataAwalDemo();
      simpanStorage(awal);
      return [...awal];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      const awal = buatDataAwalDemo();
      simpanStorage(awal);
      return [...awal];
    }
    return parsed.sort((a, b) => (b.waktu_buat || 0) - (a.waktu_buat || 0));
  } catch (err) {
    console.warn("Gagal membaca localStorage, memakai data awal:", err);
    return buatDataAwalDemo();
  }
}

function simpanStorage(listData) {
  const terurut = [...listData].sort((a, b) => (b.waktu_buat || 0) - (a.waktu_buat || 0));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(terurut));
  } catch (err) {
    throw new Error("Penyimpanan browser penuh (coba gunakan foto yang lebih kecil).");
  }
}

function muatDraftStorage() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function simpanDraftStorage(listDraft) {
  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(listDraft));
  } catch (_) {}
}

function hapusDraftByKode(kodeDraft) {
  if (!kodeDraft) return;
  const sisa = muatDraftStorage().filter((d) => d.kode_draft !== kodeDraft);
  simpanDraftStorage(sisa);
  if (draftAktifKode === kodeDraft) {
    draftAktifKode = "";
    document.getElementById("infoDraftAktif")?.classList.add("d-none");
  }
  renderDraftDemo();
}

function isiFormDariDraft(draft) {
  if (!draft) return;
  draftAktifKode = draft.kode_draft || "";

  const selectKat = document.getElementById("kategoriUsaha");
  if (selectKat && LABEL_KATEGORI[draft.prefix_nota]) {
    selectKat.value = draft.prefix_nota;
  }

  const inputNama = document.getElementById("namaPelanggan");
  if (inputNama) inputNama.value = draft.nama_pelanggan || "";

  const inputWa = document.getElementById("noWa");
  if (inputWa) inputWa.value = formatNoWa(draft.no_wa) || draft.no_wa || "";

  const inputBarang = document.getElementById("namaBarang");
  if (inputBarang) inputBarang.value = draft.layanan || "";

  const infoEl = document.getElementById("infoDraftAktif");
  if (infoEl) {
    infoEl.textContent = `Form terisi dari ${draft.kode_draft} (${draft.kategori_utama} — ${draft.layanan}). Cek foto/catatan lalu klik Simpan Pesanan.`;
    infoEl.classList.remove("d-none");
  }

  renderDraftDemo();
  document.getElementById("formTambah")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function renderDraftDemo() {
  const container = document.getElementById("daftarDraftDemo");
  if (!container) return;

  const daftarDraft = muatDraftStorage();
  if (daftarDraft.length === 0) {
    container.innerHTML = `<div class="text-muted small py-2">Belum ada draf permintaan dari beranda.</div>`;
    return;
  }

  container.innerHTML = daftarDraft
    .map((draft) => {
      const aktif = draft.kode_draft === draftAktifKode ? "border-success bg-light" : "";
      return `
        <div class="border rounded-3 p-2 p-md-3 mb-2 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 ${aktif}">
          <div class="small">
            <span class="fw-bold">${escapeHtml(draft.kode_draft)}</span>
            <span class="badge bg-secondary ms-1">${escapeHtml(draft.kategori_utama)}</span>
            <div class="text-muted">
              ${escapeHtml(draft.layanan)} • <strong>${escapeHtml(draft.nama_pelanggan)}</strong> • WA: ${escapeHtml(draft.no_wa)}
            </div>
          </div>
          <div class="d-flex gap-2">
            <button type="button" class="btn btn-sage btn-sm text-nowrap btn-pakai-draft" data-kode="${escapeHtml(draft.kode_draft)}">Isi ke Form</button>
            <button type="button" class="btn btn-outline-danger btn-sm text-nowrap btn-tolak-draft" data-kode="${escapeHtml(draft.kode_draft)}">Hapus</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function sinkronTampilan() {
  semuaData = muatStorage();
  const kata = (document.getElementById("cariNama")?.value || "").toLowerCase();
  const hasilFilter = kata
    ? semuaData.filter((d) => {
        const nama = (d.nama_pelanggan || "").toLowerCase();
        const kode = (d.kode_nota || "").toLowerCase();
        const kat = deteksiKategori(d).toLowerCase();
        return nama.includes(kata) || kode.includes(kata) || kat.includes(kata);
      })
    : semuaData;
  renderDaftar(hasilFilter);
  renderDraftDemo();
}

function prosesFotoRingan(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxW = 500;
        const scale = img.width > maxW ? maxW / img.width : 1;
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.6));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function buatKodeNotaUnik(prefix) {
  const bersih = (prefix || "SRV").toUpperCase().replace(/[^A-Z]/g, "") || "SRV";
  let kode = "";
  let percobaan = 0;
  do {
    const angka = Math.floor(100 + Math.random() * 900);
    kode = `${bersih}-${angka}`;
    percobaan++;
  } while (semuaData.some((d) => d.kode_nota === kode) && percobaan < 20);
  return kode;
}

function deteksiKategori(item) {
  if (item.nama_kategori) return item.nama_kategori;
  const kode = String(item.kode_nota || "").toUpperCase();
  if (kode.startsWith("LND-")) return LABEL_KATEGORI.LND;
  if (kode.startsWith("JHT-")) return LABEL_KATEGORI.JHT;
  if (kode.startsWith("PRT-")) return LABEL_KATEGORI.PRT;
  return LABEL_KATEGORI.SRV;
}

document.getElementById("daftarDraftDemo")?.addEventListener("click", (e) => {
  const btnPakai = e.target.closest(".btn-pakai-draft");
  if (btnPakai) {
    const kode = btnPakai.getAttribute("data-kode");
    const draft = muatDraftStorage().find((d) => d.kode_draft === kode);
    isiFormDariDraft(draft);
    return;
  }

  const btnTolak = e.target.closest(".btn-tolak-draft");
  if (btnTolak) {
    const kode = btnTolak.getAttribute("data-kode");
    if (confirm(`Hapus draf ${kode} dari antrean?`)) {
      hapusDraftByKode(kode);
    }
  }
});

document.getElementById("formTambah").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("btnSimpanBaru");
  btn.disabled = true;
  btn.textContent = "Menyimpan...";

  try {
    const selectKat = document.getElementById("kategoriUsaha");
    const kategori = selectKat ? selectKat.value : "SRV";
    const kodeNota = buatKodeNotaUnik(kategori);
    const inputFile = document.getElementById("fileBefore");
    const file = inputFile && inputFile.files.length > 0 ? inputFile.files.item(0) : null;
    let base64Before = "";
    if (file) base64Before = await prosesFotoRingan(file);

    const noWaValid = formatNoWa(document.getElementById("noWa").value);
    if (!noWaValid) {
      alert("Nomor WhatsApp tidak valid. Gunakan format 08... atau 628... (10–15 digit).");
      btn.disabled = false;
      btn.textContent = "Simpan Pesanan";
      return;
    }

    const pesananBaru = {
      kode_nota: kodeNota,
      kategori_usaha: kategori,
      nama_kategori: LABEL_KATEGORI[kategori] || LABEL_KATEGORI.SRV,
      nama_pelanggan: document.getElementById("namaPelanggan").value.trim() || "Pelanggan Demo",
      no_wa: noWaValid,
      nama_barang: document.getElementById("namaBarang").value.trim(),
      status: "Diterima",
      catatan_teknisi: "Pesanan telah diterima dan masuk antrean.",
      foto_before: base64Before,
      foto_proses: "",
      foto_after: "",
      waktu_buat: Date.now()
    };

    const daftarTerbaru = muatStorage().filter((d) => d.kode_nota !== kodeNota);
    daftarTerbaru.push(pesananBaru);
    simpanStorage(daftarTerbaru);

    if (draftAktifKode) {
      hapusDraftByKode(draftAktifKode);
    }

    sinkronTampilan();
    document.getElementById("formTambah").reset();
    alert("Pesanan berhasil disimpan dengan Kode Nota: " + kodeNota);
  } catch (err) {
    alert("Gagal menyimpan: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "Simpan Pesanan";
  }
});

function formatNoWa(no) {
  if (!no) return "";
  let bersih = String(no).replace(/\D/g, "");
  if (bersih.startsWith("0")) {
    bersih = "62" + bersih.slice(1);
  } else if (bersih.startsWith("8")) {
    bersih = "62" + bersih;
  }
  if (!bersih.startsWith("628") || bersih.length < 10 || bersih.length > 15) {
    return "";
  }
  return bersih;
}

function buatLinkWa(item) {
  const noWaTujuan = formatNoWa(item.no_wa) || NOMOR_WA_DEMO;
  const labelKategori = deteksiKategori(item);
  const catatan = item.catatan_teknisi ? `\nCatatan: _${item.catatan_teknisi}_` : "";
  const linkCek = window.location.href.replace("admin.html", "cek.html") + "?nota=" + encodeURIComponent(item.kode_nota);
  const pesanWa = encodeURIComponent(
    `*[DEMO] KabarJasa — Update Progres Pesanan*\n\n` +
    `Halo Kak *${item.nama_pelanggan}*,\n` +
    `• *Kode Nota:* ${item.kode_nota}\n` +
    `• *Layanan:* ${labelKategori}\n` +
    `• *Barang/Jasa:* ${item.nama_barang}\n` +
    `• *Status Saat Ini:* *${item.status}*` +
    `${catatan}\n\n` +
    `Pantau bukti foto & detail progresnya di sini:\n${linkCek}`
  );
  return `https://wa.me/${noWaTujuan}?text=${pesanWa}`;
}

function renderDaftar(dataList) {
  const container = document.getElementById("daftarPesanan");
  if (dataList.length === 0) {
    container.innerHTML = `<div class="text-center text-muted py-4">Belum ada data pesanan.</div>`;
    return;
  }

  container.innerHTML = dataList
    .map((item) => {
      const badgeColor =
        item.status === "Siap Diambil"
          ? "bg-success"
          : item.status === "Diproses"
          ? "bg-warning text-dark"
          : "bg-secondary";
      const thumb = item.foto_after || item.foto_proses || item.foto_before || imgKosong;
      const labelKategori = deteksiKategori(item);

      return `
        <div class="row-item p-3 d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-between gap-3">
          <div class="d-flex align-items-center gap-3">
            <img src="${thumb}" class="thumb-img" alt="Foto">
            <div class="overflow-hidden">
              <div class="d-flex align-items-center gap-2 flex-wrap">
                <span class="fw-bold">${escapeHtml(item.kode_nota)} — ${escapeHtml(item.nama_pelanggan)}</span>
                <span class="badge ${badgeColor}">${escapeHtml(item.status)}</span>
              </div>
              <span class="small text-muted d-block text-truncate">${escapeHtml(labelKategori)} • ${escapeHtml(item.nama_barang)}</span>
            </div>
          </div>
          <div class="d-flex gap-2">
            <button type="button" class="btn btn-outline-success btn-sm w-100 text-nowrap btn-wa" data-id="${escapeHtml(item.kode_nota)}">Kirim WA</button>
            <button type="button" class="btn btn-outline-dark btn-sm w-100 text-nowrap btn-edit" data-id="${escapeHtml(item.kode_nota)}">Update Detail</button>
            <button type="button" class="btn btn-outline-danger btn-sm w-100 text-nowrap btn-hapus" data-id="${escapeHtml(item.kode_nota)}" data-nama="${escapeHtml(item.nama_pelanggan)}">Hapus</button>
          </div>
        </div>
      `;
    })
    .join("");
}

document.getElementById("daftarPesanan").addEventListener("click", async (e) => {
  const btnWa = e.target.closest(".btn-wa");
  if (btnWa) {
    const item = semuaData.find((d) => d.kode_nota === btnWa.getAttribute("data-id"));
    if (!item) return;
    const noWaBersih = formatNoWa(item.no_wa);
    if (!noWaBersih) {
      alert("Nomor WhatsApp pelanggan belum valid.");
      return;
    }
    window.open(buatLinkWa(item), "_blank", "noopener,noreferrer");
    return;
  }

  const btnEdit = e.target.closest(".btn-edit");
  if (btnEdit) {
    const item = semuaData.find((d) => d.kode_nota === btnEdit.getAttribute("data-id"));
    if (!item) return;
    document.getElementById("editNotaId").value = item.kode_nota;
    document.getElementById("modalNotaTitle").textContent = item.kode_nota;
    document.getElementById("modalFotoBefore").src = item.foto_before || imgKosong;
    document.getElementById("modalFotoProses").src = item.foto_proses || imgKosong;
    document.getElementById("modalFotoAfter").src = item.foto_after || imgKosong;
    document.getElementById("editStatus").value = item.status;
    document.getElementById("editCatatan").value = item.catatan_teknisi || "";
    document.getElementById("fileProses").value = "";
    document.getElementById("fileAfter").value = "";
    modalUpdate.show();
    return;
  }

  const btnHapus = e.target.closest(".btn-hapus");
  if (btnHapus) {
    const kode = btnHapus.getAttribute("data-id");
    const nama = btnHapus.getAttribute("data-nama");
    if (confirm(`Yakin ingin menghapus data pesanan ${kode} (${nama}) dari demo lokal?`)) {
      btnHapus.disabled = true;
      btnHapus.textContent = "Menghapus...";
      try {
        const sisa = muatStorage().filter((d) => d.kode_nota !== kode);
        simpanStorage(sisa);
        sinkronTampilan();
      } catch (err) {
        alert("Gagal menghapus data: " + err.message);
        btnHapus.disabled = false;
        btnHapus.textContent = "Hapus";
      }
    }
  }
});

document.getElementById("btnSimpanUpdate").addEventListener("click", async () => {
  const btn = document.getElementById("btnSimpanUpdate");
  btn.disabled = true;
  btn.textContent = "Menyimpan...";
  const kode = document.getElementById("editNotaId").value;

  try {
    const daftarSaatIni = muatStorage();
    const idx = daftarSaatIni.findIndex((d) => d.kode_nota === kode);
    if (idx === -1) throw new Error("Data pesanan tidak ditemukan.");

    const itemLama = daftarSaatIni[idx];
    const updateData = {
      ...itemLama,
      status: document.getElementById("editStatus").value,
      catatan_teknisi: document.getElementById("editCatatan").value
    };

    const inProses = document.getElementById("fileProses");
    if (inProses && inProses.files.length > 0) {
      updateData.foto_proses = await prosesFotoRingan(inProses.files.item(0));
    }

    const inAfter = document.getElementById("fileAfter");
    if (inAfter && inAfter.files.length > 0) {
      updateData.foto_after = await prosesFotoRingan(inAfter.files.item(0));
    }

    daftarSaatIni[idx] = updateData;
    simpanStorage(daftarSaatIni);
    sinkronTampilan();
    modalUpdate.hide();
  } catch (err) {
    alert("Gagal memperbarui: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "Simpan Perubahan";
  }
});

document.getElementById("cariNama").addEventListener("input", () => {
  sinkronTampilan();
});

document.getElementById("btnResetDemo")?.addEventListener("click", () => {
  if (confirm("Kembalikan data demo ke kondisi awal?")) {
    draftAktifKode = "";
    document.getElementById("infoDraftAktif")?.classList.add("d-none");
    simpanStorage(buatDataAwalDemo());
    sinkronTampilan();
  }
});

// Muat data awal & cek parameter ?draft= jika ada
sinkronTampilan();

const paramsAdmin = new URLSearchParams(window.location.search);
const kodeDraftUrl = (paramsAdmin.get("draft") || "").trim().toUpperCase();
if (kodeDraftUrl) {
  const draftCocok = muatDraftStorage().find(
    (d) => String(d.kode_draft || "").toUpperCase() === kodeDraftUrl
  );
  if (draftCocok) isiFormDariDraft(draftCocok);
}
