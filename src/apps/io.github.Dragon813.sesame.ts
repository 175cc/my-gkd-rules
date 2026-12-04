import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'io.github.Dragon813.sesame',
  name: '芝麻粒-GR',
  groups: [
    {
      key: 100,
      name: '开屏弹窗',
      desc: '我知道了',
      enable: false,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          matches: ['[id="android:id/button1"]'],
          fastQuery: true,
          actionMaximum: 1,
          activityIds: ['.ui.MainActivity'],
        },
      ],
    },
  ],
});
