import { StyleSheet } from 'react-native';
import { colors, fontFamilies, fontSizes } from '../../global';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.fundo,
  },
  conteudo: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 24,
  },
  marca: {
    alignItems: 'center',
    marginBottom: 26,
  },
  

  img: {
    width: 200,
    height: 200,
    marginBottom: 23,
    borderRadius: 100,
    backgroundColor: colors.superficie,
    alignItems: 'center',
    justifyContent: 'center',
  },

  
  titulo: {
    color: colors.primaria,
    fontFamily: fontFamilies.tituloBold,
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: 0.2,
    marginBottom: 20,
  },
  subtitulo: {
    color: '#708A7E',
    fontFamily: fontFamilies.corpoRegular,
    fontSize: fontSizes.corpo,
    textAlign: 'center',
  },
  formulario: {
    width: '100%',
  },
  rotulo: {
    color: colors.textoSuave,
    fontFamily: fontFamilies.corpoMedium,
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 8,
  },
  campoSenha: {
    height: 64,
    borderWidth: 1.5,
    borderColor: colors.borda,
    borderRadius: 22,
    backgroundColor: colors.superficie,
    color: colors.texto,
    fontFamily: fontFamilies.corpoRegular,
    fontSize: 18,
    letterSpacing: 4,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  botaoEntrar: {
    height: 68,
    borderRadius: 36,
    backgroundColor: colors.primaria,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotao: {
    color: colors.textoNoBotao,
    fontFamily: fontFamilies.corpoBold,
    fontSize: fontSizes.botao,
    fontWeight: '700',
  },
});
