if (window.DeviceOrientationEvent) {
    window.addEventListener("deviceorientation", function(giroscopio){
        let grados = giroscopio.alpha; //alpha interactua con grados

        if (grados != null) {

            let imprimirGrados = Math.round(grados);

            document.getElementById("grados").textContent = imprimirGrados;

            document.getElementById("flecha").style.transform = "rotate(" + imprimirGrados + "grados)";
            
        }
    })
}else{
    alert("Dispositivo NO compatible");
    document.body.innerHTML = "<h1>DISPOSITIVO NO COMPATIBLE</h1>";
} 