import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { SnackbarService } from 'src/app/module/snackbar';
import { IStudent } from 'src/app/module/std';

@Component({
  selector: 'app-student-form',
  templateUrl: './stud-form.component.html'
})
export class StudentFormComponent implements OnChanges {

  constructor(private _snackBarService: SnackbarService) {}

  @ViewChild('fname') fname!: ElementRef;
  @ViewChild('lname') lname!: ElementRef;
  @ViewChild('email') email!: ElementRef;
  @ViewChild('contact') contact!: ElementRef;

  @Input() editStudentObj!: IStudent;

  @Output() emitNewStudent = new EventEmitter<IStudent>();
  @Output() emitUpdateStudent = new EventEmitter<IStudent>();

  isInEditMode: boolean = false;
  editId!: string;

  ngOnChanges(changes: SimpleChanges): void {
    if (this.editStudentObj) {
      this.isInEditMode = true;
      this.editId = this.editStudentObj.stdId;

      setTimeout(() => {
        this.fname.nativeElement.value = this.editStudentObj.fname;
        this.lname.nativeElement.value = this.editStudentObj.lname;
        this.email.nativeElement.value = this.editStudentObj.email;
        this.contact.nativeElement.value = this.editStudentObj.contact;
      });
    }
  }

  onAddStudent() {
    const newStd: IStudent = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      email: this.email.nativeElement.value,
      contact: +this.contact.nativeElement.value,
      stdId: Date.now().toString()
    };

    this.emitNewStudent.emit(newStd);

    this._snackBarService.openSnackBar('Student Added Successfully');

    this.clearForm();
  }

  onUpdateStudent() {
    const updatedStd: IStudent = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      email: this.email.nativeElement.value,
      contact: +this.contact.nativeElement.value,
      stdId: this.editId
    };

    this.emitUpdateStudent.emit(updatedStd);

   this._snackBarService.openSnackBar(
  `Student with ${updatedStd.stdId} Updated Successfully`
);

    this.clearForm();
    this.isInEditMode = false;
  }

  clearForm() {
    this.fname.nativeElement.value = '';
    this.lname.nativeElement.value = '';
    this.email.nativeElement.value = '';
    this.contact.nativeElement.value = '';
  }
}