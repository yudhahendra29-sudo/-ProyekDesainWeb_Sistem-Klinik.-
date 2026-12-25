// Data awal pasien
var pasien = JSON.parse(localStorage.getItem("dataPasien")) || [
  {
    id: "P001",
    nik: "3374012304950001",
    nama: "Budi Santoso",
    tgl: "1995-04-23",
    jk: "L",
    alamat: "Jl. Melati No. 5",
    telp: "081299887766",
  },
  {
    id: "P002",
    nik: "3374025508980002",
    nama: "Siti Aminah",
    tgl: "1998-08-15",
    jk: "P",
    alamat: "Jl. Kenanga No. 12",
    telp: "085712345678",
  },
  {
    id: "P003",
    nik: "3374031210000003",
    nama: "Rudi Hartono",
    tgl: "2000-10-12",
    jk: "L",
    alamat: "Jl. Mawar No. 3",
    telp: "082198765432",
  },
];

// Tampilkan data ke tabel
function tampilPasien() {
  var tbody = document.querySelector("#tabelPasien tbody");
  if (!tbody) return;

  tbody.innerHTML = pasien
    .map(function (p, i) {
      return (
        "<tr>" +
        "<td>" +
        p.id +
        "</td><td>" +
        p.nik +
        "</td><td>" +
        p.nama +
        "</td>" +
        "<td>" +
        p.tgl +
        "</td><td>" +
        p.jk +
        "</td><td>" +
        p.alamat +
        "</td>" +
        "<td>" +
        p.telp +
        "</td>" +
        '<td><button class="btn btn-outline-danger btn-sm rounded-pill" onclick="hapusPasien(' +
        i +
        ')">Hapus</button></td>' +
        "</tr>"
      );
    })
    .join("");

  var total = document.getElementById("totalPasien");
  if (total) total.innerText = pasien.length + " Orang";
}

// Hapus pasien
function hapusPasien(i) {
  if (!confirm("Yakin hapus data ini?")) return;
  pasien.splice(i, 1);
  localStorage.setItem("dataPasien", JSON.stringify(pasien));
  tampilPasien();
}

// Cari nama pasien
function cariPasien() {
  var kata = document.getElementById("inputCari").value.toLowerCase();
  document.querySelectorAll("#tabelPasien tbody tr").forEach(function (tr) {
    tr.style.display = tr.innerText.toLowerCase().includes(kata) ? "" : "none";
  });
}

// Filter metode bayar
function filterBayar() {
  var metode = document.getElementById("pilihMetode").value;
  document.querySelectorAll("#tabelBayar tbody tr").forEach(function (tr) {
    tr.style.display =
      metode === "Semua" || tr.innerText.includes(metode) ? "" : "none";
  });
}

// Simpan pasien baru dari form pendaftaran
var form = document.getElementById("formPasien");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!this.checkValidity()) return this.classList.add("was-validated");

    pasien.push({
      id: "P" + String(pasien.length + 1).padStart(3, "0"),
      nik: nik.value.trim(),
      nama: nama.value.trim(),
      tgl: tgl.value,
      jk: jk.value,
      alamat: alamat.value.trim(),
      telp: telp.value.trim(),
    });

    localStorage.setItem("dataPasien", JSON.stringify(pasien));
    document.getElementById("pesanSukses").classList.remove("d-none");
    this.reset();
    this.classList.remove("was-validated");
  });
}

// Update total pasien di laporan.html
var elLaporan = document.getElementById("laporanTotalPasien");
if (elLaporan) elLaporan.innerText = pasien.length + " Orang";

tampilPasien();
