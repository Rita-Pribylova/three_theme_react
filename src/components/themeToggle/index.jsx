import { useRef } from "react";
import "./style.css";

const ThemeToggle = () => {
	const lightRef = useRef(null);
	const mediumRef = useRef(null);
	const darkRef = useRef(null);

	const clickHandler = (element) => {
		lightRef.current.classList.remove("active");
		mediumRef.current.classList.remove("active");
		darkRef.current.classList.remove("active");

		element.classList.add("active");

		document.body.setAttribute("data-theme", element.dataset.theme);
	};

	return (
		<div className="themeToggle">
			<button
				className="themeToggle__button"
				ref={lightRef}
				onClick={(e) => clickHandler(e.target)}
				data-theme="light"
			>
				<span className="themeToggle__button-icon"></span>
				Light
			</button>
			<button
				className="themeToggle__button"
				ref={mediumRef}
				onClick={(e) => clickHandler(e.target)}
				data-theme="medium"
			>
				<span className="themeToggle__button-icon"></span>
				Medium
			</button>
			<button
				className="themeToggle__button"
				ref={darkRef}
				onClick={(e) => clickHandler(e.target)}
				data-theme="dark"
			>
				<span className="themeToggle__button-icon"></span>
				Dark
			</button>
		</div>
	);
};

export default ThemeToggle;
