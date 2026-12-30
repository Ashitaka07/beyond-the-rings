// Extracted from the original poster timeline. Regenerate with build-poster-back.py.
window.makeTimelineBack = function(item) {
  const poster = item.official_poster;
  const name = item.year + ' 年' + (item.cityZh || item.city) + (item.season === 'Winter' ? '冬奥会' : '夏奥会');
  const back = document.createElement('span');
  back.className = 'poster-face poster-back';
  const facts = document.createElement('span');
  facts.className = 'poster-facts';
  const { records } = EDITION_ARCHIVE;
  const { editions } = OLYMPIC_MAP;
  const newerEditions = {
    '2024-Summer': {
      historical_host_country: '法国', opening: '2024-07-26', closing: '2024-08-11',
      record: {
        overview: 'https://www.olympedia.org/editions/63',
        athleteCounts: 'https://www.olympedia.org/counts/edition/63',
        nocs: 206, stats: [10762, 5272, 5490],
        medals: [
          ['United States', 'USA', 40, 44, 42, 126],
          ["People's Republic of China", 'CHN', 40, 27, 24, 91],
          ['Japan', 'JPN', 20, 12, 13, 45]
        ]
      }
    },
    '2026-Winter': {
      historical_host_country: '意大利', opening: '2026-02-06', closing: '2026-02-22',
      record: {
        overview: 'https://www.olympedia.org/editions/72',
        athleteCounts: 'https://www.olympedia.org/counts/edition/72',
        // 92 national delegations plus Individual Neutral Athletes (AIN).
        nocs: 93, stats: [2807, 1313, 1494],
        medals: [
          ['Norway', 'NOR', 18, 12, 11, 41],
          ['United States', 'USA', 12, 12, 9, 33],
          ['Netherlands', 'NED', 10, 7, 3, 20]
        ]
      }
    }
  };
  const entities = window.SiteEntityData;

  const formatCount = value => value == null ? '—' : new Intl.NumberFormat('zh-CN').format(value);
  function node(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
  }
    const candidates = editions.filter(edition => edition.year === item.year && edition.season === item.season);
    const edition = candidates.find(row => records[row.edition_id]?.poster === poster.path)
      || (candidates.length === 1 ? candidates[0] : newerEditions[item.year + '-' + item.season]);
    const record = records[edition?.edition_id] ?? edition?.record;
    const stats = record?.stats;
    const host = edition?.historical_host_country;
    const percent = count => stats?.[0] > 0 && count != null ? (count / stats[0] * 100).toFixed(1) + '%' : '—';
    const dates = [edition?.opening, edition?.closing].filter(Boolean).join(' — ');
    const medals = [...(record?.medals || [])].sort((a, b) => b[2] - a[2] || b[3] - a[3] || b[4] - a[4]).slice(0, 3);
    for (const [label, value] of [
      ['代表团', formatCount(record?.nocs)], ['运动员', formatCount(stats?.[0])],
      ['女性', percent(stats?.[1])], ['男性', percent(stats?.[2])]
    ]) {
      const fact = node('span', 'poster-fact');
      fact.append(node('b', '', label), node('span', '', value));
      facts.append(fact);
    }
    const ranking = node('span', 'poster-ranking');
    ranking.append(node('b', '', '金牌榜前三'));
    if (!medals.length) ranking.append(node('span', 'poster-meta', '暂无该届奖牌档案'));
    for (const [i, [team, code, gold, silver, bronze]] of medals.entries()) {
      const row = node('span', 'poster-medal-row');
      const label = entities?.noc?.[code] || entities?.countries?.[team] || code;
      row.append(node('span', '', (i + 1) + '  ' + label), node('span', '', gold + ' 金'));
      row.title = gold + ' 金 · ' + silver + ' 银 · ' + bronze + ' 铜';
      ranking.append(row);
    }
    const heading = node('span', 'poster-heading');
    heading.append(node('strong', '', name), node('span', 'poster-meta',
      [host && (entities?.countries?.[host] || host), dates].filter(Boolean).join(' · ') || '开闭幕日期未收录'));
    const source = node('span', 'poster-meta', record ? '数据来源 · Olympedia' : '暂无该届参赛档案');
    if (record?.overview) source.title = [record.overview, record.athleteCounts].join('\n');
    back.append(heading, facts, ranking, source);
  return back;
};
