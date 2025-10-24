import type { Item } from "./Item";

export class Inventory {
    public productMap: Map<number, [number, Item]> = new Map()
    addItem(item: Item, quantity: number) {
        console.log(`item ${item.name} is added`)
        this.productMap.set(item.code, [quantity, item])
    }
    checkItemAvailability(code: number): boolean {
        return this.productMap.has(code)
    }
    reduceItem(code: number, quantity: number) {
        const [oldQuantity, item] = this.productMap.get(code) as [number, Item]
        this.productMap.set(code, [oldQuantity - quantity, item])
    }
}