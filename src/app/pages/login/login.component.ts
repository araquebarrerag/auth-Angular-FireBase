import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioModel } from 'src/app/models/usuario.model';
import { Auth } from 'src/app/services/auth';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false
})
export class LoginComponent implements OnInit {

  usuario: UsuarioModel;
  recordarme = false;

  constructor( 
    private auth: Auth,
    private router: Router
  ) { }

  ngOnInit() {
    this.usuario = new UsuarioModel();
    if(localStorage.getItem('email')){
      this.usuario.email = localStorage.getItem('email');
      this.recordarme = true;
    }
  }

  login ( form: NgForm ){
    if(form.invalid){ return ; }
    Swal.fire({
      allowOutsideClick: false,
      text: 'Espere por favor',
      icon: 'info'
    });
    Swal.showLoading();

    this.auth.login(this.usuario)
      .subscribe({
        next: resp => {
          console.log(resp);
          Swal.close();
          if(this.recordarme){
            localStorage.setItem('email', this.usuario.email);
          }
          this.router.navigateByUrl('/home');
        },
        error: err => {
          Swal.fire({
            title: 'Error al autenticar',
            text: err.error.error.message,
            icon: 'error'
          });
          console.log(err.error.error.message)
        }
      });
  }

}
