// Everything about one cafe lives in this file.
// One dish per line:  mark  name | price,price | chillies 0-3 | sizes
// mark: v = veg, n = non-veg, x = the menu does not say.
const CAFE = {
  key: 'demo-crumble-bean-1',
  name: 'Crumble Bean', short: 'Crumble Bean', by: 'Sangam',
  phone: '+919325615546', phoneText: '93256 15546',
  address: 'Shop 1 and 2, Santaji Housing Society, near the railway crossing, Manish Nagar, Nagpur 440037',
  map: 'https://www.google.com/maps/search/?api=1&query=Crumble+Bean+Manish+Nagar+Nagpur',
  opens: 11.5, closes: 23, tables: 6, rating: '4.5', reviews: '47', quote: 'Love this spot!',
  hero: { img: 'hero', alt: 'A cup of cappuccino with coffee beans around it', title: 'Coffee first. Then stay for the food.', text: 'Fresh coffee, cold brew, thick shakes, pizza and more, near the railway crossing in Manish Nagar.', dish: 'Cappuccino' },
  favs: [['Cappuccino', 'coffee'], ['Paneer tikka sandwich', 'sandwich'], ['Brownie frappe', 'shake'], ['Alfredo pasta', 'pasta']],
  tiles: ['Coffee', 'Frappe', 'Sandwiches', 'Pizza', 'Burgers', 'Pasta', 'Appetizers', 'Coolers', 'Cold brew'],
  spot: { title: 'How do you like your coffee?', img: 'coffee', alt: 'Cappuccino seen from close', tabs: [['Hot', 'Coffee'], ['Iced', 'Iced coffee'], ['Cold brew', 'Cold brew']] },
  combo: { mains: ['Sandwiches', 'Burgers', 'Pasta', 'Pizza', 'Chinese'], drinks: ['Cappuccino', 'Virgin mojito', 'Cold coffee'], sweets: ['Fries with dips', 'In-house garlic bread', 'Veg cheese balls'] },
  offer: ['Your fifth visit gets a free cappuccino', 'Collect a bean each time you come. Sample offer.', 'Two more visits for a free cappuccino'],
  faq: [['Can I order from my table?', 'Yes. Scan the code on your table, choose your food and send the order from your phone.'], ['Do you do takeaway?', 'Yes. Choose “Take away” when you send your order, then collect it at the counter.'], ['Till what time are you open?', 'Until 11 PM every day. The cafe opens at 11:30 AM.']],
  visit: 'See you at the cafe',
  menu: [
    { name: 'Coffee', img: 'coffee', items: `
x Espresso | 109
x Americano | 139
x Mocha | 139
x Cappuccino | 159
x Latte | 179
x Flat white | 159` },
    { name: 'Iced coffee', say: 'Over lots<br>of ice', items: `
x Iced latte | 179
x Affogato | 179
x Iced espresso | 179,179 | 0 | With tonic,With ginger ale` },
    { name: 'Cold brew', say: 'Slow,<br>cold,<br>smooth', items: `
x Straight up | 139
x Cold brew mix | 179,179 | 0 | With tonic,With ginger ale
x Black mojito | 179
x City of Nagpur | 179
x Sparkling cold brew | 179
x Basil cold brew | 179` },
    { name: 'Frappe', img: 'shake', items: `
x Coffee shots special frappe | 159
x Double chocochip cookies frappe | 179
x Hazelnut frappe | 159
x Lotus Biscoff frappe | 209
x Nutella frappe | 169
x Mocha frappe | 149
x Classic frappe | 149
x Brownie frappe | 169
x Kitkat frappe | 159` },
    { name: 'Thick shakes', img: 'shake', items: `
x Strawberry thick shake | 129
x Cold coffee | 129
x Mocha cold coffee | 139
x Oreo shake | 139
x Nutella shake | 169
x Nutella Kitkat shake | 159
x Kitkat shake | 149
x Brownie loaded shake | 159
x Nutella brownie shake | 169
x Butterscotch shake | 139
x Brownie Kitkat shake | 159
x Lotus Biscoff thick shake | 179
x Nutella hazelnut shake | 179
x Brownie Kitkat Nutella shake | 220
x Royal dry fruits shake | 169` },
    { name: 'Burgers', img: 'burger', items: `
x Classic burger | 129
x Classic cheese burger | 149
n Chicken patty burger | 159
x Peri peri burger | 149
n Chicken cheese burger | 169
v Paneer oriental burger | 149` },
    { name: 'Sandwiches', img: 'sandwich', items: `
v Peri peri paneer sandwich | 179
v Cheese and corn sandwich | 179
x Club sandwich | 179
v Paneer tikka sandwich | 179
n Tandoori grilled chicken sandwich | 209
v Creamy pesto paneer sandwich | 189
v Schezwan paneer sandwich | 179
v Tandoori paneer sandwich | 179
n Schezwan chicken sandwich | 209
n Chicken tikka sandwich | 209
n Peri peri chicken sandwich | 209` },
    { name: 'Pizza', img: 'chickenpizza', items: `
v Paneer tikka pizza | 339
n Chicken barbeque pizza | 349
v Paneer barbeque pizza | 349
n Grill chicken pizza | 369
n Chicken tikka pizza | 349
v Margherita pizza | 289
x Farm fresh pizza | 319
x Italian pizza | 329
v Tandoori paneer pizza | 339` },
    { name: 'Pasta', img: 'pasta', items: `
x Alfredo pasta | 209
x Arrabiata pasta | 209
x Mac and cheese pasta | 219
n Chicken Alfredo pasta | 229
n Chicken Arrabiata pasta | 229` },
    { name: 'Chinese', say: 'Hot from<br>the wok', items: `
x Schezwan rice | 179
x Chilli garlic noodles | 179
x Hakka noodles | 159
x Schezwan triple rice | 259
x American chop suey | 189
x Fried rice | 159
x Roasted garlic rice | 169
x Schezwan noodles | 179` },
    { name: 'Appetizers', img: 'wings', items: `
x Fries with dips | 109
n Chicken lollipop | 239
v Chilli paneer | 199
n Chilli chicken | 219
x In-house garlic bread | 129
v Veg cheese balls | 139
x Mexican nachos | 169
n Chicken wings | 199` },
    { name: 'Maggi', say: 'One hot<br>bowl', items: `
x Cream cheese garlic Maggi | 129
v Paneer schezwan Maggi | 129
x Cheese corn Maggi | 129` },
    { name: 'Coolers', img: 'mojito', items: `
x Virgin mojito | 159
x Mint lychee fizz | 159
x Green apple mojito | 159
x Bloody Mary | 159
x Cinderella mocktail | 159
x Spicy guava mojito | 159
x Sunrise mocktail | 169
x Blue lagoon mojito | 159
x Lemon ice tea | 149
x Peach ice tea | 149
x Chilli guava | 139` },
    { name: 'Soft drinks', say: 'Cold and<br>fizzy', items: `
x Water bottle 500 ml | 10
x Water bottle 1 litre | 20
x Sprite 200 ml | 30
x Coca-Cola 200 ml | 30` }
  ]
};
