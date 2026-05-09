import Nav from "./components/nav";
import Hero from "./components/hero";
import Offer from "./components/offer";
import Clients from "./components/clients";
import Services from "./components/services";
import CTA from "./components/cta";
import ThemeToggle from "./components/themeToggle";
import { Footer } from "./components/footer";

function App() {
	return (
		<>
			<ThemeToggle />

			<Nav />
			<Hero />
			<Offer />
			<Clients />
			<Services />
			<CTA />
			<Footer />
		</>
	);
}

export default App;
