
import styles from './Product.module.css';
const ProductCard = () => {
  return (
    <div className={styles.card} >
      <div>
        <h2 className='bg-amber-400 p-3 font-bold text-center hover:bg-sky-500 cursor-pointer text'>Product Name</h2>
      </div>
    </div>
  )
}

export default ProductCard
