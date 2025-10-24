import type { Coin } from "../entities/Coin"
import type { VendingMachine } from "../VendingMachine"

export interface MachineState {
    insertCoin(coin: Coin): void
    selectItem(code: number): void
    dispenseItem(): void
}

export class ProductSelectionState implements MachineState {
    private vendingMachine: VendingMachine
    constructor(vendingMachine: VendingMachine) {
        this.vendingMachine = vendingMachine
    }
    insertCoin(coin: Coin): void {
        console.log("Please select the coin first..")
    }
    selectItem(code: number): void {
        if (!this.vendingMachine.getInventory().checkItemAvailability(code)) {
            console.log(`item with ${code} is not available..`)
        }
        console.log(`item with ${code} is selected..`)
        this.vendingMachine.setSelectedItemCode(code)
        this.vendingMachine.setState(new InsertCoinState(this.vendingMachine))
    }
    dispenseItem(): void {
        console.log("not allowed..Please select the coin first..")
    }
}


export class InsertCoinState implements MachineState {
    private vendingMachine: VendingMachine
    constructor(vendingMachine: VendingMachine) {
        this.vendingMachine = vendingMachine
    }
    insertCoin(coin: Coin): void {
        this.vendingMachine.setBalance(coin.denomination)
        console.log(`coin of rupee ${coin.denomination} is added, total inserted amount is ${this.vendingMachine.balance} rupees \n`)
        const selectedItemCode = this.vendingMachine.selectedItemCode
        if (!selectedItemCode) {
            console.log("no item found...")
            return
        }
        const [_, item] = this.vendingMachine.inventory.productMap.get(selectedItemCode) ?? []
        if (!item) {
            console.log("no item found...")
            return
        }
        if (item?.price <= this.vendingMachine.balance) {
            this.vendingMachine.balance -= item.price
            console.log(`you have added sufficient money, your remaining balance is : ${this.vendingMachine.balance}`)
            console.log("Now you can dispense the item.. \n")
            this.vendingMachine.setState(new HasMoneyState(this.vendingMachine))
        }
        else {
            console.log(`${item?.price - this.vendingMachine.balance} rupees more required`)
        }
        // if()
    }
    selectItem(code: number): void {
        console.log("Item is already selected.")

    }
    dispenseItem(): void {
        console.log("enter succiecient amount.")
    }
}


export class HasMoneyState implements MachineState {
    private vendingMachine: VendingMachine
    constructor(vendingMachine: VendingMachine) {
        this.vendingMachine = vendingMachine
    }
    insertCoin(coin: Coin): void {
        console.log("already have enough money")
    }
    selectItem(code: number): void {
        console.log("Item is already selected.")
    }
    dispenseItem(): void {
        console.log("Thanks for shopping with us")
        this.vendingMachine.inventory.reduceItem(this.vendingMachine.selectedItemCode ?? -1, 1)
        this.vendingMachine.selectedItemCode = undefined
        this.vendingMachine.balance = 0;
        this.vendingMachine.setState(new ProductSelectionState(this.vendingMachine))
    }
}
