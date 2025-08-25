function Imageprops(props)  {
  return(
    <div>
        <div className="image-title">{props.name}</div>
        <img src={props.image} alt={props.name}  height='100px' width='100px'/>
    </div>
  )
}
export default Imageprops;