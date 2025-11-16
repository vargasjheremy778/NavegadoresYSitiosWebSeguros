document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".report-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Obtener valores del formulario
    const url = document.getElementById("url").value;
    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const descripcion = document.getElementById("descripcion").value;

    // URL de tu script de Google Apps Script
    const scriptURL = "https://script.google.com/macros/s/AKfycbzwULCwcoLuaQqP2vdFIh1-QJhHTh_lfFFAIgbIJMAMg0FT2jIZsUNY-iy1uEjd8qTVVA/exec";

    const button = form.querySelector("button[type='submit']");
    const originalText = button.textContent;
    button.textContent = "Enviando...";
    button.disabled = true;

    // Usar FormData en lugar de JSON
    const formData = new FormData();
    formData.append('url', url);
    formData.append('nombre', nombre);
    formData.append('correo', correo);
    formData.append('descripcion', descripcion);

    // Usar fetch en lugar de XMLHttpRequest
    fetch(scriptURL, {
      method: 'POST',
      body: formData
    })
    .then(response => {
      console.log("Status:", response.status);
      return response.text();
    })
    .then(data => {
      console.log("Respuesta:", data);
      
      let response;
      try {
        response = JSON.parse(data);
      } catch (e) {
        console.error("Error parseando respuesta:", e);
        // Si no es JSON, asumir éxito si la respuesta contiene "success"
        if (data.includes("success") || data.includes("éxito")) {
          alert("✅ Reporte enviado exitosamente");
          form.reset();
        } else {
          alert("❌ Error en la respuesta del servidor");
        }
        button.textContent = originalText;
        button.disabled = false;
        return;
      }
      
      if (response.status === "success") {
        alert("✅ " + response.message);
        form.reset();
      } else {
        alert("❌ " + response.message);
      }
      
      button.textContent = originalText;
      button.disabled = false;
    })
    .catch(error => {
      console.error("Error:", error);
      alert("❌ Error de conexión. Intenta nuevamente.");
      button.textContent = originalText;
      button.disabled = false;
    });
  });
});