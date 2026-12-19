(() => {
  const materials = {
    Stone:'石头', Coal:'煤炭', Copper:'铜', Tin:'锡', Zinc:'锌', Aluminium:'铝', Iron:'铁', Nickel:'镍',
    Silver:'银', Lead:'铅', Pyrite:'黄铁矿', Anthracite:'无烟煤', Cobalt:'钴', Gold:'金', Bismuth:'铋',
    Cinnabar:'辰砂', Chromium:'铬', Platinum:'铂', Osmium:'锇', Titanium:'钛', Manganese:'锰', Tungsten:'钨',
    Iridium:'铱', Palladium:'钯', Uranium:'铀', Plutonium:'钚', Mithril:'秘银', Adamantium:'艾德曼合金',
    Neptunium:'镎', Promethium:'钷', Vibranium:'振金', Unobtanium:'难得素', Naquadah:'纳夸达',
    Dilithium:'二锂晶体', 'Dark matter':'暗物质', Neutronium:'中子物质', Protomatter:'原初物质',
    'Red matter':'红物质', Unavailablium:'未开放矿石',
    Quartz:'石英', Fluorite:'萤石', Amber:'琥珀', 'Smoky quartz':'烟晶', Amethyst:'紫水晶', Aquamarine:'海蓝宝石',
    Jade:'翡翠', Topaz:'黄玉', Onyx:'缟玛瑙', Opal:'欧泊', Turquoise:'绿松石', Garnet:'石榴石',
    Emerald:'祖母绿', Sapphire:'蓝宝石', Ruby:'红宝石', Diamond:'钻石', Alexandrite:'变石',
    Moissanite:'莫桑石', Benitoite:'蓝锥矿', Painite:'硼铝钙石',
    Bronze:'青铜', Brass:'黄铜', Steel:'钢', 'Rose gold':'玫瑰金', Electrum:'金银合金',
    Titanide:'钛合金', Carbide:'碳化物', Trilithium:'三锂晶体', Naquadria:'纳夸德里亚', Mana:'法力'
  };
  const tools = {};
  for (const [stem,zh] of Object.entries({
    Basic:'基础', Power:'强力', Sky:'天穹', Heat:'炽热', Abyssal:'深渊', Star:'星辰', Unstable:'不稳定', Void:'虚空'
  })) {
    tools[stem+' drill'] = tools[stem.toLowerCase()+' drill'] = zh+'钻机';
    tools[stem+' stone breaker'] = zh+'碎石机';
    tools[stem+' drill upgrades pinned'] = '已固定'+zh+'钻机升级';
  }
  const sizes = {Small:'小批', Medium:'中批', Large:'大批'};
  galaxyZh.configure({
    id:'454', base:'https://demonin.com/games/wogley/',
    options:'select:is(#drillSelection,#stoneBreakerSelection,#stoneBreakerSizeSelection) > option[value]',
    strings:{
      ...materials, ...tools, '(tier Infinity)':'（未开放）', 'tier Infinity':'未开放', Wogley:'沃格利矿场', 'Wogley v0.4.1':'沃格利矿场 v0.4.1',
      'Mining time left:':'采矿剩余时间', s:'秒', 'Mine an ore to see it!':'挖到矿石后会显示在这里。',
      'Hold to speed up drill!':'按住加速钻探！', 'Probabilities for this drill:':'当前钻机的出矿概率',
      "Pin this drill's upgrades":'固定此钻机的升级面板',
      'Upgrade drill power':'升级钻机功率', 'Upgrade drill speed':'升级钻机速度',
      'Max drill speed!':'钻机速度已满级！', 'Unlock the':'解锁', '(can mine':'（可开采', 'ores)':'矿石）',
      '(can find':'（可发现','gems)':'宝石）', 'Unlock smeltery':'解锁冶炼厂',
      'Limit determines the max amount before auto-smelting stops. Set to 0 to disable.':
        '库存达到上限时自动停止冶炼。设为 0 可取消上限。',
      '(max':'(最多', '/smelt)':'个/次)', 'Smelt!':'冶炼！', 'Enable auto-smelting':'开启自动冶炼',
      'Disable auto-smelting':'关闭自动冶炼', 'Limit:':'上限', 'Costs:':'花费',
      'Unlock gems':'解锁宝石', 'Max 2 different gems per break':'每次最多产出 2 种宝石',
      'Breaking time left:':'碎石剩余时间', 'Find some gems to see them!':'找到宝石后会显示在这里。',
      stone:'石头', 'Enable auto-breaking':'开启自动碎石', 'Disable auto-breaking':'关闭自动碎石',
      'Gem finding probabilities are independent, so zero finds or multiple finds are possible per break!':
        '每种宝石独立判定。一次碎石可能一无所获，也可能同时找到多种宝石！',
      'Each break also produces 50-100':'每次碎石还会产出 50–100 份', 'coal.':'煤炭。',
      'Probabilities for this stone breaker:':'当前碎石机的宝石产出概率',
      'Found:':'发现', 'No gems found...':'这次没有找到宝石……',
      Unlock:'解锁', mana:'法力', 'Resetting will reset your ores, drills, stone breakers and upgrades, but you will gain':
        '重置将清除矿石、钻机、碎石机和升级，换取',
      'which can be used to upgrade rocks with mystical powers!':'，可用于强化具有神秘力量的岩石！',
      'First reset always gives 3 mana!':'首次重置固定获得 3 点法力！',
      'Unlock the heat drill to reset!':'解锁炽热钻机后才能重置！',
      'First reset always gives 4 mana. Spend it wisely!':'首次重置固定获得 4 点法力。谨慎使用！',
      'Granite [':'花岗岩 [', 'Slate [':'板岩 [', 'Marble [':'大理岩 [', 'Sandstone [':'砂岩 [',
      'Basalt [':'玄武岩 [', 'Andesite [':'安山岩 [', Multiply:'提高', 'ore gain':'矿石产量',
      'Add 1 mana':'投入 1 点法力', 'Add max mana':'投入全部法力', 'Add custom':'按指定量投入',
      gem:'宝石', gain:'产量', 'Decrease stone breaking time':'缩短碎石时间',
      'Yellow limits':'黄色上限', 'are endgame limits and will be raised for the next update.':'是本版的最终上限，下次更新将提高。',
      'In addition,':'此外，', 'mana amount is capped at 25 for now.':'当前法力上限为 25。',
      Settings:'设置', Export:'导出', Import:'导入', 'Hard reset':'清空存档', 'Disable background':'关闭背景',
      'Enable background':'开启背景', 'Ore tier display style: Background':'矿阶显示：背景色',
      'Ore tier display style: Text':'矿阶显示：文字', 'Time played:':'游戏时长',
      Ores:'矿石', Gems:'宝石', Other:'其他', 'Available next update!':'下次更新开放！',
      'Standard long':'完整单位', Scientific:'科学记数法', Standard:'缩写单位'
    },
    patterns:[
      [/^(.+ drill) \(power (.+), speed (.+)\)$/, (s,k,p,v)=>tools[k]?tools[k]+'（功率 '+p+'，速度 '+v+'）':s],
      [/^Drill [pP]ower: (.+)$/, '钻机功率：$1'], [/^Drill speed: (.+)$/, '钻机速度：$1'],
      [/^\((.+) ore\/mine\)$/, '（每次采矿 $1 块）'], [/^Next: (.+) ore\/mine$/, '下一级：每次 $1 块矿石'],
      [/^Next: ([\d.]+)s$/, '下一级：$1 秒'], [/^\(([\d.]+)s\)$/, '（$1 秒）'],
      [/^\((.+)\/min\)$/, '（$1/分钟）'], [/^\(tier ([IVX\d]+)\)$/, '（$1 阶）'], [/^tier ([IVX\d]+)$/, '$1 阶'],
      [/^Mined (.+)$/, '采得 $1'], [/^Found: (.+)$/, '发现 $1'], [/^Smeltery \(tier (\d+)\)$/, '冶炼厂（$1 阶）'],
      [/^Upgrade smeltery to tier (\d+)$/, '将冶炼厂升至 $1 阶'],
      [/^(Small|Medium|Large) stone breaking(?: - (.+) gems per find)?$/,(_,k,n)=>sizes[k]+'碎石'+(n?' · 每次发现 '+n+' 颗宝石':'')],
      [/^Break stone - Costs (.+)$/, '碎石 · 消耗 $1'],
      [/^(.+), ([\d,.]+)$/, (s,k,n)=>Object.hasOwn(materials,k)?materials[k]+'，'+n:s],
      [/^Mana: (.+)$/, '法力：$1'], [/^Reset for (.+) mana$/, '重置获得 $1 点法力'],
      [/^Next mana at (.+)$/, '下一点法力需要 $1'],
      [/^Effect: x([\d.]+)$/, '当前效果：×$1'], [/^Next: x([\d.]+)$/, '下一级：×$1'],
      [/^Current: ([\d.]+)s$/, '当前：$1 秒'], [/^(\d+) fps$/, '$1 帧/秒']
    ]
  });
})();
