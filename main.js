'use strict';
const $ = s => document.querySelector(s);
const burger = $('.burger'), menu = $('#menu');
function openMenu(visible){
  burger.setAttribute('aria-expanded',String(visible));
  menu.classList.toggle('open',visible);
}
burger.addEventListener('click',event=>{
  const opening=!menu.classList.contains('open');
  openMenu(opening);
  if(opening && event.detail===0) menu.querySelector('a').focus();
});
document.addEventListener('click',event=>{ if(!burger.contains(event.target)) openMenu(false); });
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menu.classList.contains('open')){openMenu(false);burger.focus();}
});
document.addEventListener('focusin',event=>{if(!event.target.closest('.bar'))openMenu(false);});
matchMedia('(max-width: 800px)').addEventListener('change',()=>openMenu(false));

function choiceGroup(el,select){
  const buttons=Array.from(el.querySelectorAll('button'));
  buttons.forEach((button,i)=>{
    button.addEventListener('click',()=>{
      if(button.getAttribute('aria-pressed')==='true')return;
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      select(i);
    });
    button.addEventListener('keydown',e=>{
      if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
      e.preventDefault();
      const target=e.key==='End'?buttons.length-1:e.key==='Home'?0:(i+buttons.length+(e.key==='ArrowRight'?1:-1))%buttons.length;
      buttons[target].focus();
      buttons[target].click();
    });
  });
}
const panels=$('.chapters').children;
choiceGroup($('.switches'),i=>{
  Array.from(panels).forEach((p,j)=>{p.hidden=j!==i});
  const picture=$('.scene-art');
  picture.src='./art/'+['Companions','FernadiaPlains','FernadiaPlains'][i]+'.webp';
  picture.alt=['木陰でひと休みするモフリス、コロガネ、サジリ','草原に集まった3体の仲間','草原に立つルヴェル'][i];
  $('.team').hidden=i!==1;
  $('.training').hidden=i!==2;
  $('#scene').dataset.chapter=String(i);
});

// The public field guide is a selection from the first area. Keep the in-game numbers.
const creatures=[
 ['mof',1,'モフリス','翠','風渡る草原',$('#note').textContent,'逃げ足',$('#effect').textContent],
 ['Korogane',2,'コロガネ','金','風渡る草原','背中の丸い甲殻は黒鉄色。金色の筋がきらりと光ったら、足元の丸い石をもう一度よく見てみよう。','硬い殻','通常攻撃を受けると、一定の確率で攻撃してきた相手の攻撃力を下げる。'],
 ['Sajiri',3,'サジリ','紅','風渡る草原','草むらから飛び出す、小さな跳躍の名手。葉っぱそっくりの細い体に、強い後ろ脚をたたんでいる。','飛び蹴り','通常攻撃のあと、蹴りを入れた相手の防御力を下げる。'],
 ['Amarine',5,'アマリネ','翠','小川のほとり','若草色の姿で小川にすむ魔物。大きな後ろ脚で水辺を跳ねながら、傷ついた仲間を癒す。','水の癒し','通常攻撃のあと、残りHPの割合がいちばん低い仲間を回復する。'],
 ['Ruvel',7,'ルヴェル','紅','陽だまりの丘','青みがかった灰色の毛並みと、胸元の白銀のたてがみが特徴。仲間が攻めるほど、次の一撃に力がこもる。','群れの本能','ほかの仲間が通常攻撃をすると、一定の確率で自分の攻撃力が上がる。'],
 ['Kiriruk',8,'キリルク','蒼','陽だまりの丘','空を横切る橙色の一筋は、キリルクの翼の裏側。鋭い鉤爪を持ち、力をため込む強敵との戦いで頼りになる。','捕食本能','ダメージを与えると、一定の確率で相手の強化効果を1種類、すべて取り除く。'],
 ['Nerifa',14,'ネリファ','翠','古木の森','淡い桃色の花びらに包まれた、森の小さな精怪。仲間が弱らされたとき、花の力でそっと助けてくれる。','浄化の花','通常攻撃のあと、一定の確率で仲間1体の弱体効果を1種類、すべて取り除く。'],
 ['Sakihane',16,'サキハネ','蒼','フェルナディア平原 各地','三日月のような翼に、二本の長い尾羽。平原のどこかで、ごくまれに姿を見せる手のひらほどの小鳥。','一斉飛翔','各戦闘の開始時に、仲間全員の素早さを上げ、行動ゲージを進める。']
];
const options=$('.options');
creatures.forEach(([asset,,name],i)=>{
  const button=document.createElement('button');
  button.type='button';
  button.setAttribute('aria-pressed',String(i===0));
  const icon=document.createElement('img');
  icon.src='./art/'+asset+'.webp';
  icon.alt='';
  icon.width=84;
  icon.height=78;
  icon.loading='lazy';
  const caption=document.createElement('span');
  caption.textContent=name;
  button.append(icon,caption);
  options.append(button);
});
choiceGroup(options,i=>{
  const [file,no,name,gem,place,note,ability,description]=creatures[i];
  const portrait=$('#portrait');
  portrait.src='./art/'+file+'.webp';
  portrait.alt=name;
  $('#gem').dataset.gem=gem;
  $('#gem').textContent=gem+'珠';
  $('#name').textContent=name;
  $('#serial').textContent='No.'+String(no).padStart(3,'0');
  $('#habitat').textContent=place;
  $('#skill').textContent=ability;
  $('#note').textContent=note;
  $('#effect').textContent=description;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    portrait.animate([{opacity:.44,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:245,easing:'ease-out'});
  }
});
