//Exercise #4 :
//จาก Exercise ข้อที่แล้ว บริษัทต้องการสร้างฟังก์ชันให้กับแอพลิเคชัน To-Do เพิ่มเติม
//ฟังก์ชันตัวนี้จะต้องสามารถกรองเฉพาะชื่อรายการ Todo ที่มีสถานะเป็น true
//ให้เขียนโปรแกรมที่สามารถกรองเฉพาะชื่อราย Todo ที่มีสถานะเป็น true
//กำหนดให้ใช้ Built-in Array Function (Array.filter) ในการแก้โจทย์ข้อนี้
//เมื่อโปรแกรมทำงานสำเร็จ จะแสดงผลลัพธ์ทางหน้าจอแบบนี้

const todos = [
  { topic: "Doing pre-work", completed: true },
  { topic: "Workout", completed: false },
  { topic: "Playing computer games", completed: true },
  { topic: "Relax", completed: false },
  { topic: "Clean the room", completed: true },
];

function getCompletedTodo(todos) {
  return todos.filter(todo => todo.completed); //มีเงื่อนไขเข้าถึงบางตัว
}

const result = getCompletedTodo(todos);
console.log(result);


/*Output:
	[
		{ topic: 'Doing pre-work', completed: true },
	  { topic: 'Playing computer games', completed: true },
	  { topic: 'Clean the room', completed: true }
	]
*/
