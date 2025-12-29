import HeaderSection from './HeaderSection'
import Hero from './HeroSection'
import CoreFunctions from './Functions'
import Benefits from './BenefitsSection'
import FooterSec from './FooterSection'
import newlogo from '../../assets/newlogo.png'


export default function landingMain(){
     const links = [
    { label: "About",   href: "/about"   },
    { label: "Contact", href: "/contact" },
    { label: "More",    href: "/more"    },
  ];

    return(
        <div>
            <HeaderSection logo={newlogo} brand={"Prodify"} links={links}/>
            <Hero title={"own your productivity"} slogan={"Plan, rate, and review your productivity all in one place. With Prodify"} btname={"Get Started"} />
            <CoreFunctions/>
            <Benefits/>
            <FooterSec/>
        </div>
    )
}