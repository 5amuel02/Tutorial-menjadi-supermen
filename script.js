const button1 = document.querySelector('.button-1');
const button2 = document.querySelector('.button-2');
const button3 = document.querySelector('.button-3');
const button4 = document.querySelector('.button-4');
const button5 = document.querySelector('.button-5');
const button6 = document.querySelector('.button-6');
const button7 = document.querySelector('.button-7');
const btn = document.querySelector('.btn');
const buttonSec = document.querySelector('.second-button-3');
const buttonSec4 = document.querySelector('.second-button-4');
const jawabanSuka = document.querySelector('.jawabanSuka');
const box1 = document.querySelector('.box-1');
const box2 = document.querySelector('.box-2');
const box3 = document.querySelector('.box-3');
const box4 = document.querySelector('.box-4');
const box5 = document.querySelector('.box-5');
const box6 = document.querySelector('.box-6');
const box7 = document.querySelector('.box-7');
const box8 = document.querySelector('.box-8');
const isi = document.querySelectorAll('.isi');
const audio = document.getElementById("audio");
const persentase = document.querySelector('.persentase');
button1.addEventListener('click', function(){
    box1.style.display = 'none';
    box2.style.display = 'flex';
    audio.play().catch(error => console.log("Autoplay diblokir: " + error));
})
button2.addEventListener('click', function(){
    box2.style.display = 'none';
    box3.style.display = 'flex';
})
let nama = '';
button3.addEventListener('click', function(){
    box3.style.display = 'none';
    box4.style.display = 'flex';
});
let nilai = false;
button4.addEventListener('click', function(){
    Swal.fire({
        title: `${nama} Sayang ga sama aku?`,
        showDenyButton: true,
        confirmButtonText: "Sayang ❤️",
        denyButtonText: "Enggak 😢"
    }).then((result) => {
        if (result.isConfirmed) {
            jawabanSuka.innerHTML = "Jawaban mu: Sayang ❤️";
            button4.style.display = 'none';
            buttonSec4.style.display = 'block';
        } else if (result.isDenied) {
            Swal.fire({
                icon: "error",
                title: "Kok gitu? 😡",
                text: "Yaudah kalau gak sayang 😭",
                confirmButtonText: "Maafin aku 💔"
            });
        }
    });
});


buttonSec4.addEventListener('click', function(){
    box4.style.display = 'none';
    box5.style.display = 'flex';
    isi[1].innerHTML = `${nama}`;
})
button5.addEventListener('click', function(){
    box5.style.display = 'none';
    box6.style.display = 'flex';
    isi[2].innerHTML = `${nama}`;
})
let persen = "";
button6.addEventListener('click', function askLove(){
    Swal.fire({
        title: "Seberapa sayang dedek sama aku? 🥰",
        input: "number",
        inputPlaceholder: "Masukkan angka 1 - 100...",
        inputAttributes: {
            min: 1,
            max: 100,
            step: 1
        },
        showCancelButton: true,
        confirmButtonText: "Kirim ❤️",
        cancelButtonText: "Batal",
        inputValidator: (value) => {
            if (!value) {
                return "Isi dulu ya! 😢";
            }
            if (isNaN(value) || value < 1 || value > 100) {
                return "Masukkan angka antara 1 - 100! 😡";
            }
        }
    }).then((result) => {
        if (result.isConfirmed) {
            let persen = parseInt(result.value);
            if (persen > 99) {
                document.querySelector(".persentase").innerHTML = "Makasih, aku juga sayang banget sama kamu! ❤️";
                button6.style.display = 'none';
                document.querySelector(".btn").style.display = 'block';
            } else {
                Swal.fire({
                    title: "Yakin segitu doang? 😭",
                    text: "Coba isi yang lebih besar ya!",
                    icon: "warning",
                    confirmButtonText: "Oke, ulangi!"
                }).then(() => {
                    askLove(); // Panggil ulang fungsi jika angka kurang dari 50
                });
            }
        }
    });
});


btn.addEventListener('click', function(){
    box6.style.display = 'none';
    box7.style.display = 'flex';
})
button7.addEventListener('click', function(){
    box7.style.display = 'none';
    box8.style.display = 'flex';
})
