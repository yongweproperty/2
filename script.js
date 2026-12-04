document.addEventListener("DOMContentLoaded", () => {
    // 1. Cari semua kartu properti di halaman
    const allCards = document.querySelectorAll('.photo-card');

    // 2. Terapkan sistem carousel ke masing-masing kartu
    allCards.forEach(card => {
        const wrapper = card.querySelector('.slider-wrapper');
        const track = card.querySelector('.slider-track');
        const images = card.querySelectorAll('.slider-track img');

        // Lewati jika kartunya tidak punya gambar
        if (!wrapper || !track || images.length === 0) return;

        let currentIndex = 0;
        const totalImages = images.length;

        // 3. Tambahkan event klik pada area foto
        wrapper.addEventListener('click', () => {
            // Tambah index untuk geser ke foto selanjutnya
            currentIndex++;

            // Jika sudah foto terakhir, kembali ke 0 (foto pertama)
            if (currentIndex >= totalImages) {
                currentIndex = 0;
            }

            // Lakukan pergeseran menggunakan CSS transform
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        });
    });
});
const searchBox = document.getElementById('searchBox');
const filterDropdown = document.getElementById('filterDropdown');
const photos = document.querySelectorAll('.photo-card');

function filterGallery() {
    const filterText = searchBox.value.toLowerCase();
    const filterCategory = filterDropdown.value.toLowerCase();

    photos.forEach(photo => {
        const name = photo.getAttribute('data-name').toLowerCase();

        // Cek kecocokan teks
        const matchText = name.includes(filterText);
        // Cek kecocokan kategori (atau jika pilih 'semua')
        const matchCategory = (filterCategory === "semua" || name === filterCategory);

        if (matchText && matchCategory) {
            photo.style.display = "";
            photo.style.opacity = "1";
        } else {
            photo.style.display = "none";
        }
    });
}

// Jalankan fungsi filter saat ada input di searchBox
searchBox.addEventListener('keyup', filterGallery);

// Jalankan fungsi filter saat dropdown berubah
filterDropdown.addEventListener('change', filterGallery);

document.addEventListener("DOMContentLoaded", () => {
    const galleryContainer = document.getElementById("galery");
    const searchBox = document.getElementById("searchBox");
    const filterDropdown = document.getElementById("filterDropdown");
    const cards = Array.from(document.querySelectorAll(".photo-card"));

    // 1. Animasi muncul kartu secara berurutan
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add("tampil");
        }, 80 + index * 90);
    });

    // 2. Fungsionalitas slider klik pada setiap kartu
    cards.forEach((card) => {
        const wrapper = card.querySelector(".slider-wrapper");
        const track = card.querySelector(".slider-track");
        const images = track ? Array.from(track.querySelectorAll("img")).filter((img) => {
            const srcAttr = img.getAttribute("src");
            return srcAttr && srcAttr.trim() !== "";
        }) : [];
        const hint = card.querySelector(".click-hint");

        let currentIndex = 0;

        if (images.length > 1 && hint) {
            hint.textContent = `Foto 1/${images.length} 👉`;
        }

        if (wrapper && track && images.length > 1) {
            wrapper.addEventListener("click", () => {
                currentIndex = (currentIndex + 1) % images.length;
                track.style.transform = `translateX(-${currentIndex * 100}%)`;
                if (hint) {
                    hint.textContent = `Foto ${currentIndex + 1}/${images.length} 👉`;
                }
            });
        }
    });

    // 3. Elemen pesan jika hasil pencarian kosong
    const emptyMessage = document.createElement("div");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "Properti yang dicari tidak ditemukan.";
    emptyMessage.style.display = "none";
    if (galleryContainer) {
        galleryContainer.appendChild(emptyMessage);
    }

    // 4. Filter berdasarkan teks pencarian dan dropdown kategori
    function filterProperties() {
        const keyword = searchBox ? searchBox.value.trim().toLowerCase() : "";
        const selectedCategory = filterDropdown ? filterDropdown.value : "semua";
        let visibleCount = 0;

        cards.forEach((card) => {
            const cardCategory = (card.getAttribute("data-category") || "").toLowerCase();
            const cardText = card.textContent.toLowerCase();

            const matchCategory =
                selectedCategory === "semua" ||
                cardCategory === selectedCategory.toLowerCase();

            const matchKeyword =
                keyword === "" ||
                cardText.includes(keyword) ||
                cardCategory.includes(keyword);

            if (matchCategory && matchKeyword) {
                card.style.display = "";
                requestAnimationFrame(() => {
                    card.classList.add("tampil");
                });
                visibleCount++;
            } else {
                card.classList.remove("tampil");
                card.style.display = "none";
            }
        });

        emptyMessage.style.display = visibleCount === 0 ? "block" : "none";
    }

    if (searchBox) {
        searchBox.addEventListener("input", filterProperties);
    }

    if (filterDropdown) {
        filterDropdown.addEventListener("change", filterProperties);
    }
}); 
