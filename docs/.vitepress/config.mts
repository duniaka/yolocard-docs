import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'YoloCard',
  description: 'YoloCard - Smart card emulator',
  themeConfig: {
    nav: [
      { text: 'Examples', link: '/examples/protocol' },
    ],
    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: 'Protocol layer', link: '/examples/protocol' },
          { text: 'State machine', link: '/examples/state-machine' },
        ],
      },
    ],
  },
});
