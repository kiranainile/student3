import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SnackbarService } from 'src/app/module/snackbar';
import { IStudent } from 'src/app/module/std';

@Component({
  selector: 'app-stud-table',
  templateUrl: './stud-table.component.html'
})
export class StudentTableComponent {

  constructor(private _snackBarService: SnackbarService) {}

  @Input() studentsArr: IStudent[] = [];

  @Output() emitEditStudent = new EventEmitter<IStudent>();
  @Output() emitRemoveId = new EventEmitter<string>();

  onEdit(std: IStudent) {
    this.emitEditStudent.emit(std);
  }

  onRemove(id: string) {
    this.emitRemoveId.emit(id);

    this._snackBarService.openSnackBar(
      `Student Deleted Successfully. ID: ${id}`
    );
  }
}