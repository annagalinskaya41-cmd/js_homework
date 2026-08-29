var services = {
    "стрижка": "60 грн",
    "голiння": "80 грн",
    "миття голови": "100 грн"
};
services["Розбити скло"] = "200 грн";
services.price = function() {
    var total = 0;

    for (var service in services) {
        if (service !== "price" && service !== "minPrice" && service !==
        "maxPrice") {
            total +=
            parseInt(services[service]);
        }
    }
    return total;
};
console.log(services.price()); 
services.minPrice = function() {
    var min = Infinity;

    for (var service in services) {
        if (service !== "price" &&
            service !== "minPrice") {
                var price =
                parseInt(services[service]);

                if (price < min) {
                    min = price;
                }
            }
    }
    return min;
};
console.log(services.minPrice());

services.maxPrice = function() {
    var max = 0;

    for (var service in services) {
        if (service !== "price" &&
            service !== "minPrice" && service !==
            "maxPrice") {
                var price = 
                parseInt(services[service]);

                if (price > max) {
                    max = price;
                }
            }
    }
    return max;
};

console.log(services.maxPrice());