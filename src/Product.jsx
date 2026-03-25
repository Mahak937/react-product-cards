import "./Product.css";
import Price from "./Price";

function Product({title, idx}) {
    let oldPrices = ["1500", "1800", "1200", "2000"];
    let newPrices = ["800", "1200", "700", "1000"];
    let description = ["Clear sound with deep bass", 
        "Track fitness and notifications", 
        "Smooth and fast typing", 
        "Spacious and easy to carry"];
 
    return(
        <div className="Product">
            <h4>{title}</h4>
            <p> {description [idx]}</p>
            <Price oldPrice = {oldPrices[idx]} newPrice = {newPrices[idx]} />
        </div>
    );
    
}
export default Product;