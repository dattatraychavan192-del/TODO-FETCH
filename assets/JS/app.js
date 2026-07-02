const cl = console.log;

const todoForm = document.getElementById("todoForm");
const title = document.getElementById("title");
const userId = document.getElementById("userId");
const completed = document.getElementById("completed");
const addButton = document.getElementById("addButton");

const updateButton = document.getElementById("updateButton");
const todoContainer = document.getElementById("todoContainer");

let baseUrl = "https://jsonplaceholder.typicode.com";
let postUrl = `${baseUrl}/todos`;

let postArr = [];

function tooltip() {
  $(function () {
    $('[data-toggle="tooltip"]').tooltip();
  });
}

function snackbar(msg, icon) {
  Swal.fire({
    title: msg,
    icon: icon,
    timer: 2000,
  });
}

const spinner = document.getElementById("spinner");

function fetchData() {
  spinner.classList.remove("d-none");

  fetch(postUrl, {
    method: "GET",
    headers: {
      "content-type": "application/type",
    },
  })
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      creatCards(data);
      tooltip();
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

fetchData();

function creatCards(arr) {
  let result = "";
  arr.forEach((ele) => {
    result += `
    <div class="col-md-3 mt-4" id="${ele.id}">
    <div class="card">
      <div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.title}">${ele.title}</div>
      <div class="card-body">
        <p>${ele.userId}</p>
        <h6>${ele.completed}</h6>
      </div>
      <div class="card-footer d-flex justify-content-between">
      <button class="btn border-warning" onclick="onEdit(this)"><i class="fa-solid text-warning fa-pen-to-square"></i></button>
      <button class="btn border-danger" onclick="onDelete(this)"><i class="fa-solid text-danger fa-trash"></i></button>
    </div>
    </div>
  </div>
    `;
  });

  todoContainer.innerHTML = result;
}

function onSubmit(eve) {
  eve.preventDefault();

  spinner.classList.add("d-none");

  let newObj = {
    title: title.value,
    userId: userId.value,
    completed: completed.value,
  };

  fetch(postUrl, {
    method: "POST",
    headers: {
      "content-type": "application/type",
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      }
    })
    .then((data) => {
      newObj.id = data.id;
      creatSingleCard(newObj);
      tooltip();
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function creatSingleCard(newObj) {
  let div = document.createElement("div");

  div.className = "col-md-3 mt-4";
  div.id = newObj.id;
  div.innerHTML = `
  
  <div class="card">
  <div class="card-header" data-toggle="tooltip" data-placement="top" title="${newObj.title}">${newObj.title}</div>
  <div class="card-body">
    <p>${newObj.userId}</p>
    <h6>${newObj.completed}</h6>
  </div>
  <div class="card-footer d-flex justify-content-between">
  <button class="btn border-warning" onclick="onEdit(this)"><i class="fa-solid text-warning fa-pen-to-square"></i></button>
  <button class="btn border-danger" onclick="onDelete(this)"><i class="fa-solid text-danger fa-trash"></i></button>
</div>
</div>
  `;

  todoContainer.prepend(div);

  snackbar(`New post Add with Id ${newObj.id} successfully`, "success");
}

function onEdit(ele) {
  spinner.classList.remove("d-none");

  let editId = ele.closest(".col-md-3").id;
  localStorage.setItem("editId", editId);

  let editUrl = `${postUrl}/${editId}`;

  fetch(editUrl, {
    method: "GET",
    headers: {
      "content-type": "application/type",
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      }
    })
    .then((data) => {
      title.value = data.title;
      userId.value = data.userId;
      completed.value = data.completed;

      addButton.classList.add("d-none");
      updateButton.classList.remove("d-none");

      todoForm.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function updateCard() {
  spinner.classList.remove("d-none");

  let updateObj = {
    title: title.value,
    userId: userId.value,
    completed: completed.value,
  };

  let updateId = localStorage.getItem("editId");

  let updateUrl = `${postUrl}/${updateId}`;

  fetch(updateUrl, {
    method: "PATCH",
    body: JSON.stringify(updateObj),
    headers: {
      "content-type": "application/type",
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("Something went wrong");
      }
    })
    .then((data) => {
      updateObj.id = data.id;
      updateOnUI(updateObj);
      tooltip();
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function updateOnUI(updateObj) {
  let updateId = localStorage.getItem("editId");

  let div = document.getElementById(updateId);
  div.className = "col-md-3 mt-4";
  div.id = updateObj.id;
  div.innerHTML = `
        <div class="card">
        <div class="card-header" data-toggle="tooltip" data-placement="top" title="${updateObj.title}">${updateObj.title}</div>
        <div class="card-body">
          <p>${updateObj.userId}</p>
          <h6>${updateObj.completed}</h6>
        </div>
        <div class="card-footer d-flex justify-content-between">
        <button class="btn border-warning" onclick="onEdit(this)"><i class="fa-solid text-warning fa-pen-to-square"></i></button>
        <button class="btn border-danger" onclick="onDelete(this)"><i class="fa-solid text-danger fa-trash"></i></button>
      </div>
      </div>`;

  addButton.classList.remove("d-none");
  updateButton.classList.add("d-none");
  div.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  todoForm.reset();

  snackbar(`Post Update with Id ${updateObj.id} successfully`, "success");
}

function onDelete(ele) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#00a2ff",
    cancelButtonColor: "rgb(255, 0, 0)",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      spinner.classList.remove("d-none");

      let deleteId = ele.closest(".col-md-3").id;
      localStorage.setItem("deleteId", deleteId);

      let deleteUrl = `${postUrl}/${deleteId}`;

      fetch(deleteUrl, {
        method: "DELETE",
        headers: {
          "content-type": "application/type",
        },
      })
        .then((res) => {
          if (res.ok) {
            return res.json();
          }
        })
        .then((err) => {
          let deleteId = localStorage.getItem("deleteId");
          document.getElementById(deleteId).remove();
          snackbar(
            `Delete todo with ID ${deleteId} successfully...`,
            "success",
          );
        })
        .catch((err) => {
          snackbar(err, "error");
        })
        .finally(() => {
          spinner.classList.add("d-none");
        });
    } else {
      spinner.classList.add("d-none");
    }
  });
}

todoForm.addEventListener("submit", onSubmit);

updateButton.addEventListener("click", updateCard);
