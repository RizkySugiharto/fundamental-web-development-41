/*
    Disebuah supermarket terdapat banyak product dengan berbagai category, seperti food & beverage, fashion, dan electronic.
    01 - Sebutkan property apa saja yang terdapat di tiap-tiap category product
    FoodBeverage
    - name
    - price
    - discount
    - expiryDate
    - weight
    - ...

    02 - Buatkan classs untuk tiap-tiap category product tersebut
    class FoodBeverage {
        name = '';
        price = 0;
        ...

        constructor (...) {...}
    }
*/

class Product {
    name = '';
    #price = 0;
    #discount = 0;
    category = '';
    
    constructor(name, price, discount, category) {
        this.name = name;
        this.#price = price;
        this.#discount = discount;
        this.category = category;
        Object.freeze(this);
    }
    
    set price(newPrice) {
        if (newPrice <= 0) return;
        this.#price = newPrice;
    }
    
    set discount(newDiscount) {
        if (newDiscount <= 0 || newDiscount > 1) return;
        this.#discount = newDiscount;
    }
    
    get price() {
        return this.#price;
    }
    
    get discount() {
        return this.#discount;
    }
}

class FoodBeverage extends Product {
    constructor(name, price, discount, category, expiryDate, weight, calories, flavour) {
        super(name, price, discount, category);
        this.expiryDate = expiryDate;
        this.weight = weight;
        this.calories = calories;
        this.flavour = flavour;
        Object.freeze(this);
    }
}

class Fashion extends Product {
    constructor(name, price, discount, category, size, color, material, brand, gender) {
        super(name, price, discount, category);
        this.size = size;
        this.color = color;
        this.material = material;
        this.brand = brand;
        this.gender = gender;
        Object.freeze(this);
    }
}

class Electronic extends Product {
    constructor(name, price, discount, category, ) {
        super(name, price, discount, category);
        
        Object.freeze(this);
    }
}