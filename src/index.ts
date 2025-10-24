import { Coin } from "./entities/Coin"
import { VendingMachine } from "./VendingMachine"

class Demo {
    public static run(): void {
        const vm = new VendingMachine()
        vm.addItem(1, "Coke", 20, 10)
        vm.addItem(2, "Pepsi", 30, 3)

        vm.displayInventory()

        vm.selectItem(2)
        vm.insertCoin(new Coin(20))
        vm.insertCoin(new Coin(20))
        vm.dispenseItem()
        vm.displayInventory()
    }
}

Demo.run()

console.log("fndkfndk")