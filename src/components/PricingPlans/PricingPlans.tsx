import React, { useState } from 'react';
import type { PricingFeature, PricingPlan } from '../../types';
import './PricingPlans.scss';

interface PricingPlansProps {
  features: PricingFeature[];
  plans: PricingPlan[];
}

const PricingPlans: React.FC<PricingPlansProps> = ({ features, plans }) => {
  const [selectedPlan, setSelectedPlan] = useState<string>('standard');

  const renderFeatureValue = (value: string | boolean) => {
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    return value;
  };


  const handleTabKeyDown = (event: React.KeyboardEvent, planId: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelectedPlan(planId);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const currentIndex = plans.findIndex(plan => plan.id === selectedPlan);
      const nextIndex = event.key === 'ArrowLeft' 
        ? (currentIndex - 1 + plans.length) % plans.length
        : (currentIndex + 1) % plans.length;
      setSelectedPlan(plans[nextIndex].id);
      

      const newTabId = `plan-tab-${plans[nextIndex].id}`;
      setTimeout(() => {
        document.getElementById(newTabId)?.focus();
      }, 0);
    }
  };

  const selectedPlanData = plans.find(plan => plan.id === selectedPlan);

  return (
    <div className="pricing-plans">
      <div className="pricing-plans__container">
        <div className="pricing-plans__header">
          <h2 className="pricing-plans__title">
            Compare our plans and find the right one for you
          </h2>
          <p className="pricing-plans__description">
            StreamVibe offers three different plans to fit your needs: Basic, Standard, and Premium. Compare the features of each plan and choose the one that's right for you.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="pricing-plans__desktop">
          <table className="pricing-table">
            <thead>
              <tr className="pricing-table__header">
                <th className="pricing-table__feature-header">Features</th>
                <th className="pricing-table__plan-header">
                  Basic
                </th>
                <th className="pricing-table__plan-header pricing-table__plan-header--popular">
                  <span className="pricing-table__plan-header-text">Standard</span>
                  <span className="pricing-table__popular-badge">Popular</span>
                </th>
                <th className="pricing-table__plan-header">
                  Premium
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature) => (
                <tr key={feature.name} className="pricing-table__row">
                  <td className="pricing-table__feature">{feature.name}</td>
                  <td className="pricing-table__value">
                    {renderFeatureValue(feature.basic)}
                  </td>
                  <td className="pricing-table__value pricing-table__value--popular">
                    {renderFeatureValue(feature.standard)}
                  </td>
                  <td className="pricing-table__value">
                    {renderFeatureValue(feature.premium)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Version */}
        <div className="pricing-plans__mobile">
          <div className="pricing-plans__tabs" role="tablist" aria-label="Pricing plans">
            {plans.map((plan) => (
              <button
                key={plan.id}
                className={`pricing-plans__tab ${
                  selectedPlan === plan.id ? 'pricing-plans__tab--active' : ''
                }`}
                onClick={() => setSelectedPlan(plan.id)}
                onKeyDown={(e) => handleTabKeyDown(e, plan.id)}
                role="tab"
                aria-selected={selectedPlan === plan.id}
                aria-controls={`plan-panel-${plan.id}`}
                id={`plan-tab-${plan.id}`}
                tabIndex={selectedPlan === plan.id ? 0 : -1}
              >
                {plan.name}
              </button>
            ))}
          </div>

          {selectedPlanData && (
            <div 
              className="pricing-card"
              role="tabpanel"
              id={`plan-panel-${selectedPlanData.id}`}
              aria-labelledby={`plan-tab-${selectedPlanData.id}`}
            >
              <div className="pricing-card__header">
                <div className="pricing-card__price">
                  <span className="pricing-card__price-label">Price</span>
                  <span className="pricing-card__price-value">{selectedPlanData.price}</span>
                </div>
                <div className="pricing-card__trial">
                  <span className="pricing-card__trial-label">Free Trial</span>
                  <span className="pricing-card__trial-value">{selectedPlanData.features.freeTrial}</span>
                </div>
              </div>

              <div className="pricing-card__main-content">
                <div className="pricing-card__feature pricing-card__feature--full-width">
                  <span className="pricing-card__feature-label">Content</span>
                  <span className="pricing-card__feature-value">{selectedPlanData.features.content}</span>
                </div>

                <div className="pricing-card__feature pricing-card__feature--full-width">
                  <span className="pricing-card__feature-label">Devices</span>
                  <span className="pricing-card__feature-value">{selectedPlanData.features.devices}</span>
                </div>
              </div>

              <div className="pricing-card__features">
                <div className="pricing-card__feature">
                  <span className="pricing-card__feature-label">Cancel Anytime</span>
                  <span className="pricing-card__feature-value">{selectedPlanData.features.cancelAnytime}</span>
                </div>

                <div className="pricing-card__feature">
                  <span className="pricing-card__feature-label">HDR</span>
                  <span className="pricing-card__feature-value">{selectedPlanData.features.hdr}</span>
                </div>

                <div className="pricing-card__feature">
                  <span className="pricing-card__feature-label">Dolby Atmos</span>
                  <span className="pricing-card__feature-value">{selectedPlanData.features.dolbyAtmos}</span>
                </div>

                <div className="pricing-card__feature">
                  <span className="pricing-card__feature-label">Ad - Free</span>
                  <span className="pricing-card__feature-value">{selectedPlanData.features.adFree}</span>
                </div>

                <div className="pricing-card__feature">
                  <span className="pricing-card__feature-label">Offline Viewing</span>
                  <span className="pricing-card__feature-value">{selectedPlanData.features.offlineViewing}</span>
                </div>

                <div className="pricing-card__feature">
                  <span className="pricing-card__feature-label">Family Sharing</span>
                  <span className="pricing-card__feature-value">{selectedPlanData.features.familySharing}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PricingPlans;
