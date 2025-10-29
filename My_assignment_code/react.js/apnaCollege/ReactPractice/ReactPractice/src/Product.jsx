import "./Product.css";

function Product({title, price, features}) {
   let isDiscounted = price < 30000;
   let styles = { backgroundColor: isDiscounted ? "lightgreen" : "lightcoral" };

  return (
    <div className="product" style={styles}>
      <h3>{title}</h3>
       
      <ul style={{ border: "1px solid black" }}>
      <p>Features:</p>
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      <h5>Price : {price}  Rs.</h5>
      {isDiscounted && <p>Discount is 5%</p>}
    </div>
  );
}

export default Product;