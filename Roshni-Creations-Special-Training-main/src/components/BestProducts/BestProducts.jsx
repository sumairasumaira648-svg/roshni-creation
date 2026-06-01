

import CardComponent from "../CardComponent/CardComponent";
import "./BestProducts.css";

import catImg1 from "../../assets/CategoriesImgs/image54.webp";
import catImg2 from "../../assets/CategoriesImgs/image59.webp";
import catImg3 from "../../assets/CategoriesImgs/image86.webp";
import catImg4 from "../../assets/CategoriesImgs/image104.webp";
// import CardComponent from './../CardComponent/CardComponent';

const products = [
  {
    img: catImg1,
    tag: "HANDMADE",
    name: "Eternal Ruby Studs",
    price: "$1,250",
    rating: "4.9",
  },
  {
    img: catImg2,
    tag: "HANDMADE",
    name: "Stellar Gold Link",
    price: "$890",
    rating: "5.0",
  },
  {
    img: catImg3,
    tag: "HANDMADE",
    name: "Royal Emerald Cut",
    price: "$3,400",
    rating: "4.8",
  },
  {
    img: catImg4,
    tag: "HANDMADE",
    name: "Trifecta Gold Layer",
    price: "$1,850",
    rating: "4.9",
  },
];

export default function BestProducts() {
  return (
    <div className="seller">
    
      <div className="seller-top">
        <div>
          <h1>Best Sellers</h1>
          <p>The pieces our community loves most.</p>
        </div>
      </div>

      <div className="cards">
        {products.map((item, index) => (
          <CardComponent key={index} item={item} index={index} />
        ))}
      </div>
   
   
    </div>
  );
}