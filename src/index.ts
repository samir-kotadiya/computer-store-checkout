import { PricingRuleManager, PricingRuleFactory } from './pricingRules';
import { Checkout } from './checkout';

const ruleManager = new PricingRuleManager();

// add rules
ruleManager.addRule(PricingRuleFactory.multiBuy('rule-atv-3for2', 'atv', 3, 2));
ruleManager.addRule(PricingRuleFactory.bulkDiscount('rule-ipd-bulk', 'ipd', 4, 499.99));
ruleManager.addRule(PricingRuleFactory.bundle('rule-mbp-vga', 'mbp', 'vga'));

// create checkout instance
const co = new Checkout(ruleManager);

// scan items
co.scan('atv');
co.scan('atv');
co.scan('atv');
co.scan('vga');

console.log('Total:', co.total());