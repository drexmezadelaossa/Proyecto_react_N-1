const validateForm = () => {
    let email = document.getElementById("email").value;
    let name = document.getElementById("nombre").value;
    let doc = document.getElementById("documento").value;
  
    // Normalizar (evita duplicados por espacios o mayúsculas)
    email = email.trim().toLowerCase();
    name = name.trim();
    doc = doc.trim();
  
    if (email === "" || name === "" || doc === "") {
      alert("Por favor, complete todos los campos obligatorios.");
      return false;
    }
  
    /*
     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Por favor, ingrese un correo electrónico válido.");
      return false;
    }
    */
  
    if (!email.includes("@")) {
      alert("Por favor, ingrese un correo electrónico válido.");
      return false;
    }
  
    //Validación de documento y correo electrónico (que sean únicos)
    //  Obtener lista desde localStorage (si ya la tienes en una variable global listData, usa esa)
    const listData = JSON.parse(localStorage.getItem("listData")) || [];
  
    //  Validar correo único
    const emailExiste = listData.some(
      (item) => (item.email || "").trim().toLowerCase() === email,
    );
    if (emailExiste) {
      alert("Este correo electrónico ya está registrado. Por favor, use otro.");
      return false;
    }
  
    //  Validar documento único
    const docExiste = listData.some(
      (item) => (item.documento || "").trim() === doc,
    );
    if (docExiste) {
      alert("Este documento ya está registrado. Por favor, verifique el número.");
      return false;
    }
  
    return true;
  };
  
  const showData = () => {
    let listData;
    if (localStorage.getItem("listData") == null) {
      listData = [];
    } else {
      listData = JSON.parse(localStorage.getItem("listData"));
    }
    let html = "";
  
    listData.forEach(function (element, index) {
      html += `<tr>
                      <td>${element.email}</td>
                      <td>${element.name}</td>
                      <td>${element.doc}</td>
                      <td><div class="btn-group btn-group-sm" role="group">
                      <button class="btn btn-warning" type="button" onclick="updateData('${index}')"><i class="bi bi-pencil"></i> Editar</button>
                      <button class="btn btn-danger" type="button" onclick="deleteData('${index}')"><i class="bi bi-trash"></i> Eliminar</button></div></td>
                  </tr>`;
    });
    document
      .getElementById("tableData")
      .getElementsByTagName("tbody")[0].innerHTML = html;
  };
  
  //Create Data
  document.onload = showData();
  
  const addData = () => {
    if (validateForm() == true) {
      let email = document.getElementById("email").value;
      let name = document.getElementById("nombre").value;
      let doc = document.getElementById("documento").value;
  
      let listData;
      if (localStorage.getItem("listData") == null) {
        listData = [];
      } else {
        listData = JSON.parse(localStorage.getItem("listData"));
      }
      listData.push({
        email: email,
        name: name,
        doc: doc,
      });
      localStorage.setItem("listData", JSON.stringify(listData));
  
      showData();
  
      document.getElementById("email").value = "";
      document.getElementById("nombre").value = "";
      document.getElementById("documento").value = "";
    }
  };
  
  /*delete */
  function deleteData(index) {
    var listData;
    if (localStorage.getItem("listData") == null) {
      listData = [];
    } else {
      listData = JSON.parse(localStorage.getItem("listData"));
    }
  
    listData.splice(index, 1);
    localStorage.setItem("listData", JSON.stringify(listData));
    showData();
  }
  
  /*update */
  
  function updateData(index) {
    document.getElementById("btnAdd").style.display = "none";
    document.getElementById("btnUpdate").style.display = "block";
  
    var listData;
    if (localStorage.getItem("listData") == null) {
      listData = [];
    } else {
      listData = JSON.parse(localStorage.getItem("listData"));
    }
  
    document.getElementById("email").value = listData[index].email;
    document.getElementById("nombre").value = listData[index].name;
    document.getElementById("documento").value = listData[index].doc;
  
    document.querySelector("#btnUpdate").onclick = function () {
      if (validateForm() == true) {
        listData[index].email = document.getElementById("email").value;
        listData[index].name = document.getElementById("nombre").value;
        listData[index].doc = document.getElementById("documento").value;
  
        localStorage.setItem("listData", JSON.stringify(listData));
        showData();
  
        document.getElementById("email").value = "";
        document.getElementById("nombre").value = "";
        document.getElementById("documento").value = "";
  
        document.getElementById("btnAdd").style.display = "block";
        document.getElementById("btnUpdate").style.display = "none";
      }
    };
  }
  