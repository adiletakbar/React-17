import { useState } from "react";
import ProductCard from "../ProductCard";
import { products as p } from "../../../data/products";
import styles from "./ProductGrid.module.scss";


export default function ProductGrid(){
    const [products, setProducts] = useState(p);
    return(
        <div>
            <div className={styles.grid}>
                <h1 className={styles.title}>Products</h1>
                {products.map((p) => (
                    <ProductCard key = {p.id} product={p} />
                ))}
            </div>
        </div>
    )

}