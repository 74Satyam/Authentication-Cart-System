import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { GoogleLogin } from "@react-oauth/google";

function Navbar() {
  const { user, loginSuccess, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">
        MyStore
      </Link>
      <div className="flex items-center gap-4">
        <Link to="/cart" className="hover:underline">
          🛒 {cart.length}
        </Link>
        <Link to="/wishlist" className="hover:underline">
          ❤️ {wishlist.length}
        </Link>

        {user ? (
          <div className="flex items-center gap-2">
            {user?.picture && (
              <img
                src={user.picture}
                alt="profile"
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 transition px-3 py-1 rounded text-sm"
            >
              Logout
            </button>
          </div>
        ) : (
          <GoogleLogin
            onSuccess={loginSuccess}
            onError={() => alert("Login Failed")}
          />
        )}
      </div>
    </nav>
  );
}

export default Navbar;
