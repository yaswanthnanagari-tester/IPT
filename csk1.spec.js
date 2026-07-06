const xpath = `//table[@class="ih-td-tab"]/tbody[@id="pointsdata"]//tr[td[normalize-space()='CSK']]/td[@class="bt ng-binding"]`;

const iterator = document.evaluate(
  xpath,
  document,
  null,
  XPathResult.ORDERED_NODE_ITERATOR_TYPE,
  null
);

let node = iterator.iterateNext();
while (node) {
  console.log('Points:', node.textContent.trim());
  node = iterator.iterateNext();
}