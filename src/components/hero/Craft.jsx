const Craft = () => {
	return (
		<div className="hero__craft">
			<h1 className="hero__craft-title">
				Дома мечты: строим
				<br />
				будущее сегодня.
			</h1>
			<div className="hero__craft-img-wrapper">
				<img
					className="hero__craft-img"
					src="/img/hero/craft.jpg"
					srcSet="/img/hero/craft@2x.jpg 2x"
					alt="Craft"
				/>
			</div>
		</div>
	);
};

export default Craft;
