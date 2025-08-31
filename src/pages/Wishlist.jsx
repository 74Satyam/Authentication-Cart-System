import { useWishlist } from "../context/WishlistContext";



function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Wishlist</h1>
      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        <div>
          {wishlist.map((p) => (
            <div key={p.id} className="flex justify-between items-center border p-2 mb-2">
              <div>
                <h2>{p.name}</h2>
                <p>₹{p.price}</p>
              </div>
              <button onClick={() => removeFromWishlist(p.id)} className="bg-red-500 text-white px-2 py-1 rounded">Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
