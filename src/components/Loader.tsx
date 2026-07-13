import { useLoader } from '../store/LoaderContext';

const SPINNER_GIF =
  'https://s3-eu-west-1.amazonaws.com/fs.capillary.eu/intouch_creative_assets/c271de6866ca7a8dcaed.gif';

export function Loader() {
  const { isLoading } = useLoader();
  if (!isLoading) return null;
  return (
    <div className="bg_overlay" data-testid="global-loader">
      <div className="loader_icon">
        <img src={SPINNER_GIF} alt="Loading" width={64} height={64} />
      </div>
    </div>
  );
}
