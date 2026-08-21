// ====== SOAL 1 ======
// ====== Bab 10: Object & Object Method ======
const santri1 = {
  nama: "Ahmad Fauzi",
  nis: "2026001",
  kelas: "Web Development",
  asalDaerah: "Yogyakarta",
  tanggalMasuk: "2025-07-15",
  saldoSyahriah: 150000,

  bayarSyariah(jumlah) {
    this.saldoSyahriah -= jumlah
    console.log(`[PEMBAYARAN] ${this.nama} membayar Rp${jumlah.toLocaleString('id-ID')}. Sisa tagihan: Rp${this.saldoSyahriah.toLocaleString('id-ID')}`);
  },

  tampilkanBiodata() {

    const keyKelas = "kelas";
    const namaKelas = this[keyKelas];

    console.log(`=== BIODATA SANTRI ===`);
    console.log(`NIS           : ${this.nis}`);
    console.log(`Nama          : ${this.nama}`);
    console.log(`Kelas         : ${namaKelas}`);
    console.log(`Asal Daerah   : ${this.asalDaerah}`);
    console.log(`Tanggal Masuk : ${this.tanggalMasuk}`);
    console.log(`Sisa Tagihan  : Rp${this.saldoSyahriah.toLocaleString('id-ID')}`);
    console.log(`----------------------`);
  }
};

const santri2 = {
  nama: "Muhammad Rizky",
  nis: "2026002",
  kelas: "Mobile Development",
  asalDaerah: "Bandung",
  tanggalMasuk: "2025-08-01",
  saldoSyahriah: 0,

  bayarSyariah(jumlah) {
    this.saldoSyahriah -= jumlah
    console.log(`[PEMBAYARAN] ${this.nama} membayar Rp${jumlah.toLocaleString('id-ID')}. Sisa tagihan: Rp${this.saldoSyahriah.toLocaleString('id-ID')}`);
  },

  tampilkanBiodata() {
    console.log(`=== BIODATA SANTRI ===`);
    console.log(`NIS           : ${this.nis}`);
    console.log(`Nama          : ${this.nama}`);
    console.log(`Kelas         : ${this.kelas}`);
    console.log(`Asal Daerah   : ${this.asalDaerah}`);
    console.log(`Tanggal Masuk : ${this.tanggalMasuk}`);
    console.log(`Sisa Tagihan  : Rp${this.saldoSyahriah.toLocaleString('id-ID')}`);
    console.log(`----------------------`);
  }
};

const santri3 = {
  nama: "Siti Nurhaliza",
  nis: "2026003",
  kelas: "UI/UX Design",
  asalDaerah: "Surabaya",
  tanggalMasuk: "2026-01-10",
  saldoSyahriah: 300000,

  bayarSyariah(jumlah) {
    this.saldoSyahriah -= jumlah
    console.log(`[PEMBAYARAN] ${this.nama} membayar Rp${jumlah.toLocaleString('id-ID')}. Sisa tagihan: Rp${this.saldoSyahriah.toLocaleString('id-ID')}`);
  },

  tampilkanBiodata() {
    console.log(`=== BIODATA SANTRI ===`);
    console.log(`NIS           : ${this.nis}`);
    console.log(`Nama          : ${this.nama}`);
    console.log(`Kelas         : ${this.kelas}`);
    console.log(`Asal Daerah   : ${this.asalDaerah}`);
    console.log(`Tanggal Masuk : ${this.tanggalMasuk}`);
    console.log(`Sisa Tagihan  : Rp${this.saldoSyahriah.toLocaleString('id-ID')}`);
    console.log(`----------------------`);
  }
};

const santri4 = {
  nama: "Omar Abdullah",
  nis: "2026004",
  kelas: "Web Development",
  asalDaerah: "Medan",
  tanggalMasuk: "2026-02-01",
  saldoSyahriah: 150000,

  bayarSyariah(jumlah) {
    this.saldoSyahriah -= jumlah
    console.log(`[PEMBAYARAN] ${this.nama} membayar Rp${jumlah.toLocaleString('id-ID')}. Sisa tagihan: Rp${this.saldoSyahriah.toLocaleString('id-ID')}`);
  },

  tampilkanBiodata() {
    console.log(`=== BIODATA SANTRI ===`);
    console.log(`NIS           : ${this.nis}`);
    console.log(`Nama          : ${this.nama}`);
    console.log(`Kelas         : ${this.kelas}`);
    console.log(`Asal Daerah   : ${this.asalDaerah}`);
    console.log(`Tanggal Masuk : ${this.tanggalMasuk}`);
    console.log(`Sisa Tagihan  : Rp${this.saldoSyahriah.toLocaleString('id-ID')}`);
    console.log(`----------------------`);
  }
};

// Menampilkan data ke console.log
console.log("=== PROTOTIPE DATA SANTRI (SANTRIHUB MINI) ===");
santri1.tampilkanBiodata();
santri2.tampilkanBiodata();
santri3.tampilkanBiodata();
santri4.tampilkanBiodata();


// ====== SOAL 2 ======
// ====== Bab 11: Iterable & Non-Iterable ======
// Memasukkan seluruh object santri ke dalam satu Array
const daftarSantri = [santri1, santri2, santri3, santri4];

console.log("=== BIODATA SELURUH SANTRI ===");

// Mengiterasi setiap element (santri) di dalam array daftarSantri
for (const santri of daftarSantri) {
  santri.tampilkanBiodata();
}

for (const key in santri1) {
    if (typeof santri1[key] !== "function") {
        console.log(`${key} : ${santri1[key]}`);
    }
}

//karena array itu ada urutan indexnya beda sama object yang isi key nya itu gak ada urutan indexnya

// ====== SOAL 3 ======
// ====== Bab 12: String & Number Built-in Function =====
function validasiInputSantri(dataMentah) {
    let namaTrimmed;
  if (dataMentah.nama) {
    namaTrimmed = dataMentah.nama.trim();
  } else {
    namaTrimmed = "";
  }

  const namaRapi = namaTrimmed
    .split(" ")
    .filter(kata => kata.length > 0)
    .map(kata => kata[0].toUpperCase() + kata.slice(1).toLowerCase())
    .join(" ");

    let emailRapi;
  if (dataMentah.email) {
    emailRapi = dataMentah.email.trim().toLowerCase();
  } else {
    emailRapi = "";
  }

  const nisNumber = parseInt(dataMentah.nis, 10);
  const saldoNumber = parseFloat(dataMentah.saldoSyahriah);

  let kelasRapi;
  if (dataMentah.kelas) {
    kelasRapi = dataMentah.kelas.trim();
  } else {
    kelasRapi = "";
  }

  return {
    nama: namaRapi,
    email: emailRapi,
    nis: nisNumber,
    saldoSyahriah: saldoNumber,
    kelas: kelasRapi
  };
}

const inputMentah = {
  nama: "   ahMAD    fAUZI  ",
  email: " AhMad.FauZi@GMAIL.com ",
  nis: "2026001",            // String
  saldoSyahriah: "150000.50", // String
  kelas: " Web Development "
};

const dataBersih = validasiInputSantri(inputMentah);

console.log("=== HASIL DATA SETELAH DIVALIDASI ===");
console.log(dataBersih);

console.log("\n=== CEK TIPE DATA ===");
console.log("Tipe Data NIS   :", typeof dataBersih.nis);            
console.log("Tipe Data Saldo :", typeof dataBersih.saldoSyahriah);

function formatRupiah(angka) {
    // Mengonversi input ke Number, jika invalid/kosong otomatis jadi 0
  const nilai = Number(angka) || 0;

  return `Rp ${nilai.toLocaleString('id-ID')}`;
}
console.log("==========================================");
console.log("CONTOH PENGUJIAN (TESTING)");
console.log("==========================================");

console.log(formatRupiah(350000));   // Output: Rp 350.000
console.log(formatRupiah(1500000));  // Output: Rp 1.500.000
console.log(formatRupiah("150000"));


function validasiNIS(nis) {
  const nisString = String(nis).trim();

  if (nisString.startsWith("2026")) {
    return true; // NIS valid
  } else {
    console.log(`[VALIDASI ERROR] NIS '${nisString}' tidak valid! Harus diawali tahun '2026'.`);
    return false; // NIS tidak valid
  }
} 

function validasiEmail(email) {
  const emailLower = String(email).trim().toLowerCase(); 

  const punyaAt = emailLower.includes("@");
  const domainResmi = emailLower.includes("gmail.com");

  if (punyaAt && domainResmi) {
    return true; // Email valid
  } else {
    console.log(`[VALIDASI ERROR] Email '${emailLower}' harus berisi '@' dan menggunakan domain 'gmail.com'.`);
    return false; // Email tidak valid
  }
}

console.log(validasiNIS("2026001")); // Output: true
console.log(validasiNIS("2025001")); // Output: false
console.log("=============================");
console.log(validasiEmail("ahmad.fauzi@gmail.com")); // Output: true
console.log(validasiEmail("ahmad.fauzi@yahoo.com"));


// ====== SOAL 4 ======
// ====== Bab 13: Scope, Hoisting, & Closure ======
function buatPresensi() {
    let jumlahHadir = 6 ;
    let jumlahAlpa  = 1 ;

    return {
    // Method untuk menambah jumlah kehadiran
    tambahHadir() {
      jumlahHadir++;
      console.log(`[PRESENSI] Kehadiran berhasil ditambahkan. Total Hadir: ${jumlahHadir}`);
    },

    // Method untuk menambah jumlah alpa/mangkir
    tambahAlpa() {
      jumlahAlpa++;
      console.log(`[PRESENSI] Alpa berhasil ditambahkan. Total Alpa: ${jumlahAlpa}`);
    },

    // Method untuk melihat rekap presensi tanpa mengubah data
    getRekap() {
      return {
        hadir: jumlahHadir,
        alpa: jumlahAlpa,
        totalPertemuan: jumlahHadir + jumlahAlpa
      };
    }
  }
}
console.log("===== PRESENSI SANTRI =====");
const presensiAhmad = buatPresensi();
presensiAhmad.tambahHadir();  
presensiAhmad.tambahAlpa();

console.log("\n=== REKAP PRESENSI ===");
console.log(presensiAhmad.getRekap());

console.log("\n=== UJI AKSES PRIVAT ===");
console.log("Akses langsung jumlahHadir :", presensiAhmad.jumlahHadir);  
console.log("Akses langsung jumlahAlpa  :", presensiAhmad.jumlahAlpa);

// konsepnya variable yang ada di dalam fungsi itu privat, tidak dapat di panggil langsung jika tidak di retrun(di panggil) di dalam fungsinya, tapi jika ada di retrun maka variable bisa di panggil di luar dan status variablenya menjadi publik


// ====== SOAL 5 ======
// ====== Bab 14: Date Object ======
// Fungsi Menghitung Lama Mondok (dalam Hari & Bulan)
function hitungLamaMondok(tanggalMasuk) {
  const hariIni = new Date();

  // Pengurangan dua Date Object menghasilkan selisih dalam milidetik (ms)
  const selisihMs = hariIni - tanggalMasuk;

  // Konversi milidetik ke hari: 1000ms * 60d * 60m * 24j = 86.400.000 ms/hari
  const totalHari = Math.floor(selisihMs / (1000 * 60 * 60 * 24));

  // Estimasi bulan (1 bulan ≈ 30 hari)
  const totalBulan = Math.floor(totalHari / 30);

  return {
    hari: totalHari,
    bulan: totalBulan
  };
}

// Mengubah bahasa tanggal jadi bahasa indo 
function formatTanggalIndo(tanggal) {
  const opsi = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  
  // Menggunakan toLocaleDateString dengan lokal 'id-ID'
  return tanggal.toLocaleDateString('id-ID', opsi);
}

const santriAhmad = {
  nama: "Ahmad Fauzi",
  nis: "2025001",
  // Format Date: new Date("YYYY-MM-DD")
  tanggalMasuk: new Date("2025-06-04") 
};

const lamaMondok = hitungLamaMondok(santriAhmad.tanggalMasuk);
const tanggalFormatted = formatTanggalIndo(santriAhmad.tanggalMasuk);

console.log("=== DETAIL LAMA MONDOK SANTRI ===");
console.log(`Nama Santri    : ${santriAhmad.nama}`);
console.log(`Tanggal Masuk  : ${tanggalFormatted}`); // Contoh: Rabu, 4 Juni 2025
console.log(`Lama Mondok    : ${lamaMondok.hari} hari (sekitar ${lamaMondok.bulan} bulan)`);

//==== SOAL 6 ====
// ===== Bab 15: Destructuring, Spread Operator, & Rest Parameter ======
const santriPutra = [
  { nama: "Ahmad Fauzi", kelas: "10A", saldoSyahriah: 150000 },
  { nama: "Budi Santoso", kelas: "10B", saldoSyahriah: 200000 }
];

const santriPutri = [
  { nama: "Siti Aminah", kelas: "10A", saldoSyahriah: 100000 },
  { nama: "Dewi Lestari", kelas: "10B", saldoSyahriah: 250000 }
];

// Menggabungkan dua array menjadi satu
 daftarSantri.push = [...santriPutra, ...santriPutri];

// Buat salinan data asli supaya aman
const salinanDaftarSantri = [...daftarSantri];

// Fungsi tambahSantriBaru
function tambahSantriBaru(dataDasar, ...infoTambahan) {
  const santriBaru = {
    ...dataDasar,            // Menggabungkan properti data dasar
    catatan: infoTambahan    // Menampung sisa argumen ekstra ke dalam Array
  };
  
  salinanDaftarSantri.push(santriBaru);
  return santriBaru;
}

function tampilkanRingkasan(santri) {
  const { nama, kelas, saldoSyahriah } = santri;
  
  console.log(`- Nama: ${nama} | Kelas: ${kelas} | Saldo: Rp${saldoSyahriah.toLocaleString('id-ID')}`);
}

console.log("=== DAFTAR SANTRI AWAL (RINGKASAN) ===");
// Menampilkan daftarSantri awal dengan object destructuring
daftarSantri.forEach(tampilkanRingkasan);

console.log("\n=== MENAMBAHKAN SANTRI BARU (REST PARAMETER) ===");
// Menambahkan santri baru dengan catatan tambahan 
tambahSantriBaru(
  { nama: "Eko Prasetyo", kelas: "11A", saldoSyahriah: 300000 },
  "Hobi: Kaligrafi",
  "Juara 1 Lomba Azan",
  "Catatan Wali: Sangat Rajin"
);

console.log("\n=== RINGKASAN SALINAN DATA TERBARU ===");
salinanDaftarSantri.forEach(tampilkanRingkasan);

console.log("\n=== PEMBUKTIAN DATA ASLI TIDAK BERUBAH ===");
console.log(`Jumlah Santri Asli (daftarSantri)    : ${daftarSantri.length} orang`);      // Tetap 4
console.log(`Jumlah Salinan (salinanDaftarSantri) : ${salinanDaftarSantri.length} orang`); // Menjadi 5