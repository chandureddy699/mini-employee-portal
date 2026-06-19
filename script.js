// Mini Employee Portal - Combined Final Challenge
const employee = {
  name: prompt("Enter Employee Name:", "Naveen") || "Naveen",
  id: prompt("Enter Employee ID:", "EMP101") || "EMP101",
  department: prompt("Enter Department:", "Development") || "Development",
  experience: Number(prompt("Enter Experience (years):", "3")) || 3,
  salary: Number(prompt("Enter Salary:", "50000")) || 50000,
  attendance: Number(prompt("Enter Attendance (%):", "92")) || 92,
  companyName: "Stackly IT",
  location: "Coimbatore"
};

const skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];
const bonus = 5000;
const finalSalary = employee.salary + bonus;
const examStatus = employee.attendance >= 75 ? "Eligible" : "Not Eligible";

const username = prompt("Enter login username:", "admin") || "";
const password = prompt("Enter login password:", "12345") || "";
const loginStatus = username === "admin" && password === "12345" ? "Success" : "Failed";

const wantsPortal = confirm("Do you want to view the Employee Portal summary?");
if (wantsPortal) {
  alert(`Welcome ${employee.name} to the Employee Portal!`);
} else {
  alert("Thank you. You can open the portal again later.");
}

console.log("==============================");
console.log("      EMPLOYEE PORTAL");
console.log("==============================");
console.log(`\nEmployee Name : ${employee.name}`);
console.log(`\nEmployee ID   : ${employee.id}`);
console.log(`\nDepartment    : ${employee.department}`);
console.log(`\nExperience    : ${employee.experience} Years`);
console.log(`\nSalary        : ₹${employee.salary}`);
console.log(`\nBonus         : ₹${bonus}`);
console.log(`\nFinal Salary  : ₹${finalSalary}`);
console.log(`\nSkills        : ${skills.join(", ")}`);
console.log(`\nAttendance    : ${employee.attendance}%`);
console.log(`\nExam Status   : ${examStatus}`);
console.log(`\nLogin Status  : ${loginStatus}`);
console.log(`\nCompany       : ${employee.companyName}`);
console.log(`\nLocation      : ${employee.location}`);
