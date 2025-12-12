import { head1, head2, head3 } from '../../constants/images';

const Academy = () => {
  const images = [head1, head2, head3];

  return (
    <section className="w-full font-display py-12">
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="mb-8 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl lg:text-3xl font-semibold mb-4 text-secondary">Why Zoom Beauty Academy</h2>
          <p className="text-base lg:text-lg text-black/90 leading-relaxed">
            Zoom Beauty Academy empowers aspiring beauty professionals with expert training, hands-on experience, and career-focused education for a successful future.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-center gap-6">
          {images.map((image, id) => (
            <div
              key={id}
              className="w-full max-w-[300px] sm:max-w-[350px] aspect-[4/3] overflow-hidden rounded-lg shadow-md"
            >
              <img
                src={image}
                alt={`Zoom Beauty Academy ${id + 1}`}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Academy;
