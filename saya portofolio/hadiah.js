let selectedGender = '';

// 1. Fungsi Validasi Nama di Halaman 1
function validateAndGo() {
    const name = document.getElementById('studentName').value;
    if (name.trim() === "") {
        alert("LAU SIAPE MPRUY");
    } else {
        localStorage.setItem('user_name', name);
        goToPage(2);
    }
}

// 2. Fungsi Navigasi Halaman (Sudah support sampai page 4)
function goToPage(pageNum) {
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    
    if(pageNum === 1) document.getElementById('page1').classList.remove('hidden');
    if(pageNum === 2) document.getElementById('page2').classList.remove('hidden');
    if(pageNum === 3) document.getElementById('pageResult').classList.remove('hidden');
    if(pageNum === 4) document.getElementById('pageLast').classList.remove('hidden');
}

// 3. Fungsi Pilih Gender
function selectGender(gender) {
    selectedGender = gender;
    document.getElementById('cardCewe').classList.remove('active-cewe');
    document.getElementById('cardCowo').classList.remove('active-cowo');
    
    if(gender === 'cewe') {
        document.getElementById('cardCewe').classList.add('active-cewe');
    } else {
        document.getElementById('cardCowo').classList.add('active-cowo');
    }
}

// 4. Fungsi Proses Gender & Masuk ke Page Result
function processGender() {
    const name = localStorage.getItem('wow.html');
    const audio = document.getElementById('backsound');

    if (!selectedGender) {
        alert("Pilih gender dulu ya biar hadiahnya pas! ✨");
        return;
    }

    // Pindah ke Page 3
    goToPage(3);
    
    // Tampilkan Nama di semua elemen .nameDisplay
    document.querySelectorAll('.nameDisplay').forEach(el => el.innerText = name);

    // PLAY MUSIK otomatis
    audio.play().catch(e => console.log("Musik jalan setelah interaksi"));

    const headerTitle = document.getElementById('resultTitle');
    document.getElementById('contentCewe').classList.add('hidden');
    document.getElementById('contentCowo').classList.add('hidden');

    if (selectedGender === 'cewe') {
        headerTitle.innerText = "Gift Reveal";
        document.getElementById('contentCewe').classList.remove('hidden');
    } else {
        headerTitle.innerText = "SPECIAL DELIVERY";
        document.getElementById('contentCowo').classList.remove('hidden');
    }
}

// 5. Fungsi Menghentikan Musik
function stopMusic() {
    const audio = document.getElementById('backsound');
    audio.pause();
    audio.currentTime = 0;
}

// 6. Fungsi Pindah ke Halaman Terakhir (Halaman Komuk)
function goLast() {
    const music1 = document.getElementById('backsound');
    const music2 = document.getElementById('backsound2');

    // 1. Matiin musik pertama
    music1.pause();
    music1.currentTime = 0;

    // 2. Pindah ke halaman 4
    goToPage(4);

    // 3. Nyalain musik kedua
    music2.play().catch(e => console.log("Musik 2 gagal play:", e));
}