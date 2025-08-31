import { useCart } from "../context/CartContext";




function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();
  const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
  

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Cart</h1>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div>
          {cart.map((p) => (
            <div key={p.id} className="flex justify-between items-center border p-2 mb-2">
              <div>
                <h2>{p.name}</h2>
                <p>₹{p.price} x {p.quantity}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => decreaseQty(p.id)} className="px-2 bg-gray-300">-</button>
                <button onClick={() => increaseQty(p.id)} className="px-2 bg-gray-300">+</button>
                <button onClick={() => removeFromCart(p.id)} className="bg-red-500 text-white px-2 py-1 rounded">Remove</button>
              </div>
            </div>
          ))}
          <h2 className="text-xl font-bold mt-4">Total: ₹{total}</h2>
        </div>
      )}
    </div>
  );
}

export default Cart;
