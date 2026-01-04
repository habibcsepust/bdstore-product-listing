import '../App.jsx';

const ProductListing = (props) => {
  const { title, price, description, category,image,rate,count } = props;

  return (
    <div className="ProductListing">
        <img src={image} alt={title} width="150" />
       <h2>{title}</h2>
      <p className='common'><strong>Price:</strong> ${price}</p>
      <p className='common'>Rating: {rate}/5</p>
      <p className='common'>Count: {count}</p>
      <p><strong>Description:</strong> {description}</p>
      <p><strong>Category:</strong> {category}</p>
      <button className='add-to-cart'>Add To Cart</button>
    </div>
  );
};

export default ProductListing;
