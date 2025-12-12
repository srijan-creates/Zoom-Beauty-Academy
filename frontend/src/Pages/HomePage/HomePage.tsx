import * as Components from '../../constants';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


function HomePage() {

  return (
<>
<Components.Hero/>
<Components.About/>
<Components.Course/>
<Components.BeautyServices/>
<Components.Awards/>
<Components.Affiliation/>
<Components.StudentsAchievement/>
<Components.Testimonials/>
</>
  )
}

export default HomePage;
