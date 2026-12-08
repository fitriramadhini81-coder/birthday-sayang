
const musik = document.getElementById("musik");

// MENCOBA MEMUTAR MUSIK OTOMATIS
window.addEventListener("load", function() {

    musik.volume = 0.7;

    musik.play().catch(function() {
        console.log(
            "Autoplay diblokir. Tekan tombol kejutan untuk memutar musik."
        );
    });

});

// TOMBOL KEJUTAN
function bukaKejutan() {

    musik.play().catch(function(error) {
        console.log("Musik belum dapat diputar:", error);
    });

    document.getElementById("ucapan").scrollIntoView({
        behavior: "smooth"
    });

}
