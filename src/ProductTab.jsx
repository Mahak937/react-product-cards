import Product from "./Product"

function ProductTab() {
let styles = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",   // horizontal center
    alignItems: "center",       // vertical center
    height: "70vh"             // full screen height 🔥
};
    return(
        <div style = {styles}>
            <Product title = "Headphones" idx = {0}/>
            <Product title = "Smart Watch" idx = {1} />
            <Product title = "Keyboard" idx = {2}  />
            <Product title = "Backpack" idx = {3} />
        </div>
    )
    
}
export default ProductTab;