const orders = [
    { id: 101, customer: "Aaksh", city: "Kolkata", amount: 1200, status: "delivered" },
    { id: 102, customer: "Priya", city: "Bengaluru", amount: 850, status: "pending" },
    { id: 103, customer: "Rohan", city: "Kolkata", amount: 2400, status: "delivered" },
    { id: 104, customer: "Sneha", city: "Pune", amount: 600, status: "cancelled" },
    { id: 105, customer: "Vikram", city: "Bangaluru", amount: 1750, status: "delivered" },
];

// 1. Filter only "delivered" orders
function getDeliveredOrders(orderList) {
    return orderList.filter((order) => order.status === "delivered");
}

// 2. Return an array of formatted strings: "Order #101 by Aaksh - $1200"
function formatOrderSummeries(orderList) {
    return orderList.map((order) => `Order #${order.id} by ${order.customer} - $${order.amount}`);
}

// 3. Calculate total revenue from "delivered" orders only
function calculateDeliveredRevenue(orderList) {
    return orderList
        .filter((order) => order.status === "delivered")
        .reduce((sum, order) => sum + order.amount, 0);
}

// 4. Find the specific order with id === 103
function findOrderById(orderList, id) {
    return orderList.find((order) => order.id === id);
}

// 5. Group total order count by city -> { Kolkata: 2, Bengaluru: 2, Pune: 1}
function countOrderByCity(orderList) {
    return orderList.reduce((acc, order) => {
        acc[order.city] = (acc[order.city] || 0) + 1;
        return acc;
    }, {});
}

console.log("1. Delivered:", getDeliveredOrders(orders));
console.log("2. Summaries:", formatOrderSummeries(orders));
console.log("3. Total Revenue:", calculateDeliveredRevenue(orders));
console.log("4. Found Order:", findOrderById(orders, 103));
console.log("5. City Counts:", countOrderByCity(orders));