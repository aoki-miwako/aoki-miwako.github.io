const date = new Date().toLocaleDateString('sv-SE', {timeZone:'Asia/Tokyo'});
const hours = document.querySelector('#hours');
fetch("https://script.google.com/macros/s/AKfycbxc4SUYiijgALiU996EbIUHjU2aGpX-t5Kd0tKLqF99K7Vz_QskJcxGBnufb7qsq2h6hg/exec?date="+date, {signal:AbortSignal.timeout(9000)})
  .then(res => res.json())
  .then(data => {
    const entries = Object.values(data).filter(row => row.date === date);
    hours.textContent = entries.map(row => row.memo ||
      [row.time1,row.time2,row.time3].filter(Boolean).join(' ／ ') ||
      '現在スケジュールを調整しております。').join('　') || '本日の掲載はありません';
  })
  .catch(() => hours.textContent = '受付時間を取得できませんでした');
