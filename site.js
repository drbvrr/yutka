const ways = {
 knit: ['Вяжите пледы, носки или шапки дома. В боте можно выбрать изделие и узнать, что понадобится. Если пока не умеете вязать, начните со встречи в мастерской.', 'Выбрать изделие в боте'],
 sew: ['По пятницам волонтёры шьют вместе в Москве. Приходите освоить швейную машинку или поделиться опытом. Проверьте место встречи в расписании и запишитесь заранее.', 'Найти встречу в боте'],
 car: ['Иногда нужна машина, чтобы отвезти вещи на благотворительную ярмарку в Москве или забрать их после. Бот подскажет, как связаться с командой и предложить поездку.', 'Помочь с поездками'],
 other: ['Приходите на волонтёрские посиделки. Здесь всегда можно спросить, чем заняться. Например, у плюшевого медведя могут быть готовы лапы, а пришить их ещё некому.', 'Найти посиделки в боте']
};
const info=document.querySelector('#info'), choice=document.querySelector('#choice');
const buttons=document.querySelectorAll('[data-way]');
buttons.forEach(b=>b.addEventListener('click',()=>{
 const id=b.dataset.way;
 if(b.getAttribute('aria-pressed')==='true')return;
 buttons.forEach(el=>el.setAttribute('aria-pressed',String(b===el)));
 info.textContent=ways[id][0];
 choice.querySelector('span').textContent=ways[id][1];
 choice.href='https://t.me/yutkabot?start='+id;
}));
