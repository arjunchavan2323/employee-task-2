import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'employee-task-2';

@ViewChild('employeeform') employeeform!:NgForm

  onsubmitd(){
     if(this.employeeform.invalid){
      this.employeeform.control.markAllAsTouched
      console.log(this.employeeform.control.markAllAsTouched());
      
     }else{
      this.employeeform.reset()
     }
  }

  LeaveArr=[
    "Casual",
"Sick",
"Annual",
"Maternity",
"Paternity",
"Bereavement",
"Compensatory",
"Study",
"Unpaid",,
"Sabbatical"
  ]
}
