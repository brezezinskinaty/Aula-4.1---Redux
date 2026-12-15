import { useState } from 'react';
import { Button, Card, HelperText, TextInput } from 'react-native-paper';

import { useAuthService } from '../services/useAuthService';

const MENSAGENS = {
  'auth/invalid-credential': 'E-mail ou senha incorretos.',
  'auth/invalid-email': 'E-mail inválido.',
  'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
  'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
  'auth/too-many-requests': 'Muitas tentativas. Aguarde alguns minutos.',
  'app/email-nao-verificado':
    'Confirme seu e-mail pelo link que enviamos e entre novamente.',
};

export default function PageLogin() {
  const { entrar, cadastrar } = useAuthService();
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [contato, setContato] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function enviar() {
    setMensagem('');
    if (!email.trim() || !senha || (modoCadastro && !nome.trim())) {
      setMensagem('Preencha os campos obrigatórios.');
      return;
    }
    setCarregando(true);
    try {
      if (modoCadastro) {
        await cadastrar({
          nome: nome.trim(),
          contato: contato.trim(),
          email: email.trim(),
          senha,
        });
        setModoCadastro(false);
        setMensagem('Conta criada! Confirme seu e-mail e depois entre.');
      } else {
        await entrar(email.trim(), senha);
      }
    } catch (erro) {
      setMensagem(MENSAGENS[erro.code] ?? `Erro: ${erro.code ?? erro.message}`);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <Card>
      <Card.Title
        title={modoCadastro ? 'Criar conta' : 'Entrar'}
        titleVariant="titleLarge"
      />
      <Card.Content style={{ gap: 12 }}>
        {modoCadastro && (
          <>
            <TextInput label="Nome *" value={nome} onChangeText={setNome} />
            <TextInput
              label="Contato"
              value={contato}
              onChangeText={setContato}
              keyboardType="phone-pad"
            />
          </>
        )}
        <TextInput
          label="E-mail *"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput label="Senha *" value={senha} onChangeText={setSenha} secureTextEntry />
        {!!mensagem && <HelperText type="info">{mensagem}</HelperText>}
        <Button mode="contained" onPress={enviar} loading={carregando} disabled={carregando}>
          {modoCadastro ? 'Cadastrar' : 'Entrar'}
        </Button>
        <Button
          disabled={carregando}
          onPress={() => {
            setModoCadastro(!modoCadastro);
            setMensagem('');
          }}
        >
          {modoCadastro ? 'Já tenho conta' : 'Criar conta'}
        </Button>
      </Card.Content>
    </Card>
  );
}
