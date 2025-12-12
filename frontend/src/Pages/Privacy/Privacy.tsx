import { CloudyImg } from '../../constants/images';
import { PrivacyData } from '../../constants/PrivacyData';
import PageHero from '../../components/PageHero/PageHero';

const Privacy = () => {
  return (
    <>
      <PageHero title="Privacy" subtitle="Policy" backgroundImage={CloudyImg} />

      <section className="max-w-[1300px] mx-auto px-4 py-12 font-display space-y-10">
        {PrivacyData.map((section, idx) => (
          <article key={idx}>
            <h2 className="text-2xl font-semibold mb-4 text-primary">{section.title}</h2>
            <p className="text-black/90 leading-relaxed whitespace-pre-line">{section.content}</p>
          </article>
        ))}
      </section>
    </>
  );
};

export default Privacy;
