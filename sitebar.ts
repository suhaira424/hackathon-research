import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Physical AI Textbook',
      collapsed: false,
      items: [
        'chapter1/introduction',
      ],
    },
  ],
};

export default sidebars;
