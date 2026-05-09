import "./style.css";
import Logo from "../logo";

function Nav() {
	return (
		<nav className="nav">
			<a href="#" className="nav__logo">
				<Logo />
			</a>

			<ul className="nav__list">
				<li className="nav__item">
					<a href="#" className="nav__link nav__link--active">
						Главная
					</a>
				</li>

				<li className="nav__item">
					<a href="#" className="nav__link">
						Проекты
					</a>
				</li>

				<li className="nav__item">
					<a href="#" className="nav__link">
						О нас
					</a>
				</li>
				<li className="nav__item">
					<a href="#" className="nav__link">
						Вакансии
					</a>
				</li>

				<li className="nav__item">
					<a href="#" className="nav__link">
						Контакты
					</a>
				</li>
			</ul>

			<a href="#" className="nav__btn">
				Задать вопрос
			</a>
		</nav>
	);
}

export default Nav;
