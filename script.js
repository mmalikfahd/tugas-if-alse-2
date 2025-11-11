const inputtinggi = document.getElementById("input-tinggi");
const tombolcek = document.getElementById("tombol-cek");
const hasilDiv = document.getElementById("hasil");

tombolcek.addEventListener('click', function(){
    const tb = parseFloat(inputtinggi.value);

    const tbminimal = 190;

    if (tb < tbminimal){
        hasilDiv.textContent = "Masih Pendek haha";
        hasilDiv.className = "tampil tidak-layak";
        return;
    } else {
        hasilDiv.textContent = "Nahh Mantap Masuk";
        hasilDiv.className = "tampil layak"
    }

    console.log("tingginya", tb, "minimalnya", tbminimal)
});