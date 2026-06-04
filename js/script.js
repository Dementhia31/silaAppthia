// M12 - JS DASAR
// Variabel, Fungsi, Validasi Sederhana

//Variabel const untuk layanan (array menyimpan daftar kode layanan)

const LAYANAN = ['SKA', 'CAK', 'PDA', 'TNM']

// Fungsi format tanggal
// dd-mm-yyyy (04-06-2026) --> 04 Juni 2026
// Kita gunakan objek bawaan dari JS

function formatTanggal (dateStr) {
    // Formatting
    const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul',
'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const d = new Date(dateStr); // deklarasi new objek

    //format ( tanggal - bulan - tahun)
    return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear()
}

// fungsi validasi form
function validasiForm() {

    // 1. Get value setiap inputan ( inputan yang wajib diisi)
    const namaLengkap = document.getElementById('nama').value;
    const nim = document.getElementById('nim').value;
    const prodi = document.getElementById('prodi').value;
    const layanan = document.getElementById('layanan').value;
    const tanggal = document.getElementById('tanggal').value;

    // 2. Validasi --> cek field yang kosong
    // jika nama lengkap 
    if (namaLengkap === '' || nim === '' || prodi === '' || layanan === '' || tanggal ==='') { 

        alert('❌ Semua field wajib diisi !');

        // mencegah submit halaman
        return false; 
    }

    // 3. Batasi jumlah karakter NIM ( harus 8 karakter )
    if (nim.length !== 8 || isNaN(nim)) {
        alert('❌ NIM harus terdiri dari 8 digit angka murni!');
        return false;
    }

    // 4. tampilkan hasil jika berhasil validasi
    
    // a. di console
    console.log("Data Pengajuan Berhasil :", {
        namaLengkap: namaLengkap,
        nim: nim,
        prodi: prodi,
        layanan: layanan,
        tanggal: formatTanggal(tanggal)
    });
    
    // b. di alert
    alert('✅ Pengajuan berhasil!\n\n' +
        'Nama: ' + namaLengkap + '\n' +
        'NIM: ' + nim + '\n' +
        'Prodi: ' + prodi + '\n' +
        'Layanan: ' + layanan + '\n' +
        'Tanggal: ' + formatTanggal(tanggal)
    );
        
    return false; // Yes, form sah dikirim //
}
