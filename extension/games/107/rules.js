galaxyZh.configure({
  id:'107', base:'https://dystopia-user181.github.io/connect-pipes-polygonal/',
  pages:['','index.html','howtoplay.html'],
  options:'select#board-type > option[value]',
  strings:{
    'Connect the Pipes':'接通水管',
    'Left click':'单击左键', 'to rotate pipes clockwise.':'将水管顺时针旋转。',
    'Short press':'轻触', 'on touch devices)':'即可，适用于触屏设备)',
    'Shift+left-click':'按住 Shift 单击左键', 'to rotate anticlockwise.':'将水管逆时针旋转。',
    'Right click':'单击右键', 'to mark a pipe as confirmed.':'将水管标为已确认。',
    'Long press':'长按', 'to Undo,':'撤销，', 'to Redo.':'重做。',
    'Read how to play':'查看玩法与解题技巧','Rules:':'规则',
    '1. All pipes must be connected to the source of water at the centre.':'1. 所有水管都必须连通中央水源。',
    '2. There should not be any leakages within the pipes.':'2. 每个管口都要接好，不能漏水。',
    '3. Pipes should not form any cycles.':'3. 水管不能连成环路。',
    'If a cycle is formed, the involved nodes will be highlighted.':'如果出现环路，组成环路的格子会高亮显示。',
    '4. There may exist multiple solutions to the game.':'4. 同一局可能有多种解法。',
    'Make new game':'新建棋盘','Board type:':'棋盘类型',Squares:'正方形',
    'Squares (Wraparound)':'正方形（对边相连）', Hexagons:'六边形', Triangles:'三角形',
    Kagome:'笼目格', 'Kagome (Wraparound)':'笼目格（对边相连）', Octagonal:'八边形', Dodecagonal:'十二边形',
    'Width:':'宽度','Height:':'高度','Create!':'生成棋盘','Zoom level:':'缩放',
    'You won!':'水管全部接通了！', 'Time used:':'用时', 'Restart game':'重开本局',
    Options:'设置', 'Theme:':'主题', Default:'默认', Light:'浅色', Dark:'深色', Black:'纯黑', Mystic:'秘境',
    'I recommend beginners to start with the triangle board first, which is the easiest. The next easiest is the square board. Those looking for a challenge can try the other boards.':
      '新手可以从最简单的三角形棋盘玩起，接着试试正方形。想挑战更高难度，就看看其他棋盘。',
    "The game's inspiration is taken from many other similar puzzle games, particularly":'这款游戏的灵感来自许多同类谜题，尤其是',
    'this one.':'这一款。',
    "As there hasn't been any attempts to generalise the game to any regular polygonal board yet, this version implements just that.":
      '此前我还没见过把这套玩法推广到任意正多边形棋盘的尝试，于是做了这个版本。',
    'For those struggling with the game, here is a basic set of rules or observations:':'遇到困难时，可以从这几条线索入手。',
    '1. Try to consider every single possible rotation of a polygon. This should be sufficient for most cases.':'1. 逐一排查每个格子的所有朝向。大部分情况下，这样就够了。',
    '2. Each pipe ending must correspond to another one.':'2. 每个管口都要和相邻格子的一个管口对接。',
    '3. Those of you more familiar with graph theory will recognise that the formal goal of this game is to build a':'3. 用图论的话说，目标是构造一棵',
    'spanning tree':'生成树',
    'between all "nodes", represented here by polygons.':'，连接全部节点。每个多边形就是一个节点。'
  }
});
