// CategoryRibbon.jsx
import "./CategoryRibbon.css";
import catImg1 from "../../assets/CategoriesImgs/image54.webp";
import catImg2 from "../../assets/CategoriesImgs/image59.webp";
import catImg3 from "../../assets/CategoriesImgs/image86.webp";
import catImg4 from "../../assets/CategoriesImgs/image104.webp";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    name: "Mangalsutra",
    img: catImg1,
  },
  {
    name: "Earrings",
    img: catImg2,
  },
  {
    name: "Necklaces",
    img: catImg4,
  },
  {
    name: "Bracelets",
    img: catImg3,
  },
  {
    name: "Mangalsutra",
    img: catImg1,
  },
  {
    name: "Earrings",
    img: catImg2,
  },
];

export default function CategoryRibbon() {
  const navigate = useNavigate();
  return (
    <div className="ribbon-wrap">
      <div className="ribbon">
        {categories.map((item, index) => (
          <div key={index}>
            <div
              onClick={() => navigate(`/products/${item.name}`)}
              className={`category-card${index + 1} category-card`}
              key={index}
            >
              <img src={item.img} alt={item.name} />
              <h3>{item.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
