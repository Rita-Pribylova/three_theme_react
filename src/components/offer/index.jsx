import "./style.css";
import Button from "../button";

const Offer = () => {
	return (
		<section className="offer">
			{/* Image Section */}
			<div className="offer__img-wrapper">
				<img
					src="/img/offer/offer.jpg"
					srcSet="/img/offer/offer@2x.jpg 2x"
					alt="Offer"
					className="offer__img"
				/>
			</div>

			{/* Content Section */}
			<div className="offer__content">
				<div className="offer__stats">
					<span className="offer__stats-label">
						Благодарных клиентов
					</span>
					<span className="offer__stats-number">8.4млн</span>
				</div>

				<div className="offer__content-wrapper">
					<h2 className="offer__title">
						Мы реализуем любые ваши замыслы: то, что вы видите в
						своих мечтах и идеях, мы превращаем в реальность.
					</h2>
					<p className="offer__description">
						Независимо от того, насколько уникально ваше
						представление о доме - мы располагаем необходимыми
						ресурсами и опытом, чтобы создать пространство,
						полностью отвечающее вашим пожеланиям.
					</p>
					<Button className="offer__btn">Узнать подробнее</Button>
				</div>
			</div>
		</section>
	);
};

export default Offer;
