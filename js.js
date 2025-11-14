let students = [
  {
    name: "أحمد علي",
    age: 21,
    grade: "الأول",
    mark: { Math: 92, Science: 78, Arabic: 92, English: 82 },
  },
  {
    name: "سارة محمود",
    age: 20,
    grade: "الرابع",
    mark: { Math: 85, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "محمود الخطيب",
    age: 22,
    grade: "الأول",
    mark: { Math: 98, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "ليان خالد",
    age: 19,
    grade: "الثالث",
    mark: { Math: 92, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "آدم يوسف",
    age: 23,
    grade: "السابع",
    mark: { Math: 98, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "نوران أحمد",
    age: 18,
    grade: "الثاني",
    mark: { Math: 90, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "عبدالله حسن",
    age: 21,
    grade: "الأول",
    mark: { Math: 98, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "ريم طارق",
    age: 19,
    grade: "الثالث",
    mark: { Math: 92, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "خالد عودة",
    age: 22,
    grade: "الأول",
    mark: { Math: 98, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "سلمى سمير",
    age: 20,
    grade: "الرابع",
    mark: { Math: 85, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "ليث عمر",
    age: 18,
    grade: "الثاني",
    mark: { Math: 92, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "جنى رؤوف",
    age: 19,
    grade: "الثالث",
    mark: { Math: 90, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "نادر فؤاد",
    age: 23,
    grade: "السابع",
    mark: { Math: 98, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "رنا أيمن",
    age: 21,
    grade: "الأول",
    mark: { Math: 85, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "تيم أنور",
    age: 22,
    grade: "الأول",
    mark: { Math: 85, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "سندس عماد",
    age: 20,
    grade: "الرابع",
    mark: { Math: 90, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "يحيى سامر",
    age: 19,
    grade: "الثالث",
    mark: { Math: 98, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "مي خالد",
    age: 18,
    grade: "الثاني",
    mark: { Math: 97, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "رائد ناصر",
    age: 23,
    grade: "السابع",
    mark: { Math: 97, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "هدى عاطف",
    age: 20,
    grade: "الرابع",
    mark: { Math: 95, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "سامي عادل",
    age: 21,
    grade: "الأول",
    mark: { Math: 91, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "مروى كمال",
    age: 19,
    grade: "الثالث",
    mark: { Math: 90, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "أيهم مازن",
    age: 22,
    grade: "الأول",
    mark: { Math: 88, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "جود إبراهيم",
    age: 18,
    grade: "الثاني",
    mark: { Math: 86, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "بيان طلال",
    age: 20,
    grade: "الرابع",
    mark: { Math: 88, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "طارق هاني",
    age: 21,
    grade: "الأول",
    mark: { Math: 85, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "آية سامي",
    age: 19,
    grade: "الثالث",
    mark: { Math: 84, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "زيد عدنان",
    age: 23,
    grade: "السابع",
    mark: { Math: 90, Science: 78, Arabic: 90, English: 82 },
  },
  {
    name: "سحر فادي",
    age: 22,
    grade: "الأول",
    mark: { Math: 80, Science: 78, Arabic: 90, English: 82 },
  },
];

  function reloadPage (){
    $("#studentsContainer").empty();
    $.each(students, function (i, item) {
    $("#studentsContainer").append(`
          <div class="col-sm-6 col-md-4">
          <div class="student-card">
            <img class="student-photo img-recponsive" src="https://img.freepik.com/free-vector/vector-education-logo_779267-2078.jpg?t=st=1762982687~exp=1762986287~hmac=8b01945bc838ffe43858141275c77c3c6ed947eb45bde9b864de3b6f490ff7e0&w=1480" alt="صورة طالب">
            <div class="student-info">
              <div class="student-name">${item.name}</div>
              <div class="student-meta">الصف: <strong>${item.grade}</strong> &nbsp; • &nbsp; العمر: ${item.age} سنة</div>
              <div style="margin-top:10px">
                <span class="badge badge-role">طالب</span>
                <button class="btn btn-sm btn-primary pull-left" style="margin-right:5px " onclick="showStudentInfo (${i})"  href="#">تفاصيل</button>
                <button class="btn btn-sm btn-primary pull-left" style="margin-right:5px " onclick="editeStudentInfo (${i})"  href="#">تعديل </button>
                <button class="btn btn-sm btn-primary pull-left" onclick="deleteStudentInfo (${i})"  href="#">حذف</button>
  
              </div>
            </div>
          </div>
        </div>`);
  });
  }
  reloadPage();




function deleteStudentInfo (index){
  $("#studentsContainer").empty();
  students.splice(index , 1);
  Swal.fire({
      title: "تم حذف الطالب بنجاح",
      text: "",
      icon: "success"
    });  reloadPage();
}

function showStudentInfo(index) {
  $(".student-information").show();
  $(".student-information-inside").empty();
  $(".student-information-inside").append(`
        
        <div class="student-card">
        <img class="student-photo img-recponsive" src="https://img.freepik.com/free-vector/vector-education-logo_779267-2078.jpg?t=st=1762982687~exp=1762986287~hmac=8b01945bc838ffe43858141275c77c3c6ed947eb45bde9b864de3b6f490ff7e0&w=1480" alt="صورة طالب">
        <div class="student-info">
        <div class="student-name">${students[index].name}</div>
        <div class="student-meta">الصف: <strong>${
          students[index].grade
        }</strong> &nbsp; • &nbsp; العمر: ${students[index].age} سنة</div>
        <div style="margin-top:10px">
        <button class="btn btn-primary" id="show-student-mark">عرض العلامات</button>
        <button class="btn btn-danger" id="close-student-mark">إغلاق</button>
        </div>
        <div id="mark-info" >
        <div class="table-responsive">
        <table class="table table-bordered table-striped table-hover text-center" style="margin-top:20px ">
        <thead>
        <tr>
        <th>#</th>
        <th>اسم الطالب</th>
        <th>الصف</th>
                <th>الرياضيات</th>
                <th>العلوم</th>
                <th>اللغة العربية</th>
                <th>اللغة الإنجليزية</th>
                <th>المعدل</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                <td>${index+1}</td>
                <td>${students[index].name}</td>
                <td>${students[index].grade}</td>
                <td>${students[index].mark.Math}</td>
                <td>${students[index].mark.Science}</td>
                <td>${students[index].mark.Arabic}</td>
                <td>${students[index].mark.English}</td>
                <td>
                <span class="label-grade excellent"> ${CalcMark(index)} </span>
                </td>
                </tr>
                </tbody>
                </table>
                </div>
                </div>
                </div>
                </div>
                
                `);
  $("#mark-info").hide();
}

function CalcMark(index) {
  let total = 0;
  let marks = Object.values(students[index].mark);

  for (let m of marks) {
    total += m;
  }
  return total / marks.length;
}
$(document).ready(function () {
  $(document).on("click", "#show-student-mark", function () {
    $("#mark-info").slideToggle();
  });

  $(document).on("click", "#close-student-mark", function () {
    $(".student-information").hide();
  });

  $(".student-information").hide();
});

function filtetStudents() {
  var query = $("#searchInput").val().trim();

    var getNameOfStudent = $("#searchInput").val();
    var getGrade = $("#gradeFilter").val();
    console.log(getGrade + getNameOfStudent);
    $("#studentsContainer").empty();
    $.each(students, function (i, item) {
    var matchesQuery = query === "" || item.name.indexOf(query) !== -1;
    if (item.grade === getGrade && matchesQuery)
      $("#studentsContainer").append(`
            <div class="col-sm-6 col-md-4">
            <div class="student-card">
            <img class="student-photo img-recponsive" src="https://img.freepik.com/free-vector/vector-education-logo_779267-2078.jpg?t=st=1762982687~exp=1762986287~hmac=8b01945bc838ffe43858141275c77c3c6ed947eb45bde9b864de3b6f490ff7e0&w=1480" alt="صورة طالب">
            <div class="student-info">
                <div class="student-name">${item.name}</div>
                <div class="student-meta">الصف: <strong>${item.grade}</strong> &nbsp; • &nbsp; العمر: ${item.age} سنة</div>
                <div style="margin-top:10px">
                <span class="badge badge-role">طالب</span>
                <button class="btn btn-sm btn-primary pull-left" style="margin-right:5px " onclick="showStudentInfo (${i})"  href="#">تفاصيل</button>
                <button class="btn btn-sm btn-primary pull-left" style="margin-right:5px " onclick="editeStudentInfo (${i})"  href="#">تعديل </button>
                <button class="btn btn-sm btn-primary pull-left" onclick="deleteStudentInfo (${i})"  href="#">حذف</button>
                  </div>
            </div>
            </div>
        </div>`);
    if (getGrade === "all" && matchesQuery) {
      $("#studentsContainer").append(`
            <div class="col-sm-6 col-md-4">
            <div class="student-card">
            <img class="student-photo img-recponsive" src="https://img.freepik.com/free-vector/vector-education-logo_779267-2078.jpg?t=st=1762982687~exp=1762986287~hmac=8b01945bc838ffe43858141275c77c3c6ed947eb45bde9b864de3b6f490ff7e0&w=1480" alt="صورة طالب">
            <div class="student-info">
                <div class="student-name">${item.name}</div>
                <div class="student-meta">الصف: <strong>${item.grade}</strong> &nbsp; • &nbsp; العمر: ${item.age} سنة</div>
                <div style="margin-top:10px">
                <span class="badge badge-role">طالب</span>
                <button class="btn btn-sm btn-primary pull-left" style="margin-right:5px " onclick="showStudentInfo (${i})"  href="#">تفاصيل</button>
                <button class="btn btn-sm btn-primary pull-left" id="updateStudent" style="margin-right:5px " onclick="editeStudentInfo (${i})"  href="#">تعديل </button>
                <button class="btn btn-sm btn-primary pull-left" onclick="deleteStudentInfo (${i})"  href="#">حذف</button>
                  </div>
            </div>
            </div>
        </div>`);
    }
    console.log(matchesQuery);
  });
}
$("#gradeFilter").on("change", filtetStudents);
$("#searchInput").on("keyup", filtetStudents);
$("#searchBtn").click(filtetStudents);

$("#addStudentBtn").click(function () {
  $("#add-student").fadeToggle();
  $("#txt-stu-name").val("");
  $("#txt-stu-age").val("");
  $("#txt-stu-grade").val("");
  $("#txt-stu-mark-ar").val("");
  $("#txt-stu-mark-en").val("");
  $("#txt-stu-mark-math").val("");
  $("#txt-stu-mark-sin").val("");

});
$("#btn-add-std").click(function () {
  if ($("#txt-stu-name").val() === "" || $("#txt-stu-age").val() === "" || $("#txt-stu-grade").val() === ""
  || $("#txt-std-mark-math").val() === "" || $("#txt-std-mark-sin").val() === "" || $("#txt-std-mark-ar").val() === ""
  || $("#txt-std-mark-en").val() === ""){
      Swal.fire({
      title: "أدخل البيانات بشكل صحيح",
      text: "",
      icon: "error"
    });

  }else { 
    let addStudents = {
      name: $("#txt-stu-name").val(),
      age: $("#txt-stu-age").val(),
      grade: $("#txt-stu-grade").val(),
      mark: {
        Math: Number($("#txt-std-mark-math").val()) ,
        Science: Number($("#txt-std-mark-sin").val()),
        Arabic: Number($("#txt-std-mark-ar").val()),
        English: Number($("#txt-std-mark-en").val()),
      },
    };
    students.push(addStudents);
    $("#add-student").css({
      display: "none",
    });
    Swal.fire({
    title: "تمت الإضافة",
    title: "تمت اضافة الطالب بنجاح",
    text: "",
    icon: "success"
    });
    console.log(addStudents);
    reloadPage();
  }
});
let currentIndex = null ; 

function editeStudentInfo (index){
  currentIndex = index;
    $("#update-student").fadeToggle();
    $("#txt-stu-name-up").val(students[index].name);
    $("#txt-stu-age-up").val(students[index].age);
    $("#txt-stu-grade-up").val(students[index].grade);
    $("#txt-std-mark-ar-up").val(students[index].mark.Arabic);
    $("#txt-std-mark-en-up").val(students[index].mark.English);
    $("#txt-std-mark-sin-up").val(students[index].mark.Science);
    $("#txt-std-mark-math-up").val(students[index].mark.Science);
  }

  

  $("#update-add-std").click(function(){
    
    if ($("#txt-stu-name-up").val() === "" || $("#txt-stu-age-up").val() === "" || $("#txt-stu-grade-up").val() === ""
    || $("#txt-std-mark-math-up").val() === "" || $("#txt-std-mark-sin-up").val() === "" || $("#txt-std-mark-ar-up").val() === ""
    || $("#txt-std-mark-en-up").val() === ""){
      Swal.fire({
      title: "ادخل البيانات بشكل صحيح",
      text: "",
      icon: "error"
    });
    }else {
      students[currentIndex].name = $("#txt-stu-name-up").val();
      students[currentIndex].age = $("#txt-stu-age-up").val();
      students[currentIndex].grade = $("#txt-stu-grade-up").val();
      students[currentIndex].mark.Arabic = $("#txt-std-mark-ar-up").val();
      students[currentIndex].mark.English = $("#txt-std-mark-en-up").val();
      students[currentIndex].mark.Science = $("#txt-std-mark-sin-up").val();
      students[currentIndex].mark.Science = $("#txt-std-mark-math-up").val(); 
      Swal.fire({
      title: "تم تحديث البيانات",
      text: "",
      icon: "success"
      });
      $("#update-student").css("display","none");
      reloadPage();

    }
  })

// $(document).on("click" , $("#updateStudent"), function (){
//   $("#update-student").fadeToggle();

// })
