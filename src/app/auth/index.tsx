import { useState } from 'react';
import { Pressable, SafeAreaView, Text, TextInput, View, Image} from 'react-native';
import { styles } from './styles';

function IconeChama() {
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

export default function Inicio() {
  const [senha, setSenha] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.conteudo}>
        <View style={styles.marca}>
          <IconeChama />
          <Text style={styles.titulo}>Erica Eilish</Text>
          <Text style={styles.subtitulo}>Sua biblioteca, uma página por vez.</Text>
        </View>

        <View style={styles.formulario}>
          <Text style={styles.rotulo}>SENHA</Text>
          <TextInput
            accessibilityLabel="Senha"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={setSenha}
            placeholder="••••••••"
            placeholderTextColor="#587064"
            secureTextEntry
            style={styles.campoSenha}
            value={senha}
          />
          <Pressable accessibilityRole="button" style={styles.botaoEntrar}>
            <Text style={styles.textoBotao}>Entrar</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
