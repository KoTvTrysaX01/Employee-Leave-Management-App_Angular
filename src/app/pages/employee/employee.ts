import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee {

  constructor(private http: HttpClient){}

    onLogin(obj:any){
      return this.http.post("https://freeapi.miniprojectideas.com/api/EmployeeLeave/Login", obj)
    
  }
}
