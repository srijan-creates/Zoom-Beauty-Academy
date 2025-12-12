import * as Components from "../../constants"
import { CloudyImg } from "../../constants/images"
import PageHero from "../../components/PageHero/PageHero"
const Career = () => {
  return (
    <>
    <PageHero
        title="Career"
        subtitle=" "
        backgroundImage={CloudyImg}
      />
    <Components.Awards/>
    <Components.Affiliation/>
    <Components.StudentsAchievement/>
    <Components.Testimonials/>
    </>
  )
}

export default Career