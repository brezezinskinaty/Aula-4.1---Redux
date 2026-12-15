import { Button, Card, Text } from 'react-native-paper';
import { useSelector } from 'react-redux';

import { useAuthService } from '../services/useAuthService';

export default function PagePerfil() {
  const usuario = useSelector((state) => state.usuario.dados);
  const { sair } = useAuthService();

  return (
    <Card>
      <Card.Content style={{ gap: 8 }}>
        <Text variant="titleLarge">Bem-vindo, {usuario?.nome}</Text>
        <Text variant="bodyMedium">Email: {usuario?.email}</Text>
        <Text variant="bodyMedium">Contato: {usuario?.contato || 'não informado'}</Text>
        <Text variant="bodySmall">UID: {usuario?.uid}</Text>
      </Card.Content>
      <Card.Actions>
        <Button onPress={sair}>Sair</Button>
      </Card.Actions>
    </Card>
  );
}
