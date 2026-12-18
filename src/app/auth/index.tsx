import { useState } from 'react';
import { Pressable, SafeAreaView, Text, TextInput, View, Image} from 'react-native';
import { styles } from './styles';

function PerfilErica() {
  return (
    <View>
      <Image
      source={require('../../../assets/img/ericafodona.jpeg')}
      style={styles.img}
      accessibilityLabel="Foto de perfil"
    />
    </View>
  );
}

export default function Login({ onLogin }: { onLogin?: () => void }) {
  const [senha, setSenha] = useState('');
  const entrar = () => { if (senha === '3010') onLogin?.(); };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.conteudo}>
        <View style={styles.marca}>
          <PerfilErica />
          <Text style={styles.titulo}>Erica Eilish</Text>
          <Text style={styles.subtitulo}>Sua biblioteca, uma página por vez.</Text>
        </View>

        <View style={styles.formulario}>
          <Text style={styles.rotulo}>SENHA</Text>
          <TextInput
            accessibilityLabel="Senha"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="number-pad"
            maxLength={4}
            onChangeText={setSenha}
            placeholder="••••"
            placeholderTextColor="#587064"
            secureTextEntry
            style={styles.campoSenha}
            value={senha}
          />
          <Pressable accessibilityRole="button" onPress={entrar} style={styles.botaoEntrar}>
            <Text style={styles.textoBotao}>Entrar</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
