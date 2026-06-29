
'use strict';

const TripCalculator = {
  destinationRates: {
    Santorini: 520,
    Maldives: 780,
    Kyoto: 640,
    Amalfi: 590,
    Bali: 420,
    Patagonia: 700
  },

  flightRates: {
    economy: 1.0,
    premium: 1.35,
    business: 1.85,
    first: 2.45
  },

  hotelRates: {
    3: 180,
    4: 280,
    5: 420
  },

  travelStyleRates: {
    budget: 0.85,
    standard: 1.0,
    luxury: 1.35
  },

  travelStyleLabels: {
    budget: 'Budget',
    standard: 'Standard',
    luxury: 'Luxury'
  },

  addOnRates: {
    privateTour: 850,
    spaPackage: 620,
    diningExperience: 420,
    travelInsurance: 180
  },

  baseDailySpend: 125,
  transferFee: 95,
  serviceFee: 0.12,

  init() {
    this.cacheElements();
    this.attachEvents();
    this.reset();
  },

  cacheElements() {
    this.destinationEl = document.getElementById('destination');
    this.travelersEl = document.getElementById('travelers');
    this.daysEl = document.getElementById('days');
    this.travelStyleEl = document.getElementById('travel-style');
    this.hotelClassEl = document.getElementById('hotel-class');
    this.flightClassEl = document.getElementById('flight-class');
    this.transfersEl = document.getElementById('transfers');
    this.addonEls = document.querySelectorAll('input[name="addon"]');
    this.calculateBtn = document.getElementById('calculate-btn');
    this.resetBtn = document.getElementById('reset-btn');
    this.totalEl = document.getElementById('estimate-total');
    this.estimateSummaryEl = document.getElementById('estimate-summary');
    this.estimateNoteEl = document.getElementById('estimate-note');
  },

  attachEvents() {
    if (this.calculateBtn) {
      this.calculateBtn.addEventListener('click', () => this.calculate());
    }

    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', () => this.reset());
    }
  },

  calculate() {
    const destination = this.destinationEl.value;
    const travelers = parseInt(this.travelersEl.value, 10) || 0;
    const days = parseInt(this.daysEl.value, 10) || 0;
    const travelStyle = this.travelStyleEl.value;
    const hotelClass = this.hotelClassEl.value;
    const flightClass = this.flightClassEl.value;
    const transfers = this.transfersEl.value;

    if (!destination || travelers < 1 || days < 1 || !travelStyle || !hotelClass || !flightClass) {
      this.totalEl.textContent = '$0';
      if (this.estimateSummaryEl) {
        this.estimateSummaryEl.textContent = 'Complete the calculator fields and click Calculate Cost to see your trip estimate.';
      }
      if (this.estimateNoteEl) {
        this.estimateNoteEl.textContent = 'Select destination, travel style, hotel class and flight class, then click Calculate Cost.';
      }
      return;
    }

    const destinationFlightBase = this.destinationRates[destination] || 0;
    const hotelRate = this.hotelRates[hotelClass] || 0;
    const flightMultiplier = this.flightRates[flightClass] || 1;
    const styleMultiplier = this.travelStyleRates[travelStyle] || 1;

    const accommodationCost = hotelRate * days;
    const dailySpend = this.baseDailySpend * travelers * days;
    const flightCost = destinationFlightBase * flightMultiplier * travelers;
    const transferCost = transfers === 'yes' ? this.transferFee * travelers : 0;
    const selectedAddOns = this.getSelectedAddOns();
    const addOnsTotal = selectedAddOns.reduce((sum, addon) => sum + (this.addOnRates[addon] || 0), 0);

    const subtotal = dailySpend + accommodationCost + flightCost + transferCost + addOnsTotal;
    const serviceCharge = subtotal * this.serviceFee;
    const total = Math.round((subtotal + serviceCharge) * styleMultiplier);

    this.totalEl.textContent = this.formatCurrency(total);

    if (this.estimateSummaryEl) {
      const styleLabel = this.travelStyleLabels[travelStyle] || 'Standard';
      const travellerText = travelers === 1 ? 'traveller' : 'travellers';
      this.estimateSummaryEl.textContent = `Estimated cost for ${travelers} ${travellerText} to ${destination} for ${days} days: ${this.formatCurrency(total)} – ${styleLabel} Travel Package.`;
    }

    if (this.estimateNoteEl) {
      this.estimateNoteEl.textContent = 'Your estimate has been calculated. Adjust any option and click Calculate Cost again to update it.';
    }
  },

  getSelectedAddOns() {
    return Array.from(this.addonEls)
      .filter(addon => addon.checked)
      .map(addon => addon.value);
  },

  reset() {
    if (this.destinationEl) this.destinationEl.value = '';
    if (this.travelersEl) this.travelersEl.value = '2';
    if (this.daysEl) this.daysEl.value = '7';
    if (this.travelStyleEl) this.travelStyleEl.value = '';
    if (this.hotelClassEl) this.hotelClassEl.value = '';
    if (this.flightClassEl) this.flightClassEl.value = '';
    if (this.transfersEl) this.transfersEl.value = 'yes';
    this.addonEls.forEach(addon => addon.checked = false);
    this.totalEl.textContent = '$0';
    if (this.estimateSummaryEl) {
      this.estimateSummaryEl.textContent = 'Complete the calculator fields and click Calculate Cost to see your trip estimate.';
    }
    if (this.estimateNoteEl) {
      this.estimateNoteEl.textContent = 'Complete the form to view a customised trip estimate.';
    }
  },

  formatCurrency(amount) {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      maximumFractionDigits: 0
    }).format(amount);
  }
};

window.addEventListener('DOMContentLoaded', () => {
  TripCalculator.init();
  console.log('WanderLux Calculator Script Loaded ✓');
});
