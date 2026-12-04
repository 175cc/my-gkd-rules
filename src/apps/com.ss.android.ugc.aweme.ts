import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ss.android.ugc.aweme',
  name: '抖音',
  groups: [
    {
      key: 100,
      name: '权限请求弹窗-点击取消',
      desc: '检测到地理位置等权限请求弹窗',
      enable: false,
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      activityIds:
        'com.bytedance.timon.permission_keeper.activity.RequestPermissionActivity',
      rules: [
        {
          matches: [
            '[text="立即开启"][visibleToUser=true]',
            '[text="取消"][clickable=true][visibleToUser=true]',
          ],
          snapshotUrls: ['https://i.gkd.li/i/1796292507492'],
        },
      ],
    },
  ],
});
