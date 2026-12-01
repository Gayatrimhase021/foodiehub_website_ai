export const categories = [
  { name: "Pizza", emoji: "🍕", color: "peach" },
  { name: "Burger", emoji: "🍔", color: "yellow" },
  { name: "Pasta", emoji: "🍝", color: "pink" },
  { name: "Sandwich", emoji: "🥪", color: "green" },
  { name: "Indian Food", emoji: "🍛", color: "lilac" },
  { name: "Desserts", emoji: "🍰", color: "blue" },
];

export const foods = [
  { id: 1, name: "Truffle Mushroom Pizza", category: "Pizza", description: "Wild mushrooms, creamy truffle & mozzarella", price: 18.5, rating: 4.9, time: "25 min", tag: "Bestseller", image: "photo-1579751626657-72bc17010498" },
  { id: 2, name: "The Classic Smash", category: "Burger", description: "Double smash patty, aged cheddar & house sauce", price: 14, rating: 4.8, time: "20 min", tag: "Fan favorite", image: "photo-1568901346375-23c9450c58cd" },
  { id: 3, name: "Creamy Tuscan Pasta", category: "Pasta", description: "Sun-dried tomato, spinach & parmesan cream", price: 16.5, rating: 4.9, time: "22 min", tag: "Chef's pick", image: "photo-1473093295043-cdd812d0e601" },
  { id: 4, name: "Crispy Chicken Club", category: "Sandwich", description: "Buttermilk chicken, ripe avocado & crunchy slaw", price: 13.5, rating: 4.7, time: "18 min", tag: "", image: "photo-1606755962773-d324e0a13086" },
  { id: 5, name: "Butter Chicken Bowl", category: "Indian Food", description: "Slow-cooked tomato curry with fluffy basmati rice", price: 17, rating: 4.9, time: "28 min", tag: "Bestseller", image: "photo-1603894584373-5ac82b2ae398" },
  { id: 6, name: "Brownie à la Mode", category: "Desserts", description: "Warm fudge brownie with vanilla bean ice cream", price: 9.5, rating: 4.8, time: "12 min", tag: "Sweet treat", image: "photo-1564355808539-22fda35bed7e" },
  { id: 7, name: "Margherita Classica", category: "Pizza", description: "San Marzano tomato, creamy mozzarella & basil", price: 15, rating: 4.8, time: "23 min", tag: "", image: "photo-1571407970349-bc81e7e96d47" },
  { id: 8, name: "Crispy Falafel Burger", category: "Burger", description: "Herby falafel, pickled onion & tahini yoghurt", price: 12.5, rating: 4.7, time: "19 min", tag: "Plant based", image: "photo-1520072959219-c595dc870360" },
  { id: 9, name: "Tikka Masala", category: "Indian Food", description: "Tandoor-kissed chicken in a silky spiced sauce", price: 18, rating: 4.9, time: "30 min", tag: "", image: "photo-1565557623262-b51c2513a641" },
  { id: 10, name: "Strawberry Cheesecake", category: "Desserts", description: "New York-style cheesecake, fresh berry compote", price: 8.5, rating: 4.8, time: "10 min", tag: "", image: "photo-1533134242443-d4fd215305ad" },
  { id: 11, name: "Pesto Garden Panini", category: "Sandwich", description: "Basil pesto, grilled zucchini & melting provolone", price: 12, rating: 4.6, time: "17 min", tag: "", image: "photo-1528735602780-2552fd46c7af" },
  { id: 12, name: "Spicy Vodka Rigatoni", category: "Pasta", description: "Rigatoni in a velvety tomato-vodka sauce", price: 16, rating: 4.8, time: "21 min", tag: "A little kick", image: "photo-1551183053-bf91a1d81141" },
];

export const imageUrl = (id, width = 720) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
