import { PricingRuleManager } from './pricingRules';
import { ItemsCount } from './model';
import { PRODUCTS } from './products';
import { roundToTwo } from './utils';

export class Checkout {
    private items: ItemsCount = {};

    constructor(
        private readonly ruleManager: PricingRuleManager,
        private readonly products = PRODUCTS
    ) { }

    scan(sku: string): void {
        if (!this.products[sku]) throw new Error(`Unknown SKU: ${sku}`);
        this.items[sku] = (this.items[sku] || 0) + 1;
    }

    total(): number {
        const subtotal = Object.entries(this.items).reduce(
            (sum, [sku, count]) => sum + this.products[sku as string].price * count,
            0
        );

        const discount = this.ruleManager.calculateTotalDiscount({ items: this.items, products: this.products });
        return roundToTwo(subtotal - discount);
    }

    getItems() {
        return { ...this.items };
    }

    clear() {
        this.items = {};
    }
}