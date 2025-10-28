import { PricingRule, PricingContext } from './model';
import { roundToTwo } from './utils';

export class PricingRuleFactory {
    static multiBuy(id: string, sku: string, requiredQty: number, payQty: number): PricingRule {
        return {
            id,
            description: `Buy ${requiredQty} pay for ${payQty} (${sku})`,
            isActive: true,
            apply: ({ items, products }: PricingContext) => {
                const count = items[sku] || 0;
                if (count < requiredQty) return 0;
                const unitPrice = products[sku].price;
                const groups = Math.floor(count / requiredQty);
                const discount = groups * (requiredQty - payQty) * unitPrice;
                return roundToTwo(discount);
            },
        };
    }

    static bulkDiscount(id: string, sku: string, threshold: number, newPrice: number): PricingRule {
        return {
            id,
            description: `Bulk discount for ${sku} beyond ${threshold} items`,
            isActive: true,
            apply: ({ items, products }: PricingContext) => {
                const count = items[sku] || 0;
                if (count <= threshold) return 0;
                const orig = products[sku].price;
                const discount = count * (orig - newPrice);
                return roundToTwo(discount);
            },
        };
    }

    static bundle(id: string, triggerSku: string, freeSku: string, ratio = 1): PricingRule {
        return {
            id,
            description: `Buy ${triggerSku}, get ${freeSku} free`,
            isActive: true,
            apply: ({ items, products }: PricingContext) => {
                const triggerCount = items[triggerSku] || 0;
                const freeCount = items[freeSku] || 0;
                const eligible = Math.min(triggerCount * ratio, freeCount);
                const discount = eligible * products[freeSku].price;
                return roundToTwo(discount);
            },
        };
    }
}

export class PricingRuleManager {
    private rules: Map<string, PricingRule> = new Map();

    addRule(rule: PricingRule): void {
        this.rules.set(rule.id, rule);
    }

    removeRule(id: string): void {
        this.rules.delete(id);
    }

    toggleRule(id: string, active: boolean): void {
        const rule = this.rules.get(id);
        if (rule) rule.isActive = active;
    }

    getActiveRules(): PricingRule[] {
        return Array.from(this.rules.values()).filter((r) => r.isActive);
    }

    calculateTotalDiscount(context: PricingContext): number {
        return this.getActiveRules().reduce((sum, rule) => sum + rule.apply(context), 0);
    }
}