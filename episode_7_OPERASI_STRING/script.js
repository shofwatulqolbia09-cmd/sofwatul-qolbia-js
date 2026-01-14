// operasi string

let dataString = "abcdef";
let dataChar = dataString.charAt(0);
console.log(`character paad index 0 = ${dataChar}`);
dataChar = dataString.charAt(1);
console.log(`character paad index 1 = ${dataChar}`);
dataChar = dataString.charAt(2);
console.log(`character paad index 2 = ${dataChar}`);
dataChar = dataString.charAt(3);
console.log(`character paad index 3 = ${dataChar}`);
dataChar = dataString.charAt(4);
console.log(`character paad index 4 = ${dataChar}`);
dataChar = dataString.charAt(5);
console.log(`character paad index 5 = ${dataChar}`); // tidak ada character

//2. menyaambung string
let namaDepan = "sofwatul";
let namaBelakang = "qolbia";

let namaLengkap = namaDepan.concat(' ',namaBelakang,' si lucu');
console.log(namaLengkap);

// 3. mengambil index
console.log(namaLengkap.indexOf('s'));
console.log(namaLengkap.indexOf('b'));
console.log(namaLengkap.indexOf('q'));
console.log(namaLengkap.indexOf('a'));

// 4 substring 
let namaLengkap_9_15 = namaLengkap.substring(5,12);
console.log(namaLengkap_9_15)
console.log(namaLengkap.substring(9,15));


// 5. slice
console.log(namaLengkap.slice(9,15));
console.log(namaLengkap.slice(9,15));  // menjadi kosong

// 6. replace
namaLengkap = namaLengkap.replace('sofwatul qolbia','muhammad u');
console.log(namaLengkap);

// 7.tolower
console.log(namaLengkap.toUpperCase());
console.log(namaLengkap.toUpperCase());

// extrack data number
let dataString2 = '9';
console.log(typeof dataString2);
let dataInteger = parseInt(dataString2);
console.log(dataInteger);
console.log(typeof dataInteger);

// let dataString
let dataString3 = '9,31'
console.log(typeof dataString3)
let dataFloat = parseFloat(dataString3)
console.log(dataFloat);
console.log(typeof dataFloaf);