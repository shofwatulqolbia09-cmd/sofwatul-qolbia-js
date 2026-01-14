let nama_depan, nama_belakang, nama_Lengkap;


document.getElementById("button_merge").onclick = function(){
    nama_depan = document.getElementById("nama_depan").value;
    nama_belakang = document.getElementById("nama_belakang").value;
    nama_Lengkap = nama_depan + " " + nama_belakang;
    console.log("nama_Lengkap");
    
    document.getElementById("nama_Lengkap").textContent = nama_Lengkap;
};