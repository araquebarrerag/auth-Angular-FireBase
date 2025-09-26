import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { UsuarioModel } from '../models/usuario.model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private url = 'https://identitytoolkit.googleapis.com/v1/';
  private apiKey = 'AIzaSyAib-ubeJHM0EbV1VAZoJNqOnQgyQ5VZL4';

  userToken: string;
  
  //Crear nuevo usuario
  // https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=[API_KEY]

  //Login
  //https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=[API_KEY]

  constructor(
    private http: HttpClient
  ){
    this.leerToken();
  }

  logout(){
    localStorage.removeItem('token');
  }

  login(usuario: UsuarioModel){
    
    const autdData = {
      ...usuario,
      returnSecureToken: true
    };
    
    return this.http.post(
      `${this.url}accounts:signInWithPassword?key=${this.apiKey}`,
      autdData
    ).pipe(
      map(resp => {
        this.guardartoken(resp['idToken'], resp['expiresIn']);
        return resp;
      })
    );
    
  }

  nuevoUsuario(usuario: UsuarioModel){
    
    const autdData = {
      ...usuario,
      returnSecureToken: true
    };

    return this.http.post(
      `${this.url}accounts:signUp?key=${this.apiKey}`,
      autdData
    ).pipe(
      map(resp => {
        this.guardartoken(resp['idToken'], resp['expiresIn']);
        return resp;
      })
    );
    
  }

  private guardartoken( idToken: string, seconds: number ){
    this.userToken = idToken;
    localStorage.setItem('token', idToken);

    let hoy = new Date();
    hoy.setSeconds(seconds);

    localStorage.setItem('expira', hoy.getTime().toString());
  }

  leerToken(){
    if(localStorage.getItem('token')){
      this.userToken = localStorage.getItem('token')
    } else {
      this.userToken = "";
    }

    return this.userToken;
  }

  estaAutenticado(): boolean {
    if(this.userToken.length){
      return false;
    }

    const expira = Number(localStorage.getItem('expira'));
    const expiraDate = new Date();
    expiraDate.setTime(expira)
    if(expiraDate > new Date()){
      return true;
    } else {
      return false;
    }
  }

}
