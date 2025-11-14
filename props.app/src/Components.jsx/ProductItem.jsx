function ProductItem({title,price,imageUrl}){
    return(
        <div style={{border:"1px solid gray",
            width:"250px",
            padding:"10px",
            borderRadius:"10px"
        }}>

<img 
src={imageUrl} 
alt={title} 
style={{width:"100%" , height:"150px"}}/>
<h3>{title}</h3>
<p>Price:&{price}</p>
        </div>
    );
}
export default ProductItem;