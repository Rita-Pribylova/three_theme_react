import "./style.css";

const ServiceCard = ({ id, title, description }) => {
	return (
		<div className="serviceCard">
			<span className="serviceCardNumber">{id < 10 ? `0${id}` : id}</span>
			<div className="serviceCardContent">
				<h4 className="serviceCardTitle">{title}</h4>
				<p className="serviceCardDescription">{description}</p>
			</div>
		</div>
	);
};

export default ServiceCard;
