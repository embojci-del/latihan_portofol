function kirimPesan() {
    const name = document.getElementById("name").value;
    const message = document.getElementById("message").value;

    if (name === "" || message === ""){
        alert("Harap isi semua field!");
    } else {
        alert("Terima kasih," + name + "! Pesan kamu sudah terkirim");
   
        document.getElementById("name").value ="";
        document.getElementById("message").value ="";
   
    }
}