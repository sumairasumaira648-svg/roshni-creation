// Card component
import "react";
import { Heart, Star } from "lucide-react";

const CardComponent = ({item,index}) => {
  return (
     <div className="card" key={index}>
          {/* card img part */}
          <div className="img-box">
            <img src={item.img} alt="" />

            <span className="heart">
              <Heart size={20} />
            </span>
          </div>

          {/* lower text part */}
          <div className="content">
            <small>{item.tag}</small>

            <h2>{item.name}</h2>

            <div className="bottom">
              <h3>{item.price}</h3>

              <p>
                <Star size={12} fill="#f4c27a" stroke="none" />
                {item.rating}
              </p>
            </div>
          </div>
        </div>
  );
};
export default CardComponent;