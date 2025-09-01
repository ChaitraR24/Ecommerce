// import React, { useContext } from 'react'
// import './CSS/Category.css'
// import { Context } from '../Context/Context'
// import Item from '../Components/Item/Item'

// const Category = (props) => {
//   const {all_product} = useContext(Context);
//   return (
//     <div className='category'>
//       <div className='category-products'>
//         {all_product.map((item,i)=>{
//           if(props.category===item.category){
//             return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
//           }
//           else{
//             return null;
//           }
//         })}
//       </div>
      
//     </div>
//   )
// }

// export default Category




import React, { useContext } from 'react'
import './CSS/Category.css'
import { Context } from '../Context/Context'
import Item from '../Components/Item/Item'

const Category = (props) => {
  const { all_product } = useContext(Context);

  // Filter products by category (case-insensitive)
  const filteredProducts = all_product.filter(item => {
    if (!props.category) return true; // ✅ show all if category not passed
    return item.category?.toLowerCase() === props.category?.toLowerCase();
  });

  return (
    <div className='category'>
      <div className='category-products'>
        {filteredProducts.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>
    </div>
  )
}

export default Category


