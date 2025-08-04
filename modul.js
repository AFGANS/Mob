console.log("My JS!") // Ambil elemen-elemen DOM yang dibutuhkan
const carContainer = document.getElementById('car-container');
const controlButton = document.getElementById('control-button');
const cloudsContainer = document.getElementById('clouds-container');
const wheels = document.querySelectorAll('.animated-wheel');
const roadLine = document.querySelector('.animated-road-line');
const modal = document.getElementById('message-modal');
const modalText = document.getElementById('modal-text');
const modalCloseBtn = document.getElementById('modal-close');

// Variabel untuk mengontrol status mobil dan posisinya
let isMoving = false;
let carPosition = -window.innerWidth; // Mulai di luar layar kiri
let animationFrameId = null;

/**
 * Fungsi untuk menampilkan pesan kustom (pengganti alert)
 * @param {string} message - Pesan yang akan ditampilkan.
 */
function showMessage(message) {
    modalText.textContent = message;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Tutup modal saat tombol 'Tutup' diklik
modalCloseBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
});

/**
 * Fungsi untuk membuat dan menambahkan awan ke langit secara acak.
 */
function createCloud() {
    const cloud = document.createElement('div');
    // Gunakan Tailwind untuk styling awan
    cloud.className = 'absolute bg-white rounded-full shadow-md animate-[cloud-movement_20s_linear_infinite]';
    cloud.style.width = `${Math.random() * 100 + 50}px`; // Ukuran awan acak
    cloud.style.height = `${Math.random() * 50 + 20}px`;
    cloud.style.top = `${Math.random() * 100}%`; // Posisi vertikal acak
    cloud.style.left = `${Math.random() * 100}vw`; // Posisi horizontal acak

    // Set durasi animasi acak untuk pergerakan awan yang bervariasi
    cloud.style.animationDuration = `${Math.random() * 20 + 15}s`;

    cloudsContainer.appendChild(cloud);

    // Hapus awan setelah selesai bergerak untuk menghemat memori
    cloud.addEventListener('animationiteration', () => {
        cloud.remove();
        createCloud(); // Buat awan baru
    });
}

// Buat beberapa awan awal
for (let i = 0; i < 5; i++) {
    createCloud();
}

/**
 * Loop animasi utama untuk menggerakkan mobil.
 * @param {number} timestamp - Waktu saat ini (disediakan oleh requestAnimationFrame).
 */
function animateCar() {
    if (!isMoving) return;

    carPosition += 5; // Kecepatan mobil
    
    // Atur posisi mobil
    carContainer.style.transform = `translateX(${carPosition}px)`;

    // Jika mobil keluar dari layar, kembalikan ke posisi awal di sisi lain
    if (carPosition > window.innerWidth) {
        carPosition = -carContainer.offsetWidth;
    }

    // Panggil fungsi ini lagi pada frame berikutnya
    animationFrameId = requestAnimationFrame(animateCar);
}

/**
 * Fungsi untuk mengaktifkan atau menonaktifkan animasi.
 */
function toggleAnimation() {
    isMoving = !isMoving;
    if (isMoving) {
        controlButton.textContent = 'Berhenti';
        controlButton.classList.remove('bg-green-500', 'hover:bg-green-600');
        controlButton.classList.add('bg-red-500', 'hover:bg-red-600');
        animateCar(); // Mulai animasi mobil

        // Mulai animasi CSS untuk roda dan jalan
        wheels.forEach(wheel => wheel.style.animationPlayState = 'running');
        roadLine.style.animationPlayState = 'running';
    } else {
        controlButton.textContent = 'Mulai';
        controlButton.classList.remove('bg-red-500', 'hover:bg-red-600');
        controlButton.classList.add('bg-green-500', 'hover:bg-green-600');
        cancelAnimationFrame(animationFrameId); // Hentikan animasi mobil

        // Hentikan animasi CSS untuk roda dan jalan
        wheels.forEach(wheel => wheel.style.animationPlayState = 'paused');
        roadLine.style.animationPlayState = 'paused';
    }
}

// Hentikan animasi CSS roda dan jalan secara default
wheels.forEach(wheel => wheel.style.animationPlayState = 'paused');
roadLine.style.animationPlayState = 'paused');

// Tambahkan event listener untuk tombol
controlButton.addEventListener('click', toggleAnimation);