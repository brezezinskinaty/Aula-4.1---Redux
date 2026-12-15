import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

import { auth, db } from './firebaseConfig';

export const EXIGIR_EMAIL_VERIFICADO = false;

async function enviarVerificacao(user) {
  try {
    await sendEmailVerification(user);
  } catch (erro) {
    console.warn('E-mail de verificação não enviado:', erro.code);
  }
}

export function useAuthService() {
  async function cadastrar({ nome, contato, email, senha }) {
    const { user } = await createUserWithEmailAndPassword(auth, email, senha);
    try {
      await updateProfile(user, { displayName: nome });
      await setDoc(doc(db, 'usuarios', user.uid), { nome, contato });
    } finally {
      await enviarVerificacao(user);
      await signOut(auth);
    }
  }

  async function entrar(email, senha) {
    const { user } = await signInWithEmailAndPassword(auth, email, senha);
    if (EXIGIR_EMAIL_VERIFICADO && !user.emailVerified) {
      await enviarVerificacao(user);
      await signOut(auth);
      const erro = new Error('E-mail não verificado');
      erro.code = 'app/email-nao-verificado';
      throw erro;
    }
  }

  function sair() {
    return signOut(auth);
  }

  return { cadastrar, entrar, sair };
}