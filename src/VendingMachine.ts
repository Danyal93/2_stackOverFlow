import type { Coin } from "./entities/Coin.js"
import { Inventory } from "./entities/Inventory.js"
import { Item } from "./entities/Item.js"
import { ProductSelectionState, type MachineState } from "./state/MachineState.js"



/* 
State :- ProductSelectionState :- CoinInsertedState

user journey :- user come :- 
1. select product :-
2. insert money :
3. dispence product :-
        more money :- insert more money :-
4. back to initial

 */
export class VendingMachine {
    // private static INSTANCE: VendingMachine
    public inventory: Inventory
    public currentVendingMachineState: MachineState
    public balance: number
    public selectedItemCode?: number | undefined

    setSelectedItemCode(selectedItemCode: number) {
        this.selectedItemCode = selectedItemCode
    }
    getInventory(): Inventory {
        return this.inventory
    }
    setState(state: MachineState) {
        this.currentVendingMachineState = state
    }
    setBalance(denomination: number) {
        this.balance += denomination
    }
    constructor() {
        this.inventory = new Inventory()
        this.currentVendingMachineState = new ProductSelectionState(this)
        this.balance = 0
    }
    addItem(code: number, name: string, price: number, quantity: number) {
        const item = new Item(code, name, price)
        this.inventory.addItem(item, quantity)
    }
    selectItem(code: number) {
        this.currentVendingMachineState.selectItem(code)
    }
    insertCoin(coin: Coin) {
        this.currentVendingMachineState.insertCoin(coin)
    }
    dispenseItem() {
        this.currentVendingMachineState.dispenseItem()
    }
    reset() {
        this.balance = 0
        this.selectedItemCode = undefined
    }
}


setInterval(() => {
    let x = 0
}, 10 * 1000);