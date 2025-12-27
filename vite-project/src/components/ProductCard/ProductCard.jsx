import styles from './ProductCard.module.scss';
import { products } from '../../data/products';


const ProductCard = ({ product }) => {
    return (
        <div>
            <div className={styles.card}>
                <img src={product.image} alt={product.title} />
                <div className={styles.content}>
                <h3 className={styles.title}>{product.title}</h3>
                <p className={styles.price}>{product.price}</p>
                <p className={styles.description}>{product.description}</p>
                </div>
                <button className={styles.button}> Button</button>
            </div>
        </div>


       
    );
}; 


export default ProductCard;