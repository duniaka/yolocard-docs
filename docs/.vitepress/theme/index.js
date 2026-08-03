import DefaultTheme from 'vitepress/theme';
import Demo from './Demo.vue';

// Extend the default theme and register <Demo> globally so pages can drop a Run
// button + console under a code listing with `<Demo :src="..." />`.
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Demo', Demo);
  },
};
