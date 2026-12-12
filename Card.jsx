function Card(props) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={props.image} alt={props.title} />
      </div>
      <div className="product-content">
        <h2>{props.title}</h2>
        <p className="product-price">${Number(props.price).toFixed(2)}</p>
      </div>
    </article>
  )
}

export default Card
