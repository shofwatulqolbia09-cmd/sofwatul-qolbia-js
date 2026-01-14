let dataString = "data string";
console.log(dataString);

// 1. escaping string ()
let data1 = 'bia \tberkata "apa kabar orang orang?"';
console.log(data1);
let data2 = "anisa berkata \"tetap hilang arah\"";
console.log(data2);
let data3 = "bia berjalan jalan di tepi sungai, \nkerenn";
console.log(data3);

// 2. literal string (template string)
let namaDepan = "sofwatul";
let namaBelakang = "qolbia";
let umur = "16"; 
let namaLengkap = umur + " " + namaDepan + " " + namaBelakang;
console.log(namaLengkap);

let biodata = `${namaDepan} ${namaBelakang} dengan umur`;
console.log(biodata);