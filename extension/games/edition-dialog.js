(() => {
  const routes = {
    'https://ambercatgirl.github.io/woah-its-rex/':'233',
    'https://demonin.com/games/hyperGame/':'184',
    'https://icecreamdudes.github.io/celestial_incremental/':'470',
    'https://marcelacoplao.github.io/CheckBackMod/':'43',
    'https://moosiqe.github.io/Coffee-Shop/':'883',
    'https://teckentech.github.io/Multiversal-Warrior/':'634',
    'https://raw.githack.com/p-u/Super-Rarity-Orbs/main/':'641'
  };
  const id=routes[location.origin+location.pathname.replace(/\/index.html$/,'/')];
  if(!id)return;
  const labels=new Map(Object.entries({
    'Copied to clipboard!':'已复制到剪贴板！','Invalid input.':'输入无效。',
    'Error copying to clipboard, try again...':'复制失败，请重试。','Input your save here:':'请粘贴存档。',
    'Are you sure you want to reset? You will lose everything!':'确定清空存档吗？这会丢失全部进度！',
    'So are you sure you want to reset everything???':'确定要重置全部进度吗？',
    'This save may or may not work, just press \'ok\' and see what happens.':'存档可能不兼容。确定仍要尝试载入吗？',
    'Save copied to clipboard':'存档已复制到剪贴板。','Paste your save here':'请在这里粘贴存档。',
    "That save couldn't be read. Make sure you copied the whole save.":'无法读取存档，请检查是否完整复制。',
    'This save appears to be for a different mod! Are you sure you want to import?':'这份存档似乎来自另一款模组！仍要导入吗？',
    'Are you sure you want to reset for clusters?':'确定重置以获得数簇吗？',
    'Are you sure you want to respec? It will perform a cluster reset!':'确定重新分配吗？这会触发数簇重置！',
    "You aren't in a challenge!":'当前没有进行中的挑战！',
    'Are you sure you want to exit your current challenge?':'确定退出当前挑战吗？',
    'Are you sure you want to enter the basedverse? It will perform a cluster reset!':'确定进入进制宇宙吗？这会触发数簇重置！',
    'Are you sure you want to exit the basedverse?':'确定离开进制宇宙吗？',
    'Are you sure you want to respec your base points? It will perform a cluster reset!':'确定重新分配基数点吗？这会触发数簇重置！',
    'Are you sure you want to reset for a cascade?':'确定进行级联重置吗？',
    'Are you sure you want to reset for deuteric?':'确定进行氘化重置吗？',
    'Invalid save file.':'存档文件无效。','Error parsing save file.':'无法解析存档文件。',
    'Use one QP respec? This resets every QoL Point upgrade and refunds the spent QP.':'使用一次便利点重分配？所有便利升级将重置，返还已消耗的便利点。',
    'You need at least 1 available QP for this option.':'这个选项至少需要 1 个可用便利点。',
    'You need at least 20 Rebirths for this option.':'这个选项要求至少转生 20 次。',
    'Are you sure? This will reduce your Rebirths by 2, and perform a Rebirth reset but diamonds are reset!':'确定吗？转生次数会减少 2 次，同时触发转生重置，钻石也会清零！',
    'Copied the save! Paste it somewhere safe to import it later.':'已复制存档！请粘贴到安全的位置留作备份。',
    'Save imported successfully!':'已成功导入存档！',
    'Download save data as file?':'要将存档下载为文件吗？',
    'The textbox has been selected for you; make sure to copy your data to your clipboard so you don\'t lose it!':'已选中文本框。请复制存档并妥善保存，避免丢失！',
    'This will perform a hard reset on your save file. Are you sure you want to do this?':'这将彻底清空存档。确定要继续吗？',
    'YOUR SAVE FILE WILL BE ERASED. PLEASE BE SURE THIS IS WHAT YOU WANT.':'存档将被删除！请再次确认。',
    'YOUR SAVE FILE WILL BE ERASED. PLEASE BE SURE THIS IS WHAT YOU WANT. THIS WILL ALSO WIPE YOUR GALAXY AUTOSAVE':'存档将被删除，Galaxy 自动存档也将清空！请再次确认。',
    'Are you sure you want to do this? Any mistakes in imported data will corrupt your savefile.':'确定导入吗？数据有误会损坏存档。',
    'Enter Color':'输入颜色','Not enough coins':'金币不足。',
    "Can't deal damage to the enemy, fight ends here":'无法对敌人造成伤害，战斗结束。',
    'XPBoost has to not drop below 1 to buy this crate':'购买这个箱子后，经验加成不能低于 1。'
  }));
  function translate(s){
    if(typeof s!=='string')return s;
    return labels.get(s)??s
      .replace(/^Are you sure you want to enter challenge (\d+)\? It will perform a cluster reset!$/,'确定进入挑战 $1 吗？这会触发数簇重置！')
      .replace(/^Are you sure you want to enter deuteric challenge (\d+)\? It will perform a deuteric reset!$/,'确定进入次级挑战 $1 吗？这会触发氘化重置！')
      .replace(/^You died\.\.\. and you stop fighting\. Remaining enemy hp: /,'你阵亡了，战斗结束。敌人剩余生命 ')
      .replace(/^You died\.\.\. try again later\. Remaining boss hp: /,'你阵亡了，稍后再试。首领剩余生命 ');
  }
  const enabled=()=>document.documentElement?.dataset.galaxyZh===id;
  for(const name of ['alert','confirm','prompt']){
    const original=window[name];
    window[name]=function(...args){
      if(enabled() && args.length)args[0]=translate(args[0]);
      return Reflect.apply(original,window,args);
    };
  }
  if(id==='641' && window.CanvasRenderingContext2D){
    const proto=window.CanvasRenderingContext2D.prototype;
    for(const key of ['fillText','strokeText','measureText']){
      const original=proto[key];
      proto[key]=function(...args){
        if(enabled() && typeof args[0]==='string')args[0]=args[0].replace(/^CRITICAL · 5x (MONEY|DIAMONDS|WEATHER POINTS)$/,
          (_,k)=>'暴击 · 5 倍'+({MONEY:'金币',DIAMONDS:'钻石','WEATHER POINTS':'天气点'})[k]);
        return Reflect.apply(original,this,args);
      };
    }
  }
})();
