class Student{
  constructor(name,lastName,birthYear){
    this.name = name;
    this.lastName = lastName;
    this.birthYear = birthYear;
    this.attendance = [];
    this.grades = [];
  }

  getAge() {
    const now = new Date().getFullYear();
    return now - this.birthYear;
  }

  present() {
    if (this.attendance.length < 25) {
    this.attendance.push(true);
    }
    else {
      console.error(`${this.name} attendance list is full!`);
    }
  }

  absent() {
    if (this.attendance.length < 25) {
    this.attendance.push(false);
    }
    else {
      console.error(`${this.name} attendance list is full!`);
    }
  }

  addGrade(grade) {
    if (this.grades.length >= 25) {
      console.error(`${this.name} grade list is full`)
      return;
    }
    grade = Number(grade);
    if (isNaN(grade)) {
      console.error('grade is not a number');
      return;
    }
    if (grade >= 0 && grade <= 100) {
      this.grades.push(grade);
      return;
    }
    else {
      console.error('Grade must be in range 1-100')
    }
  }

  summary() {
    const gradesSum = this.grades.reduce((accum, el) => {
      return accum + el; 
    })
    const attended = this.attendance.reduce((accum, el) => {
      if (el) {
        accum++
      }
      return accum;
    })
    const averageGrade = (gradesSum) ? gradesSum/this.grades.length : gradesSum;
    const averageAttend = (attended) ? attended/this.attendance.length : attended;
    let status = 'Редиска';
    if (averageGrade > 90 || averageAttend > 0.9) status = 'ПолуМолодець';
    if (averageGrade > 90 && averageAttend > 0.9) status = 'Молодець';

    console.log(`${this.name} average grade is ${averageGrade}`);
    console.log(`${this.name} attended ${attended}/${this.attendance.length} lessons, ${this.name} average attendation score is ${averageAttend}`);
    console.log(`${this.name} is ${status}`)
    return status;
  }

}

const randomizer = (student) => {
  for(let i = 0; i < 25;i++) {
    if (Math.random() < 0.5) {
      student.absent();
    }else {
      student.present();
    }
    student.addGrade(Math.floor(Math.random() * 100) + 1);
  }
}

const goodRandomizer = (student) => {
  for(let i = 0; i < 25;i++) {
    if (Math.random() < 0.1) {
      student.absent();
    }else {
      student.present();
    }
    student.addGrade(Math.floor(Math.random() * 11) + 90);
  }
}

const Entropina = new Student('Энтропина','Больцманова', 2000);
const Dionysis = new Student('Дионис', 'Бакхусов', 2003);
const Randomov = new Student('Рандомович', 'Невероятный', 2002);
const unpredictables = [Entropina, Dionysis, Randomov];
const Idealiy = new Student('Идеалий', 'Перестарательский', 2002);
const Nadezhda = new Student('Надежда', 'Препода', 2005);
const MegaMozg = new Student('Мегамозг', 'Совершенствович', 2000);
const bookWorms = [Idealiy, Nadezhda, MegaMozg];

unpredictables.forEach((student) => {
  randomizer(student);
  student.summary();
});
bookWorms.forEach((student) => {
  goodRandomizer(student);
  student.summary();
});

const Kate = new Student('Злюка', 'Вампирович', 2004);

Kate.grades = [100, 100, 100, 100, 100, 100, 98, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 98, 96, 100, 100, 98, 100, 100, 88];
Kate.attendance = Array(25).fill(true);
Kate.summary();