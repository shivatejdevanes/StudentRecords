let studentregForm = document.getElementById("studentregForm");

studentregForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    let fname = e.target.fristName.value;
    let lname = e.target.lastName.value;
    let email = e.target.email.value;
    let age = e.target.age.value;
    let mobile = e.target.mobile.value;
    let course = e.target.course.value;
    // console.log(` First Name =${fname}
    //               Last Name = ${lname}
    //               Email = ${email}
    //               age = ${age}
    //               mobile = ${mobile}
    //               course = ${course}
    //     `) 

    localStorage.setItem("StudentData",JSON.stringify([{fname,lname,email,age,mobile,course}]));
    alert("Save Completed");
})