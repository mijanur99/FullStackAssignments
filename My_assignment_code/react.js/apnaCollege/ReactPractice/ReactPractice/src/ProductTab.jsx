import Product from "./Product";

function ProductTab() {
    let Options = ["4GB RAM", "64GB Storage", "12MP Camera"];
    return (
        <>
            <Product title ="Phone" price={10000} features={Options} />

             <Product title ="Laptop" price={60000} features={Options} />

              <Product title ="Tablet" price={40000} features={Options} />
        </>
    );
}

export default ProductTab;