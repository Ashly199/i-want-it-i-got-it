import { Injectable, inject } from '@angular/core';
import { Auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, user } from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc } from '@angular/fire/firestore';
import { Preferences } from '@capacitor/preferences';
import { Usuario } from '../models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);

  currentUser$ = user(this.auth);

  async registrar(nombre: string, correo: string, password: string): Promise<void> {
    const credencial = await createUserWithEmailAndPassword(this.auth, correo, password);
    const usuario: Usuario = {
      uid: credencial.user.uid,
      nombre,
      correo,
      rol: 'comprador',
      fechaRegistro: new Date()
    };
    await setDoc(doc(this.firestore, 'usuarios', credencial.user.uid), usuario);
    await this.guardarSesionLocal(usuario);
  }

  async login(correo: string, password: string): Promise<Usuario> {
    const credencial = await signInWithEmailAndPassword(this.auth, correo, password);
    const docRef = doc(this.firestore, 'usuarios', credencial.user.uid);
    const snap = await getDoc(docRef);
    const usuario = snap.data() as Usuario;
    await this.guardarSesionLocal(usuario);
    return usuario;
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
    await Preferences.remove({ key: 'usuario' });
  }

  async obtenerSesionLocal(): Promise<Usuario | null> {
    const { value } = await Preferences.get({ key: 'usuario' });
    return value ? JSON.parse(value) : null;
  }

 private async guardarSesionLocal(usuario: Usuario): Promise<void> {
    await Preferences.set({ key: 'usuario', value: JSON.stringify(usuario) });
  }
}