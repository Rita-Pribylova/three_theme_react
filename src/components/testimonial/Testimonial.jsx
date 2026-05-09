import "./style.css";

const Testimonial = ({ name, rating, comment }) => {
	return (
		<div className="testimonial">
			<p className="testimonial__text">
				{comment}
			</p>
			<div className="testimonial__author">
				<span className="testimonial__name">{name}</span>
				<div className="testimonial__rating">
					{Array.from({ length: rating }).map((_, index) => (
						<span key={index} className="testimonial__star">★</span>
					))}
				</div>
			</div>
		</div>
	);
}

export default Testimonial;