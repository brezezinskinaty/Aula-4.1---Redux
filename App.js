import { StatusBar } from 'expo-status-bar';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { ActivityIndicator, PaperProvider } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import PageLogin from './src/pages/PageLogin';
import PagePerfil from './src/pages/PagePerfil';
import { auth, db } from './src/services/firebaseConfig';
import { EXIGIR_EMAIL_VERIFICADO } from './src/services/useAuthService';
import { setUsuario } from './src/store/usuarioSlice';

export default function App() {
  const dispatch = useDispatch();
  const usuario = useSelector((state) => state.usuario.dados);
  const [verificando, setVerificando] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, async (user) => {
      console.log('Usuário:', user?.email ?? 'ninguém');

      if (!user || (EXIGIR_EMAIL_VERIFICADO && !user.emailVerified)) {
        dispatch(setUsuario(null));
        setVerificando(false);
        return;
      }

      const dados = {
        uid: user.uid,
        email: user.email,
        nome: user.displayName ?? '',
        contato: '',
      };
      dispatch(setUsuario(dados));
      setVerificando(false);

      try {
        const registro = await getDoc(doc(db, 'usuarios', user.uid));
        const perfil = registro.data() ?? {};
        if (auth.currentUser?.uid !== user.uid) return;
        dispatch(
          setUsuario({
            ...dados,
            nome: dados.nome || perfil.nome || '',
            contato: perfil.contato ?? '',
          })
        );
      } catch (erro) {
        console.warn('Não foi possível ler o perfil:', erro.message);
      }
    });
  }, [dispatch]);

  return (
    <SafeAreaProvider>
      <PaperProvider>
        <SafeAreaView style={styles.container}>
          {verificando ? <ActivityIndicator /> : usuario ? <PagePerfil /> : <PageLogin />}
        </SafeAreaView>
        <StatusBar style="auto" />
      </PaperProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16 },
});