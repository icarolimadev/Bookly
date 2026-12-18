import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  cover: { overflow: 'hidden', position: 'relative' },
  image: { ...StyleSheet.absoluteFill, width: undefined, height: undefined },
});
