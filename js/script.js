/* ================================
   JAVASCRIPT LANJUTAN — SILA
   DOM, Event Handling, CRUD, localStorage
   ================================ */

// ════════════════════════════════
// DATA LAYER (localStorage)
// localStorage adalah penyimpanan data di browser
// Data tidak hilang meskipun: halaman di-refresh, browser ditutup
// yang bertahan meskipun halaman ditutup/refresh.
// Data disimpan sebagai string JSON.
// Alur: Array → JSON → localStorage
// ════════════════════════════════

// M13 MASUK UJIAN 1. Membaca data dari local storage dan mengkonversi dari JSON ke Array
function getData() {
   const raw = localStorage.getItem('sila_data');
   // jika datanya ada. parse JSON --> Array; jika data tidak ada kembalikan array kosong
   return raw ? JSON.parse(raw) : [];
}

// 2. Menyimpan data ke localstorage (Array --> JSON)
function saveData(data) {
   localStorage.setItem('sila_data', JSON.stringify(data));
}

// 3. Format tanggal (dd-mm-yyyy --> 04 juni 2026)
function formatTanggal(dataStr) {
   const bulan = [
      'Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'
   ];
   const d = new Date(dataStr); 
   // contoh format : '04 juni 2026'
   return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear();
}

// FORM HANDLING
// Menangani Form Pengajuan: mode tambah(create) dan mode edit (update) berdasarkan parameter URL 
// Tugas Form: mengumpulkan semua input --> validasi --> create data baru --> update data --> simpan ke local storage

function initForm() {
   const form = document.getElementById('formPengajuan');
   if (!form) return;  // jika halaman tidak punya form, keluar

   // Deteksi mode edit atau tidak ?
   // URLSearchParams membaca parameter dari URL, contoh:
   // layanan.html?edit=1234 --> editId = '1234'
   // jika parameter edit ditemukan, maka data lama akan ditampilkan, kembali ke dalam form

   const urlParams = new URLSearchParams(window.location.search);
   const editId = urlParams.get('edit');
   let editMode = false;

   if(editId) {
      // cari item yang akan diedit berdasarkan ID
      const data = getData();
      const itemToEdit = data.find(function(item) {
         return item.id == editId;
      });
      if (itemToEdit) {
         editMode = true;
         // mode edit aktif
         // isi field form dengan data yang ada (pre-fill)
         document.getElementById('nama').value = itemToEdit.nama || '';
         document.getElementById('nim').value = itemToEdit.nim || '';
         const prodiEl = document.getElementById('prodi');
         if (prodiEl && itemToEdit.prodi) prodiEl.value = itemToEdit.prodi || ''
         const layananEl = document.getElementById('layanan');
         if (layananEl && itemToEdit.layanan) layananEl.value = itemToEdit.layanan || ''
         document.getElementById('tanggal').value = itemToEdit.tanggal || ''
         document.getElementById('keterangan').value = itemToEdit.keterangan || ''

         // ubah teks tombol --> "Simpan perubahan"
         const btnSubmit = form.querySelector('button[type="submit"]');
         if (btnSubmit) btnSubmit.innerHTML = '✏️ Simpan Perubahan'
      }
   }

   // submit (create)
   // menggunakan event listener untuk submit form (eventnya 'submit')
   // sebelum submit form akan melakukan validasi
   // saat tombol ajukan diklik: 1. Ambil data dari form, 2. Validasi data, 3. Simpan data, 4. Redirect ke halaman riwayat

   // element.addEventListener('event',function ())
   form.addEventListener('submit', function(e) {
      e.preventDefault();    // cegah form reload halaman
      // 1.ambil nilai semua field (trim() = hapus spasi diawal/akhir)
      // .value = untuk mengambil nilai dari input/select/textarea
      const nama = document.getElementById('nama').value.trim();
      const nim = document.getElementById('nim').value.trim();
      const prodi = document.getElementById('prodi').value;
      const layanan = document.getElementById('layanan').value;
      const tanggal = document.getElementById('tanggal').value;
      const keterangan = document.getElementById('keterangan').value.trim();
      const errorEl = document.getElementById('formError');

      errorEl.textContent = '';      // reset pesan error sebelum validasi

      // validasi Form (semua data wajib diisi)
      if (!nama || !nim || !prodi || !layanan || !tanggal) {
         errorEl.textContent = '❌ Semua field harus diisi!'
         return; // hentikan eksekusi jika tidak valid
      }

      // NIM harus 8 karakter
      if (nim.length !== 8 || isNaN(nim)) {
         errorEl.textContent = '❌ NIM harus terdiri dari 8 digit angka!';
         return;
      }

      // CRUD (create dan update)
      const data = getData();
      if(editMode) { //jika mode edit
         for (let i=0; i< data.length; i++) {
            // jika ide sama dengan edit id maka mode edit (timpa data)
            if (data[i].id == editId) {
               data[i].nama = nama;
               data[i].nim = nim;
               data[i].prodi = prodi;
               data[i].layanan = layanan;
               data[i].tanggal = tanggal;
               data[i].keterangan = keterangan
               break;
            }
         }
      }

      else { //create: buat data objek baru Id menggunakan timestamp (unik)
         const item = {
            id: Date.now(), //timestap dalam milidetik sbg Id (142609)
            nama: nama,
            nim: nim,
            prodi: prodi,
            layanan: layanan,
            tanggal: tanggal,
            keterangan: keterangan,
         };
         data.push(item) //tambah data ke array
         console.log(data); //tampilkan di consol log
      }
      saveData(data); //simpan ke local storage
      form.reset();
      errorEl.textContent = ''; //kosongkan pesan error
      alert(editId ? '✏️ Perubahan berhasil disimpan!' : '💯 Pengajuan berhasil disimpan!')
      window.location.href = 'riwayat.html' //pindah halaman
   });
}

// LANJUTAN DARI RUMAH: TABEL RIWAYAT
// Menampilkan semua data pengajuan dalam tabel HTML,
// serta menangani tombol edit dan hapus perbaris 

function initRiwayat() {
   // ambil elemen" DOM yang dibutuhkan
   const tbody = document.getElementById('tableBody');
   const empatyState = document.getElementById('empatyState');
   const dataCount = document.getElementById('dataCount');
   const btnHapusSemua = document.getElementById('btnHapusSemua');

   if (!tbody) return; //jika bukan halaman riwayat, keluar
   
   renderTable(); //tampilkan tabel saat halaman pertama dimuat

   // event listener: Tombol hapus semua 
   if (btnHapusSemua) {
      btnHapusSemua.addEventListener('click', function () {
         // confirm() menampilkan dialog konfirmasi, mengembalikan true/false
         if (confirm('Apakah anda yakin ingin menghapus semua data?')) {
            saveData([]); //simpan array kosong --> hapus semua
            renderTable();
         }
      });
   }

   // fungsi render table
   // membuat baris" tabel secara dinasmis dari local storage 
   // data array, baris HTML, tabel
   function renderTable() {
      const data = getData();

      // update teks counter jumlah data 
      if (dataCount) {
         dataCount.textContent = data.length + ' Pengajuan';
      }
      
      // jika data kosong: tampilkan empaty state, sembunyikan tombol 
      if (data.length === 0) {
         tbody.innerHTML = '';
         if (empatyState) empatyState.style.display = 'block';
         if (btnHapusSemua) btnHapusSemua.style.display = 'none';
         return;
      }

      // sembunyikan empaty state, tampilkan tombol hapus semua
      if (empatyState) empatyState.style.display = 'none';
      if (btnHapusSemua) btnHapusSemua.style.display = 'inline-block';

      // buat baris table (tr) untuk setiap item data
      tbody.innerHTML = ''; //bersihkan isi tbody dulu
      // menampilkan seluruh data ke tabel
      for (let i = 0; i <data.length; i++) {
         const item = data [i];
         const tr = document.createElement('tr'); //buat elemen (tr) baru

         // innerHTML: isi baris dengan data objek sistem 
         tr.innerHTML = 
            '<td>' + (i + 1) + '</td>' +
            '<td>' + item.nama + '</td>' +
            '<td>' + item.nim + '</td>' +
            '<td>' + item.layanan + '</td>' +
            '<td>' + formatTanggal(item.tanggal) + '</td>' +
            '<td>' +
            // tombol edit: data Id digunakan untuk mengetahui item mana yang diedit
            '<button class="btn-edit" data-id="' + item.id + '">✏️ edit</button> ' +
            '<button class="btn-hapus" data-id="' + item.id + '">📝 hapus</button>' +
            '</td>';
         
         tbody.appendChild(tr); //tambahkan baris ke tabel
      }

      // event listener: tombol edit
      // querySelectorAll mengambil semua elemen dengan kelas .btn-edit
      const btnEdit = document.querySelectorAll('.btn-edit');
      // mengirim Id data ke halaman form
      btnEdit.forEach(function (btn) {
         btn.addEventListener('click', function () {
            const id = this.getAttribute('data-id'); //ambil id dari atribut
            // redirect ke form dengan parameter edit di URL
            window.location.href = 'layanan.html?edit=' + id;
         });
      });

      // event listener: tombol hapus
      const btnHapus = document.querySelectorAll('.btn-hapus');
      // menghapus data berdasarkan id
      btnHapus.forEach(function (btn) {
         btn.addEventListener('click', function () {
            const id = Number(this.getAttribute('data-id'));
            if (confirm('Hapus pengajuan ini?')) {
               let data = getData();
               // filter (): buat array baru tanpa item yang dihapus
               data = data.filter(function (item) {
                  return item.id !== id; //pertahankan semua kecuali yang dihapus
               });
               saveData(data);
               renderTable(); // render ulang tabel setelah penghapusan
            }
         });
      });
   }
}

// INIT (inisialisasi)
// DOMContentLoaded: event yang terjadi ketika seluruh html selesai dimuat oleh browser
// pastikan javascript di jalankan setelah html tersedia 

// Menjalankan: 1.initForm() 2.initRiwayat() setelah html selesai dimuat
document.addEventListener('DOMContentLoaded', function () {
   initForm(); //inisialisasi form di halaman layanan html
   initRiwayat(); //inisialisasi tabel di halaman riwayat html
});

