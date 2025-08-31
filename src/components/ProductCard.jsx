import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();


  

  return (
    <div className="border rounded p-4 shadow">
      <img src={product.image} alt={product.name} className="h-40 mx-auto" />
      <h2 className="text-lg font-bold">{product.name}</h2>
      <p>₹{product.price}</p>
      <div className="flex gap-2 mt-2">
        <button onClick={() => addToCart(product)} className="bg-green-500 px-2 py-1 text-white rounded">Add to Cart</button>
        <button onClick={() => addToWishlist(product)} className="bg-pink-500 px-2 py-1 text-white rounded">❤️ Wishlist</button>
      </div>
    </div>
  );
}

export default ProductCard;
