import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { defineConfig, normalizePath } from 'vite';

const repository = fileURLToPath(new URL('..', import.meta.url));
const packagePath = 'packages/idenflu-mono-react/';
const baseline = '5144f0b6ed780fc7d61f9a9377ab6d23d91ae7d8';
const baselineStyles = '\0virtual:button-baseline-styles';
const fonts = normalizePath(fileURLToPath(new URL(`../${packagePath}src/styles/fonts.css`, import.meta.url)));

function readBaseline(path) {
  return execFileSync('git', ['show', `${baseline}:${packagePath}${path}`], {
    cwd: repository,
    encoding: 'utf8',
  });
}

export default defineConfig({
  cacheDir: fileURLToPath(new URL('../node_modules/.cache/storybook/vite', import.meta.url)),
  resolve: { dedupe: ['react', 'react-dom'] },
  optimizeDeps: { include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime'] },
  plugins: [{
    name: 'button-comparison',
    enforce: 'pre',
    resolveId(id) {
      if (id === 'virtual:button-baseline-styles') return baselineStyles;
    },
    load(id) {
      if (id === baselineStyles) {
        const files = [
          'src/styles/tokens.css',
          'src/styles/base.css',
          'src/styles/fields.css',
          'src/styles/reset.css',
          'src/components/button/button.css',
          'src/components/spinner/spinner.css',
          'src/styles/theme.css',
        ];
        return `export default ${JSON.stringify(files.map(readBaseline).join('\n'))};`;
      }
    },
    transform(css, id) {
      if (id.split('?')[0] === fonts) {
        return css.replaceAll('./assets/fonts/', '../../assets/fonts/');
      }
    },
  }],
});
