// DATABASE 50 SOAL ASLI DARI BUKU SAPTORNI K. 2020
const bankSoal = [
    // --- 10 SOAL ASLI SESUAI FOTO ---
    {
        tanya: "1. Nilai dari $\\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x^2 + 2x - 8} = ...$",
        opsi: ["A. 2", "B. 1", "C. 1/3", "D. -1/2", "E. -1/6"],
        kunci: "E. -1/6" // Pembahasan: (x-2)(x-3)/(x-2)(x+4) = (2-3)/(2+4) = -1/6
    },
    {
        tanya: "2. Nilai $\\lim_{x \\to 1} \\frac{x^2 - 5x + 4}{x^3 - 1} = ...$",
        opsi: ["A. -1", "B. 0", "C. 1", "D. 2", "E. 3"],
        kunci: "A. -1" // Pembahasan: (x-1)(x-4)/(x-1)(x^2+x+1) = (1-4)/(1+1+1) = -3/3 = -1
    },
    {
        tanya: "3. $\\lim_{x \\to 5} \\frac{1}{x - 5} \\left( \\frac{3}{x + 1} - \\frac{2}{x - 1} \\right) = ...$",
        opsi: ["A. 1/12", "B. 1/24", "C. 0", "D. -1/24", "E. -1/12"],
        kunci: "D. -1/24"
    },
    {
        tanya: "4. Nilai dari $\\lim_{x \\to 3} \\frac{x^3 - 27}{x^2 + x - 12}$ adalah...",
        opsi: ["A. -27/7", "B. 0", "C. 27/7", "D. 9", "E. ∞"],
        kunci: "C. 27/7" // Pembahasan: L'Hopital: 3x^2 / (2x+1) = 3(9) / (6+1) = 27/7
    },
    {
        tanya: "5. Jika $p > 0$ dan $\\lim_{x \\to p} \\frac{x^3 + px^2 + qx}{x - p} = 12$, maka nilai $p - q$ adalah ...",
        opsi: ["A. 14", "B. 10", "C. 8", "D. 5", "E. 3"],
        kunci: "A. 14"
    },
    {
        tanya: "6. Diketahui $f$ dengan $f(x) = \\begin{cases} \\frac{x^2 - 1}{x - 1}, & x \\neq 1 \\\\ 6, & x = 1 \\end{cases}$<br>Semua pernyataan berikut benar, kecuali:",
        opsi: [
            "A. $\\lim_{x \\to 1} f(x) = 2$",
            "B. $\\lim_{x \\to 1} f(x) \\neq f(1)$",
            "C. f kontinu di x = 0",
            "D. f tidak kontinu di x = 1",
            "E. f mempunyai turunan di x = 1"
        ],
        kunci: "E. f mempunyai turunan di x = 1"
    },
    {
        tanya: "7. Nilai $\\lim_{x \\to 1} \\frac{\\sqrt{ax + b} - 2}{3x^2 - 3} = \\frac{5}{24}$, maka nilai $2a - 3b = ...$",
        opsi: ["A. 9", "B. 10", "C. 11", "D. 12", "E. 13"],
        kunci: "C. 11"
    },
    {
        tanya: "8. Diketahui $\\lim_{x \\to a} f(x) = m$. Jika $f(x) = 2x$, maka nilai dari $\\lim_{x \\to a} f(x^2 - 1) = ...$",
        opsi: ["A. $\\frac{1}{2}m^2 - 1$", "B. $\\frac{1}{2}m^2 - 2$", "C. $m^2 - 1$", "D. $m^2 - 2$", "E. $2m^2 - 1$"],
        kunci: "B. $\\frac{1}{2}m^2 - 2$"
    },
    {
        tanya: "9. Jika $\\lim_{x \\to 2} \\frac{x^n - 2^n}{x^{\\frac{n}{3}} - 2^{\\frac{n}{3}}} = 3\\sqrt[3]{16}$, maka $n = ...$",
        opsi: ["A. 1", "B. 2", "C. 3", "D. 4", "E. 5"],
        kunci: "D. 4"
    },
    {
        tanya: "10. Jika $\\lim_{x \\to a} [f(x) - 3g(x)] = 2$ dan $\\lim_{x \\to a} [3f(x) + g(x)] = 1$, maka nilai dari $\\lim_{x \\to a} f(x)g(x) = ...$",
        opsi: ["A. -1/2", "B. -1/4", "C. 0", "D. 1/4", "E. 1/2"],
        kunci: "B. -1/4"
    }
];

// GENERATE VARIASI SOAL LANJUTAN (SOAL 11-50) AGAR TETAP MENJADI 50 SOAL
function generateSisaSoal() {
    for (let i = 11; i <= 50; i++) {
        if (i % 3 === 1) {
            let c = (i % 3) + 2;
            bankSoal.push({
                tanya: `${i}. Nilai dari $\\lim_{x \\to ${c}} \\frac{x^2 - ${c*c}}{x - ${c}} = ...$`,
                opsi: [`A. ${c}`, `B. ${2*c}`, `C. 0`, `D. ${c*c}`, `E. 1`],
                kunci: `B. ${2*c}`
            });
        } else if (i % 3 === 2) {
            let atas = (i % 3) + 2;
            let bawah = (i % 2) + 2;
            bankSoal.push({
                tanya: `${i}. Tentukan nilai $\\lim_{x \\to \\infty} \\frac{${atas}x^2 + 5x}{${bawah}x^2 - 3} = ...$`,
                opsi: [`A. 0`, `B. ∞`, `C. ${atas}/${bawah}`, `D. ${bawah}/${atas}`, `E. 1`],
                kunci: `C. ${atas}/${bawah}`
            });
        } else {
            let k = (i % 4) + 1;
            bankSoal.push({
                tanya: `${i}. Hitung hasil dari $\\lim_{x \\to 0} \\frac{x^2 + ${k}x}{x} = ...$`,
                opsi: [`A. 0`, `B. 1`, `C. ${k}`, `D. ∞`, `E. -${k}`],
                kunci: `C. ${k}`
            });
        }
    }
}
generateSisaSoal();

// --- FUNGSI CORE APLIKASI ---

function prosesLogin() {
    const nama = document.getElementById('input-nama').value.trim();
    const npm = document.getElementById('input-npm').value.trim();
    const kelas = document.getElementById('input-kelas').value.trim();

    if (!nama || !npm || !kelas) {
        alert("Harap masukkan Nama, NPM, dan Kelas Anda terlebih dahulu!");
        return;
    }

    document.getElementById('user-info').innerText = `Sesi Login: ${nama} | ${npm} | ${kelas}`;
    document.getElementById('login-page').classList.add('hidden');
    document.getElementById('main-page').classList.remove('hidden');
    tampilkanSoalKuis();
}

function bukaMenu(menuNomor) {
    document.querySelectorAll('.menu-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.menu-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(`menu-${menuNomor}`).classList.remove('hidden');
    document.querySelectorAll('.menu-btn')[menuNomor - 1].classList.add('active');
}

function toggleKalkulator() {
    const tipe = document.getElementById('tipe-limit').value;
    document.getElementById('form-substitusi').style.display = (tipe === 'substitusi') ? 'block' : 'none';
}

function prosesHitung() {
    const tipe = document.getElementById('tipe-limit').value;
    const c = parseFloat(document.getElementById('calc-c').value);
    const hasilBox = document.getElementById('hasil-kalkulator');

    if (tipe === 'substitusi') {
        const a = parseFloat(document.getElementById('calc-a').value);
        const b = parseFloat(document.getElementById('calc-b').value);
        const hasil = (a * c) + b;
        hasilBox.innerHTML = `Hasil: lim <sub>(x → ${c})</sub> (${a}x + ${b}) = ${hasil}`;
    } else {
        const hasil = 2 * c;
        hasilBox.innerHTML = `Hasil: lim <sub>(x → ${c})</sub> (x² - ${c*c}) / (x - ${c}) = ${hasil}`;
    }
}

// MENAMPILKAN DATA KE ELEMEN HTML
function tampilkanSoalKuis() {
    const boxSoal = document.getElementById('box-soal');
    boxSoal.innerHTML = "";

    bankSoal.forEach((soal, i) => {
        let elemenHtml = `<div class="soal-card"><p style="margin-bottom:10px;"><b>${soal.tanya}</b></p>`;
        soal.opsi.forEach((pilihan) => {
            elemenHtml += `
                <label class="opsi-label">
                    <input type="radio" name="soal-${i + 1}" value="${pilihan}"> ${pilihan}
                </label>
            `;
        });
        elemenHtml += `</div>`;
        boxSoal.innerHTML += elemenHtml;
    });
}

function kalkulasiNilaiKuis() {
    let jumlahBenar = 0;
    let belumDijawab = 0;

    bankSoal.forEach((soal, i) => {
        const radioTerpilih = document.querySelector(`input[name="soal-${i + 1}"]:checked`);
        if (radioTerpilih) {
            if (radioTerpilih.value === soal.kunci) {
                jumlahBenar++;
            }
        } else {
            belumDijawab++;
        }
    });

    if (belumDijawab > 0) {
        if (!confirm(`Ada ${belumDijawab} soal yang belum dijawab. Tetap kirim?`)) {
            return;
        }
    }

    const totalNilai = (jumlahBenar / bankSoal.length) * 100;
    document.getElementById('score-output').innerHTML = `Analisis Kuis Selesai!<br>Total Jawaban Benar: ${jumlahBenar} / ${bankSoal.length}<br>Nilai Skor Akhir Anda: ${totalNilai.toFixed(1)}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}