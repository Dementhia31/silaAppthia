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

// 1. Membaca data dari local storage dan memkonversi dari JSON ke Array
function getData(){
   const raw = localStorage.getItem('sila_data');
   // jka data nya ada. parse JSON --> Array; jika data tidak ada kembalikan array kosong
   return raw ? JSON.parse(raw) : [];
}


// 2. Menyimpan data ke local storage (Array --> JSON)
function saveData(){
   localStorage.setItem('sila_data', JSON.stringify(data))
}

// 3. Format Tanggal(dd-mm-yyy --> 04 juni 2026)
function formatTanggal(dataStr){
   const bulan = [
      'Januari' , 'Februari' , 'Maret' , 'April', 'Mei', 'Juni', 'Juli','Agustus', 'September','Oktober', 'November', 'Desember'
   ];
   const d = new Date(dataStr); //contoh format = 4 Juni 2026
   return d.getDate() + ' ' + bulan[d.getMonth] + ' ' + d.getFullYear();
}

// FORM HANDLING
// Menangani form pengajuan : Mode tambah (create) dan mode edit (update) berdasarkan parameter URL
// Tugas Form : mengumpulkan  semua input --> validasi --> create data baru --> update data --> simpan ke local storage

function initForm(){
   const form = document.getElementById(formPengajuan);
   if (!form) return; // jika halaman tidak mempunyai form, maka keluar

   // Deteksi mode edit atau tidak?
   // Jika parameter Url diedit ditemukan, maka data lama akan ditampilkan, jika tidak maka adalah mode tambah (create)

   const editId = urlParams.get('edit');
   let editMode = false;

   if(editId){
      // mencari item yang akan di edit berdasarkan id
      const data = getData();
      const ItemtoEdit = data.find(function(item){
         return item.id == editId
      });

      //  Edit data
      if (ItemtoEdit){
         editMode = true; //Mode edit aktif
         // isi field form dengan data yang ada

         document.getElementById('nama').value = ItemtoEdit.nama ||'';
         document.getElementById('nim').value = ItemtoEdit.nim ||'';
         const prodiEl = document.getElementById('prodi');
         if (prodiEl && ItemtoEdit.prodi) prodiEl.value= ItemtoEdit.prodi ||'';
         const layananEl = document.getElementById('layanan');
         if (layananEl && ItemtoEdit.layanan) layananEl.value = item.layanan ||'',
         document.getElementById('tanggal').value = ItemtoEdit.tanggal || ''
         document.getElementById('keterangan').value = ItemtoEdit.keterangan || ''

         // ubah tek tombol --> "Simpan Perubahan"
         const btnSubmit= form.querySelector('button[type="Submit"]');
         if(btnSubmit) btnSubmit.innerHTML = '✏️ Simpan Perubahan'
      } 
   }
   // Submit(create)
   // Menggunakan event listener untuk submit form (eventnya 'submit')
   // sebelum submit form akan malakukan validasi
   // saat tombol ajukan di klik : 1. ambil data dari form  2. validasi data  3. simpan data  4. redirect ke halaman riwayat
   // struktur.addeventlistener ('event', function())
   form.addEventListener('submit',function(e){
      e.preventDefault(); //cegah form reload halaman
      // 1. Ambil nilai semua field dengan menggunakan .value
      const nama = document.getElementById('nama').value.trim();
      const nim = document.getElementById('nim').value.trim();
      const prodi = document.getElementById('prodi').value;
      const layanan = document.getElementById('layanan').value;
      const tanggal = document.getElementById('tanggal').value;
      const keterangan = document.getElementById('keterangan').value.trim();
      const errorEl = document.getElementById('formError').value.trim();

      errorEl.textContent = ''; //reset pesan error sebelum validasi
      
      // validasi form (semua data wajib diisi)
      if (!nama || !nim || !prodi || !layanan || !tanggal){
         errorEl.textContent = '❌ Semua field harus di isi!'
         return; //hentikan eksekusi jika tidak valid
      }

      // NIM harus 8 karakter
      if (nim.length !== 8 || isNaN(nim)) {
         errorEl.textContent = '❌ NIM harus terdiri dari 8 digit angka!';
         return;
      }

      // -CRUD- (create dan update)
      const data = getData();
      if(editMode){ //jika mode edit
         for(let i=0; i<data.length; i++){
            //jika ide sama dengan edir id maka mode edit (timpa data)
            if (data[i].id == editId){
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
      else{//create : buat data objek baru
         const item = {
            id: Date.now(), //timestap dalam milidetik sbg ID (142605)
            nama: nama,
            nim: nim,
            prodi: prodi,
            layanan: layanan,
            tanggal: tanggal,
            keterangan: keterangan,
         };
         data.push(item) //tambah data ke array
      }
      saveData(data); //simpan ke local storage
      form.reset();
      errorEl.textContent = '';
      alert(editId ? '✏️Perubahan berhasil disimpan!' : '💯Pengajuan berhasil disimpan!')
      window.location.href = 'riwayat.html' //pindah halaman
   });
}

//INIT (INSTALASI)
document.addEventListener('DOMContentLoaded', function(){
   initForm();
})
