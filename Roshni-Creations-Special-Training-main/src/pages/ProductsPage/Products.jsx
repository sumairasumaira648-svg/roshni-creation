import "./Products.css";
import { Heart, Star } from "lucide-react";
import { allProducts } from "../../assets/allProducts";
import { useParams } from "react-router-dom";

export default function Products() {
  const { category } = useParams();
  console.log("category", category);
  console.log(allProducts[category]);
  const products = allProducts[category.toLowerCase()];
  console.log("products", products);
  return (
    <section className="products-page">
      <div className="category-section" key={category}>
        <h1>{category}</h1>

        <div className="products-grid">
          {products.map((item, index) => (
            <div className="card" key={index}>
              <div className="img-box">
                <img src={item.img} alt="" />

                <span className="heart">
                  <Heart size={20} />
                </span>
              </div>

              <div className="content">
                <small>{item.tag}</small>

                <h2>{item.name}</h2>

                <div className="bottom">
                  <h3>{item.price}</h3>

                  <p>
                    <Star size={14} fill="#f4c27a" stroke="none" />
                    {item.rating}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
