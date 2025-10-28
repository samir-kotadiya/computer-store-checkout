import { Checkout } from "../src/checkout";
import { PricingRuleFactory, PricingRuleManager } from "../src/pricingRules";

function assertEquals(actual: number, expected: number, msg: string) {
    const eps = 0.01;
    if (Math.abs(actual - expected) > eps) {
        throw new Error(`${msg}: expected ${expected}, got ${actual}`);
    } else {
        console.log(`${msg}`);
    }
}

export function runTests() {
    const ruleManager = new PricingRuleManager();
    ruleManager.addRule(PricingRuleFactory.multiBuy('r1', 'atv', 3, 2));
    ruleManager.addRule(PricingRuleFactory.bulkDiscount('r2', 'ipd', 4, 499.99));

    // 3 for 2 Apple TVs
    const co1 = new Checkout(ruleManager);
    ['atv', 'atv', 'atv', 'vga'].forEach((s) => co1.scan(s));
    assertEquals(co1.total(), 249.0, '3 for 2 Apple TVs');

    // Bulk iPad discount
    const co2 = new Checkout(ruleManager);
    ['atv', 'ipd', 'ipd', 'atv', 'ipd', 'ipd', 'ipd'].forEach((s) => co2.scan(s));
    assertEquals(co2.total(), 2718.95, 'Bulk iPad discount');

    // Dynamic rule toggling
    ruleManager.toggleRule('r1', false);
    const co3 = new Checkout(ruleManager);
    ['atv', 'atv', 'atv'].forEach((s) => co3.scan(s));
    assertEquals(co3.total(), 3 * 109.5, 'Disabled multi-buy rule');

    console.log('All tests passed');
}

if (require.main === module) {
    runTests();
}