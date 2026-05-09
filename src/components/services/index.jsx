import "./style.css";
import services from "../../data/service";
import ServiceCard from "../service-card/ServiceCard";

const Services = () => {
	return (
		<section className="services">
			<h3 className="services__title">Сервисы</h3>
			<div className="services__grid">
				{services.map((service) => (
					<ServiceCard key={service.id} {...service} />
				))}
			</div>
		</section>
	);
};

export default Services;
