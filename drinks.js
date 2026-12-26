const recipes = [
  'espresso','espresso water','espresso milk foam','espresso milk','espresso milk',
  'espresso cream vanilla','espresso milk chocolate','chocolate milk','cocoa milk','matcha milk',
  'espresso water ice','espresso milk foam ice','espresso milk ice','coffee milk ice cream',
  'espresso orange ice','matcha milk ice',
  'tea raspberry','tea berries','tea lemon ginger','tea mango','tea lime',
  'kiwi apple soda ice','mango passion soda ice','berries soda ice','tarragon mint soda ice',
  'milk scoop banana','milk scoop strawberry','milk scoop raspberry','milk scoop berries',
  'milk scoop peanut caramel chocolate','milk scoop cocoa','milk scoop vanilla',
  'orange','apple','carrot','orange apple','apple carrot',
  'strawberry lime mint soda ice','raspberry lime mint soda ice','lime mint soda ice',
  'banana strawberry lime mint soda ice','banana lime mint soda ice'
];
const ingredients = {
  espresso:'espresso|эспрессо|espresso', water:'suv|вода|water', milk:'sut|молоко|milk',
  foam:'sut ko‘pigi|молочная пена|milk foam', cream:'qaymoq|сливки|cream',
  vanilla:'vanil|ваниль|vanilla', chocolate:'shokolad|шоколад|chocolate',
  cocoa:'kakao|какао|cocoa', matcha:'matcha|матча|matcha', ice:'muz|лёд|ice',
  coffee:'qahva|кофе|coffee', orange:'apelsin|апельсин|orange', tea:'choy|чай|tea',
  raspberry:'malina|малина|raspberry', berries:'rezavor mevalar|ягоды|berries',
  lemon:'limon|лимон|lemon', ginger:'zanjabil|имбирь|ginger', mango:'mango|манго|mango',
  lime:'laym|лайм|lime', kiwi:'kivi|киви|kiwi', apple:'olma|яблоко|apple',
  soda:'gazlangan suv|газированная вода|sparkling water', passion:'marakuya|маракуйя|passion fruit',
  tarragon:'tarxun|тархун|tarragon', mint:'yalpiz|мята|mint', scoop:'muzqaymoq|мороженое|ice cream',
  banana:'banan|банан|banana', strawberry:'qulupnay|клубника|strawberry',
  peanut:'yeryong‘oq|арахис|peanuts', caramel:'karamel|карамель|caramel', carrot:'sabzi|морковь|carrot'
};
const details = document.querySelector('#drink-details');
details.querySelector('button').onclick = () => details.close();
details.onclick = event => {
  if (event.target === details) details.close();
};
document.querySelectorAll('.drink-choice').forEach(button => {
  const row = button.closest('tr');
  row.onclick = () => {
    const lang = ['uz','ru','en'].indexOf(document.documentElement.lang);
    const local = value => value.split('|')[lang];
    const table = row.closest('table');
    const photo = button.querySelector('img');
    const recipe = recipes[Number(button.dataset.id)-1];
    details.querySelector('img').src = photo.src;
    details.querySelector('h2').textContent = button.textContent.trim();
    details.querySelector('small').textContent = table.getAttribute('aria-label');
    details.querySelector('strong').textContent = local('Taxminiy tarkib|Примерный состав|Suggested ingredients');
    details.querySelector('p').textContent = recipe.split(' ').map(key => local(ingredients[key])).join(', ');
    details.querySelector('aside').textContent = local('Surat namunaviy. Tarkib va allergenlarni baristadan aniqlashtiring.|Фото для примера. Уточните состав и аллергены у бариста.|Illustrative photo. Check ingredients and allergens with the barista.');
    details.querySelector('button').ariaLabel = local('Yopish|Закрыть|Close');
    const prices = details.querySelector('dl');
    prices.replaceChildren();
    for (const cell of row.querySelectorAll('td')) {
      if (!/\d/.test(cell.textContent)) continue;
      const size = document.createElement('dt');
      const price = document.createElement('dd');
      size.textContent = table.tHead.rows[0].cells[cell.cellIndex].textContent;
      price.textContent = cell.textContent + local(' so‘m| сум| UZS');
      prices.append(size, price);
    }
    button.focus({preventScroll:true});
    details.showModal();
  };
});
