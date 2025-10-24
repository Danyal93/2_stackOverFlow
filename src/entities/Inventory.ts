import type { Item } from "./Item.js";

export class Inventory {
    public productMap: Map<number, [number, Item]> = new Map()
    addItem(item: Item, quantity: number) {
        this.productMap.set(item.code, [quantity, item])
    }
    checkItemAvailability(code: number): boolean {
        return this.productMap.has(code)
    }
    removeItem(item: Item) {

    }
}