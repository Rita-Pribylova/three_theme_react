import "./style.css";
import testimonials from "../../data/testimonials";
import Testimonial from "../testimonial/Testimonial";

const Clients = () => {
	return (
		<section className="clients">
			<div className="clients__grid">
				<h3 className="clients__title">
					Отзывы <br />
					наших клиентов
				</h3>

				{testimonials.map((testimonial) => (
					<Testimonial key={testimonial.id} {...testimonial} />
				))}
			</div>
		</section>
	);
};

export default Clients;
