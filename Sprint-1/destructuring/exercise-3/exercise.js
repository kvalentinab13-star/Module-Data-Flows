let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

function takeOut(order) {
  const items = [["QTY", "ITEM", "TOTAL"]];

  for (let item of order) {
    const { itemName, quantity, unitPricePence } = item;
    items.push([
      quantity,
      itemName,
      ((quantity * unitPricePence) / 100).toFixed(2),
    ]);
  }
  return items;
}
console.log(takeOut(order));
