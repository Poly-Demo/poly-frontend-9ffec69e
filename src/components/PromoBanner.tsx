type PromoBannerProps = {
  message: string;
};

const PromoBanner = ({ message }: PromoBannerProps) => {
  return (
    <div className="bg-indigo-600 py-2" data-testid="promo-banner">
      <div className="container mx-auto px-4">
        <p className="text-white text-center text-sm">{message}</p>
      </div>
    </div>
  );
};

export default PromoBanner;
