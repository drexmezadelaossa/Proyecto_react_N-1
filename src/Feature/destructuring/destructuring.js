// ===== DATOS =====
const persona = {
    nombre: "Andres Mauricio Meza",
    edad: 20,
    ciudad: "Bogotá",
    profesion: "Aprendiz de Software"
};

// ===== FUNCIÓN BOTÓN =====
document.getElementById("mostrarBtn").addEventListener("click", () => {

    // ===== DESTRUCTURING =====
    const { nombre, edad, ciudad, profesion } = persona;

    // ===== MOSTRAR EN HTML =====
    document.getElementById("resultado").innerHTML = `
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Edad:</strong> ${edad}</p>
        <p><strong>Ciudad:</strong> ${ciudad}</p>
        <p><strong>Profesión:</strong> ${profesion}</p>
    `;
});
