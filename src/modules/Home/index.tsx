import Hero from "./components/Hero/Hero";
import PartnersOfSuccess from "./components/PartnersOfSuccess/PartnersOfSuccess";
import Questions from "./components/Questions/Questions";
import Steps from "./components/Steps/Steps";
import Streamlining from "./components/Streamlining/Streamlining";

export default function Home() {
 
  return (
  <>
  <Hero />
  <Streamlining/>
  <Steps/>
 <PartnersOfSuccess />
 <Questions />
  </>
  );
}