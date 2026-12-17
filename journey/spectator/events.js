window.spectatorEvents = {
  diving: {
    name: '跳水', venue: '圣但尼奥林匹克水上运动中心', reward: 'spectator-diving',
    film: { source: 'art/diving.webm', cuts: [1.55, 3.13], replayFrom: 2.28 },
    shots: ['看台安静下来。运动员走到跳台边缘。', '离台后，运动员收紧身体，在空中翻腾。', '入水前身体打开，水面很快恢复平静。'],
    replay: '慢看入水', detail: '留意身体打开的时机，以及手、肩、髋是否接近同一条直线。'
  },
  gymnastics: {
    name: '竞技体操', venue: '贝尔西竞技场', reward: 'spectator-gymnastics',
    film: { source: 'art/gymnastics.webm', cuts: [1.05, 3.83], replayFrom: 3.08 },
    shots: ['自由体操动作演示。运动员举臂起势。', '助跑起跳，运动员双膝收拢，在空中向前翻腾。', '双脚触地后屈膝缓冲，站稳后举起双臂。'],
    replay: '慢看落地', detail: '先看双脚触地的位置，再看落地后是否挪步。'
  }
};
