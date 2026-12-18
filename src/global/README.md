# Identidade visual Lume

Os tokens compartilhados ficam neste diretório e podem ser importados de `src/global`:

```ts
import { colors, fontCatalog, typography, spacing, radii } from '../../global';
```

## Cores

`colors` reúne o fundo, superfícies, bordas, cores primária e de destaque, texto, sucesso e texto sobre botão, seguindo a referência visual.

## Tipografia

`fontFamilies` registra Fraunces para títulos e DM Sans para textos. `fontSizes` contém a escala em pixels, `fontCatalog` registra família/peso/tamanho da referência e `typography` oferece estilos prontos para `Text` do React Native.

As fontes Fraunces e DM Sans ainda precisam ser adicionadas ao projeto e carregadas pela aplicação. Até isso acontecer, defina fallback apropriado em telas que usem essas famílias.

## Espaçamento e raios

`spacing` expõe a escala 4, 8, 16, 24, 32 e 40; `radii` expõe raios 8, 16 e 28.
