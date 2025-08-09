// const items = require("./fakeDb"); commented out to reconfigure to write to a file instead

const {writeData, readData} = require('./dataStore')

class Item {
  constructor(name, price){
    this.name = name;
    this.price = price;

    const items = readData(); // added to read file
    items.push(this);
    writeData(items); // added to write to file
  }

  // Find all items
  static findAll(){
    return readData();
    // return items
  }

  // Find item by name 
  static find(name) {
    const items = readData();
    const findName = items.find(n  => n.name === name);
    if(!findName) {
      throw { message: "Item not found", status: 404 }
    }
    return findName;
  }

  // Update item 
  static update(name, data) {
    const items = readData()
    const idx = items.findIndex(item => item.name === name);
    if(idx === -1) {
      throw { message: "Can't update because item was not found", status: 404 }
    }

    items[idx] = {
      name: data.name || items[idx].name,
      price: data.price !== undefined ? data.price: items[idx].price
    }
    writeData(items);
    return items[idx];

    // Below is logic for original that wrote to fakeDb.js
    // console.log("Updating item:", name, "with data:", data);
    // const lookupName = Item.find(name);
    // if(!lookupName) {
    //   throw { message: "Can't update because item was not found", status: 404 }
    // }

    // lookupName.name = data.name;
    // lookupName.price = data.price;

    // return lookupName;
  }

  // Delete item from list
  static remove(name) {
    const items = readData()
    const idx = items.findIndex(item => item.name === name);
    if(idx === -1) {
      throw { message: "Can't removed because item was not found", status: 404 }
    }

    const removed = items.splice(idx, 1);
    writeData(items);
    return removed;
  // Below is logic for original that wrote to fakeDb.js
  //   let findIdx = items.findIndex(item => item.name === name);
  //   if(findIdx === -1) {
  //     throw ({message: "Item not found", status: 404})
  //   }

  //  items.splice(findIdx, 1);
  }
}

module.exports = Item;