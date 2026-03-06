/*
PHÂN TÍCH
QUẢN LÝ CÔNG VIỆC
CÓ DANH SÁCH TẤT CẢ CÁC CÔNG VIỆC _ CẦN GÌ ĐỂ QUẢN LÝ DANH SÁCH CÔNG VIỆC ==> MẢNG
TỪNG CÔNG VIỆC ==> DÙNG OBJECT LƯU THÔNG 1 CÔNG VIỆC CỤ THỂ (ID, NAME, STATUS)

THÊM CÔNG VIỆC
+B1: tạo sự kiện khi người dùng nhấn vào nút thêm
+B2: lấy giá trị thông tin người dùng nhập trong ô input
+B3: tạo đối tượng công việc
+B4: tạo mảng chứa danh sách tất cả công việc rồi push công việc mới vào
+B5: tạo hàm để render danh sách công việc

***********************
XÓA CÔNG VIỆC
B1: lấy thông tin công việc cần xóa
B2:
B3:
B4:
*/
let tasks = [];
// hàm thêm công việc mới
function addTask() {
    console.log("thêm công việc mới!")
    // lấy element
    let elementInput = document.getElementById("task_name");
    // console.log("kết quả", elementInput.value);
    if (elementInput.value.trim() == "") {
        alert("Tên công việc không để trống")
        return;
    }
    let task = {
        id: Math.floor(Math.random() * 999999) + Date.now(),
        name: elementInput.value,
        status: false,
    };
    // console.log("task",task);

    if (flag == -1) {
        tasks.push(task);

        // gọi hàm render để hiển thị danh sách công việc
        renderTasks();
        elementInput.value = "";
    } else {
        console.log("sửa");
        let newTaskName=document.getElementById("task_name").value;
        
    }

}

// tạo hàm hiển thị danh sách công việc
function renderTasks() {
    let str = "";
    for (let i = 0; i < tasks.length; i++) {
        let checked = "";
        if (tasks[i].status) {
            checked = "checked"
        } else {
            checked = ""
        }
        str += `<li>
            <input type="checkbox" ${checked} onclick="selectInput(${i})>
                <span class="${tasks[i].name} "active" : " ${tasks[i].name}
            <button>sửa</button>
            <button onclick="deleteTask(${tasks[i].id})">xóa</button>
        </li>`
    }
    // lấy elementUI
    document.getElementById("list").innerHTML = str;
}
// tạo hàm đi xóa công việc
function deleteTask(id_task) {
    console.log("xóa công việc", id_task);
    let confirm_delete = confirm("Bnaj có chắc chắn muốn xóa công việc này",
    );
    if (confirm_delete) {
        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id == id_task) {
                tasks.splice(i, 1);
                renderTasks();
            }

        }
    }
}

//tạo hàm khi người dùng nhấn vào input type= "checkbox"
function selectInput(index) {
    console.log("index", index);
    tasks[index].status = !tasks[index].status;
    console.log("tasks", tasks);
    renderTasks();
}
// function sửa công việc





















let jobs = [
    {
        id: 1,
        email: "@hoa"
    },
    {
        id: 2,
        email: "@hoa"
    },
    {
        id: 3,
        email: "@hoa"
    },
    {
        id: 4,
        email: "@hoa"
    },
]


















let obj = {
    name: "hoa",
    email: "@hoa"
}