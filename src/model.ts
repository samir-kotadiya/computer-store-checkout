export interface Product {
    sku: string;
    name: string;
    price: number;
};

export type ItemsCount = Record<string, number>;

export interface PricingContext {
    items: ItemsCount;
    products: Record<string, Product>;
};

export interface PricingRule {
    id: string;
    description?: string;
    isActive?: boolean;
    apply(context: PricingContext): number; // returns discount
};