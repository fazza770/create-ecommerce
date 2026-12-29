const produk = [
    { nama: 'Kaos Polos Hitam', harga: 75000 },
    { nama: 'Kaos Biru', harga: 75000 },
    { nama: 'Kemeja Flanel', harga: 150000 },
    { nama: 'Celana Chino', harga: 180000 },
    { nama: 'Topi Baseball', harga: 50000 },
];

const kontainer = document.querySelector('.kontainer');
produk.forEach((p, i) => {
    kontainer.innerHTML += `
        <article class="kartu">
            <h2>${p.nama}</h2>
            <p class="harga">${p.harga}</p>
            <button class="btn btn-tambah" data-nama="${p.nama}" data-index ="${i}">+ keranjang</button>
        </article>`;
});

const btnTambah = document.querySelectorAll('.btn-tambah');
const jumlah = document.querySelector('#jumlah');
const pesan = document.querySelector('#pesan');
const reset = document.querySelector('#reset');
const daftarKeranjang = document.querySelector('#daftar-keranjang');
const totalHarga = document.querySelector('#total-harga');
const btnMetode = document.querySelector('#btn-byr');
const daftarMetode = document.querySelector('#daftar-metode');
const btnBayarSekarang = document.querySelector('#btn-bayar-sekarang');
const pilihanRadio = document.querySelectorAll('input[name="metode"]');
const keranjang = []
console.log("kernjnag=", keranjang)
let total = 0;
let timer;

btnTambah.forEach((tombol) => {
    tombol.addEventListener('click', () => {
        total = total + 1;
        jumlah.textContent = total;
        const p = produk[tombol.dataset.index];
        keranjang.push({ ...p, dipilih: false });
        tampilaKeranjang();
        tampilPesan(`${tombol.dataset.nama} masuk keranjang`);
    });
});

daftarKeranjang.addEventListener('change', (e) => {
    if (e.target.type === 'checkbox') {
        keranjang[e.target.dataset.index].dipilih = e.target.checked;
        hitungTotal();
    }
})

function hitungTotal() {
    const dipilih = keranjang.filter((p) => p.dipilih);
    totalHarga.textContent = dipilih.reduce((sum, p) => sum + p.harga, 0);
}

function tampilaKeranjang() {
    daftarKeranjang.innerHTML = '';
    keranjang.forEach((p, i) => {
        daftarKeranjang.innerHTML +=
            `<li>
            <label>
            <input type="checkbox" data-index="${i}" ${p.dipilih ? 'checked' : ''}>
                ${p.nama} - Rp ${p.harga}
                </label>
            </li>`;
    });
    jumlah.textContent = keranjang.length; //
    hitungTotal()
}

function tampilPesan(teks) {
    pesan.textContent = teks;
    pesan.className = 'pesan sukses';
    pesan.hidden = false;

    clearTimeout(timer);
    timer = setTimeout(() => {
        pesan.hidden = true;
    }, 2000);
}

const NOMOR_WA = '6285815109872';
document.querySelector('#btn-bayar').addEventListener('click', () => {
    const dipilih = keranjang.filter((p) => p.dipilih);

    if (dipilih.length === 0) {
        tampilPesan('Centang dulu barang yang mau dibeli.');
    } else {
        let teks = 'Halo, saya mau pesan:\n';
        dipilih.forEach((p) => {
            teks += `-${p.nama} (Rp ${p.harga})\n`;
        })
        teks += `Total: Rp ${dipilih.reduce((sum, p) => sum + p.harga, 0)}`;
        window.open(`https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`, '_blank');
    }
})


reset.addEventListener('click', () => {
    if (keranjang.length === 0) {
        tampilPesan('Keranjng sudah kosong.');
    } else if (confirm('Yakin kosongkan keranjang?')) {
        keranjang.length = 0;
        tampilPesan('Keranjang dikosongkan.');
        tampilaKeranjang()
        total = 0;
        jumlah.textContent = total;
    } else {
        tampilPesan('Reset dibatalkan')
    }

})


// reset.addEventListener('click', () => {
//     if (keranjang.length === 0) return;
//     if (!confirm('Yakin kosongkan keranjang?')) kreturn;
//     total = 0;
//     jumlah.textContent = total;
//     keranjang.length = 0;
//     console.log("krjng=", keranjang)
//     tampilaKeranjang();
//     tampilPesan("keranjang di kosongkan")
// })


btnMetode.addEventListener('click', () => {
    if (keranjang.length === 0) {
        tampilPesan('Keranjang Masih Kosong');
        return
    }
    daftarMetode.hidden = !daftarMetode.hidden;
})

pilihanRadio.forEach((radio) => {
    radio.addEventListener('change', () => {
        btnMetode.textContent =`metode : ${radio.value}`;
        btnBayarSekarang.hidden = false;
    });
});

btnBayarSekarang.addEventListener('click', () => {
    const terpilih = document.querySelector('input[name="metode"]:checked').value;
    tampilPesan(`pembayaran via ${ terpilih } berhasil`);

    daftarMetode.hidden = true;
    btnBayarSekarang.hidden = true;
    btnMetode.textContent = 'Metode Pembayaran';
})
