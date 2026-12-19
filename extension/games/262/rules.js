// Original interface match keys and Simplified Chinese. See NOTICES.txt for credits.
galaxyZh.rules=({term,amount})=>[
  [/^If every point was a US Dollar, then you can buy (.+) iPhone XRs\.$/,'假如每点值 1 美元，你就能买 $1 部 iPhone XR。'],
  [/^If every point was a US Dollar, then you can buy (.+)\.$/,'假如每点值 1 美元，你就能买 $1。'],
  [/^Your Number is (.+)\. \[(.+) Relevant Milestones\]$/,'你的数字是 $1。相关里程碑进度 $2'],
  [/^(Get|Have) (basic|rebirth|prestige|mega) (Super )?Upgrade (\d+)\.?$/i,(_,a,b,c,n)=>'获得'+term(b)+(c?'超级':'')+'升级 '+n+'。'],
  [/^(Get|Reach) (.+)\.$/,(_,a,b)=>(a==='Get'?'获得 ':'达到 ')+amount(b)+'。']
];
galaxyZh.collection('262','https://p-u.github.io/The-Point-Tree/');
