// variabel dengan left
let nama = "sofwatul qolbia";

// tampilkan data
console.log(nama);

// kita ubah nilai variabel nama
nama = "adelima fandi";
console.log(nama);

// 2. variabel dengan var
var namaDepan = "sofwatul"
console.log(namaDepan);
namaDepan = "adelima";
console.log(namaDepan);

// kelakuan dari let
let namaBelakang = "qolbia"
{
    let namaBelakang = "fandi"
    console.log(namaBelakang);
}
console.log(namaBelakang);

// kelakuan dari var
var namaTengah = "Keren";
{
    var namaTengah = "lucu";
    console.log(namaTengah);
}
console.log(namaTengah);

// kasus khusus tanpa keyword akan jadi var
gorengan = "Bala-bala";
{
    gorengan = "combro";
}
console.log(gorengan);

// 3. const

const TTL = "10 Maret 2022";
console.log(TTL);
