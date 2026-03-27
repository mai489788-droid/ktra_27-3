
let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editId = null;

const tableBody = document.getElementById("tableBody");

function saveData() {
  localStorage.setItem("employees", JSON.stringify(employees));
}


function formatDate(dateString) {
  if (!dateString) return "";
  let d = new Date(dateString);
  let day = String(d.getDate()).padStart(2, "0");
  let month = String(d.getMonth() + 1).padStart(2, "0");
  let year = d.getFullYear();
  return `${day}/${month}/${year}`;
}


function render() {
  let keyword = document.getElementById("searchInput").value.toLowerCase();
  let sortValue = document.getElementById("sortSelect").value;


  let filteredList = employees.filter(e =>
    e.name.toLowerCase().includes(keyword) ||
    e.email.toLowerCase().includes(keyword)
  );


  if (sortValue === "name_asc") {
    filteredList.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortValue === "dob_asc") {
    filteredList.sort((a, b) => new Date(a.dob) - new Date(b.dob));
  }

  tableBody.innerHTML = "";

  filteredList.forEach((emp, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${emp.name}</td>
        <td>${formatDate(emp.dob)}</td>
        <td>${emp.email}</td>
        <td>${emp.address}</td>
        <td>
          <button onclick="editEmp(${emp.id})">Sửa</button>
          <button onclick="deleteEmp(${emp.id})">Xóa</button>
        </td>
      </tr>
    `;
  });
}

document.getElementById("btnSubmit").onclick = function(e) {
  e.preventDefault();

  let name = document.getElementById("inputName").value.trim();
  let dob = document.getElementById("inputDob").value;
  let email = document.getElementById("inputEmail").value.trim();
  let address = document.getElementById("inputAddress").value.trim();


  if (!name || !dob || !email) {
    alert("Vui lòng nhập đầy đủ Tên, Ngày sinh và Email!");
    return;
  }

  if (editId) {

    let index = employees.findIndex(e => e.id === editId);
    employees[index] = { id: editId, name, dob, email, address };
    alert("Cập nhật thành công!");
    editId = null; 
  } else {
  
    let newEmp = {
      id: Date.now(),
      name, dob, email, address
    };
    employees.push(newEmp);
    alert("Thêm nhân viên thành công!");
  }

  saveData();    
  resetForm();   
  render();    
};


function editEmp(id) {
  let emp = employees.find(e => e.id === id);
  if (emp) {
    document.getElementById("inputName").value = emp.name;
    document.getElementById("inputDob").value = emp.dob;
    document.getElementById("inputEmail").value = emp.email;
    document.getElementById("inputAddress").value = emp.address;

    editId = id;
    document.getElementById("formTitle").innerText = "Cập nhật thông tin";
    document.getElementById("btnSubmit").innerText = "Cập nhật";
  }
}

function deleteEmp(id) {
  if (confirm("Bạn có chắc chắn muốn xóa không?")) {
    employees = employees.filter(e => e.id !== id);
    saveData();
    render();
  }
}

function resetForm() {
  document.getElementById("inputName").value = "";
  document.getElementById("inputDob").value = "";
  document.getElementById("inputEmail").value = "";
  document.getElementById("inputAddress").value = "";
  document.getElementById("formTitle").innerText = "Thêm nhân viên mới";
  document.getElementById("btnSubmit").innerText = "Thêm nhân viên";
  editId = null;
}


document.getElementById("searchInput").oninput = render;
document.getElementById("sortSelect").onchange = render;


render();