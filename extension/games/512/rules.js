// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term})=>[
  [/^Stage-(\d+(?:,\d{3})*)$/,'阶段 $1'],
  [/^(.+) is gaining automatically\.$/,(s,k)=>term(k)===k?null:'正在自动获取'+term(k)+'。'],
  [/^Gain (blood|sanity|spirit) \(\+(.+)\)\.?$/i,(_,k,v)=>'获得'+term(k)+'（+'+v+'）']
];
// Only these non-submitting labels can change. The notice switches from Close to Continue.
galaxyZh.button={
  selector:'input.gbtn[type="button"]',
  captions:{
    'Close':'关闭','Continue':'继续','Backup':'备份','Restore':'恢复','Export':'导出','Import':'导入',
    'Reset Game':'清空游戏进度','Reset Cycle':'重置本轮',
    'Ancestral Tracks - ACTIVE - Tap to disable':'先祖足迹 · 已启用 · 点击关闭',
    'Ancestral Tracks - INACTIVE - Tap to enable':'先祖足迹 · 未启用 · 点击开启'
  }
};
galaxyZh.collection('512','https://yatseng.com/midnight-idle/v3/');
