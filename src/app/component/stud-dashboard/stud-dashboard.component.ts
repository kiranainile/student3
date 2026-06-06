import { Component } from '@angular/core';
import { IStudent } from 'src/app/module/std';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './stud-dashboard.component.html'
})
export class StudentDashboardComponent {
  editStudentObj!: IStudent;

  studentsArr: IStudent[] = [
    {
     stdId: '201',
    fname: 'Aarav',
    lname: 'Patil',
    email: 'aarav.patil@gmail.com',
    contact: 9876543201,
  },
  {
    stdId: '202',
    fname: 'Priya',
    lname: 'Sharma',
    email: 'priya.sharma@gmail.com',
    contact: 9876543202,
  },
  {
    stdId: '203',
    fname: 'Rahul',
    lname: 'Verma',
    email: 'rahul.verma@gmail.com',
    contact: 9876543203,
  },
  {
    stdId: '204',
    fname: 'Sneha',
    lname: 'Kulkarni',
    email: 'sneha.kulkarni@gmail.com',
    contact: 9876543204,
  },
   
  ];

  getNewStudent(std: IStudent) {
    this.studentsArr.push(std);
  }

  getEditStudent(std: IStudent) {
    this.editStudentObj = std;
  }

  getUpdatedStudent(updatedStd: IStudent) {
    let index = this.studentsArr.findIndex(s => s.stdId === updatedStd.stdId);
    this.studentsArr[index] = updatedStd;
  }

  getRemoveId(id: string) {
    this.studentsArr = this.studentsArr.filter(s => s.stdId !== id);
  }
}