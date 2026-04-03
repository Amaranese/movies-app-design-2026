
import Seasons from './components/Seasons/Seasons';
import InfoPanel from './components/InfoPanel/InfoPanel';
import PricingPlans from './components/PricingPlans/PricingPlans';
import { seasonsData, seriesInfo, pricingFeatures, pricingPlans } from './data/mockData';
import './styles/App.scss';

function App() {
  return (
    <div className="app">
      <div className="app__container">
        <div className="app__content">
          <Seasons seasons={seasonsData} />
          <InfoPanel seriesInfo={seriesInfo} />
        </div>
      </div>
      <PricingPlans features={pricingFeatures} plans={pricingPlans} />
    </div>
  );
}

export default App;