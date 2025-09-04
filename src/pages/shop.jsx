
import { Outlet, Link } from "react-router-dom";

const Shop = () => {
  return (
    <div>
      <h1>Shop Page</h1>
      <nav>
        <Link to="">All Products</Link> |{" "}
        <Link to="mens">Mens</Link> |{" "}
        <Link to="womens">Womens</Link>
      </nav>
      <Outlet />
    </div>
  );
};

export default Shop;