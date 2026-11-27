import Header from "./component/Header";
import HeroSection from "./component/HeroSection";

export default function App() {
  return (
	<div data-theme="light" className="w-full h-dvh overflow-auto flex flex-col gap-6 bg-[#FAF8FF]">
		<Header/>
		<HeroSection/>
	</div>
  )
}

