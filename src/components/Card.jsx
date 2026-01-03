function Card({ image, name, onClick}){
    return (
        <div onClick={onClick}>
            <img src={image} alt={name} />
            <p>{name}</p>
        </div>
    )
}

export default Card