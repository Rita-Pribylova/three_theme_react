import "./style.css";
import Button from "../button";

const CTA = () => {
	return (
		<section className="cta">
			{/* Content */}
			<div className="cta__content-wrapper">
				<div className="cta__content">
					<h3 className="cta__title">
						Начните
						<br />
						свой проект
						<br />
						прямо сейчас!
					</h3>
					<p className="cta__description">
						Мы сделаем всё для вашего <br />
						удобства — чтобы будущее вас <br />и вашей семьи стало
						ещё лучше.
					</p>
				</div>
				<div className="cta__btn">
					<Button className="btn--cta">Напишите нам</Button>
				</div>
			</div>
		</section>
	);
};

export default CTA;
