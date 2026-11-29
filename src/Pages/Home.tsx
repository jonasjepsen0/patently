import { Hero } from '../components/Hero/Hero'
import { HowToPlay } from '../components/HowToPlay/HowToPlay'
import { InfoBox } from '../components/InfoBox/InfoBox'

export const Home = () => {
  return (
    <div>
      <Hero />
      <HowToPlay />
      <InfoBox />
    </div>
  )
}