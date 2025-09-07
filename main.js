let contacts = [];

function isValidName(name) {
    return /^[a-zA-Zа-яА-ЯёЁ\s]+$/.test(name);
}
function isValidNumber(number) {
    return /^[0-9]+$/.test(number);
}

    // Функция для отображения списка
function renderContacts() {
    let contactsDiv = document.getElementById("contacts");
    contactsDiv.innerHTML = "";

    contacts.forEach((c, index) => {
    contactsDiv.innerHTML += `
        <div class="contact">
        <div class="contact-info">
            <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png">
            <div>
            <b>${c.name}</b><br>
            <small>${c.number}</small>
            </div>
        </div>
        <div class="actions">
            <button class="edit" onclick="editContact(${index})">✏️</button>
            <button class="delete" onclick="deleteContact(${index})">🗑️</button>
         </div>
        </div>
    `;
    });
}

function addContact() {
    let name = document.getElementById("name").value.trim();
    let number = document.getElementById("number").value.trim();

    if (!isValidName(name)) {
      alert("Ошибка: имя должно содержать только буквы!");
      return;
    }
    if (!isValidNumber(number)) {
      alert("Ошибка: номер должен содержать только цифры!");
      return;
    }

    contacts.push({ name, number });
    document.getElementById("name").value = "";
    document.getElementById("number").value = "";

    renderContacts();
}

    function editContact(index) {
      let newName = prompt("Введите новое имя:", contacts[index].name);
      let newNumber = prompt("Введите новый номер:", contacts[index].number);

      if (!isValidName(newName)) {
        alert("Ошибка: имя должно содержать только буквы!");
        return;
      }
      if (!isValidNumber(newNumber)) {
        alert("Ошибка: номер должен содержать только цифры!");
        return;
      }

      contacts[index] = { name: newName, number: newNumber };
      renderContacts();
    }

function deleteContact(index) {
    contacts.splice(index, 1);
    renderContacts();
}