let fetchedData = [];
let driversAvailable = 2;
let validOrders = [];
let totalRevenue = 0;

async function fetchData() {
    return fetch("orderList.json")
    .then((response) => {
        if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json(); 
    })
    .then((data) => {
        fetchedData = data
        console.log(data);
    })
    .catch((error) => {
        console.error("Failed to fetch JSON:", error);
    });
}

// YÊU CẦU BỔ SUNG: Check đơn đúng quy cách không?
function validateOrder(orders) {

    if (!Array.isArray(orders)) {
            return;
        }

    for (const order of orders) {

        if (!order || typeof order !== "object" || Array.isArray(order)) {
            continue;
        }

        if (!Number.isFinite(order.id) || order.id <= 0) {
            continue;
        }

        if (!Number.isFinite(order.amount) || order.amount < 0) {
            continue;
        }

        validOrders.push(order);
    }

}

// YÊU CẦU 1: Tính tổng doanh thu
// Cách 1. Không dùng loop
// function calculateTotal(orders) {
//     totalRevenue = orders.filter(order => order.status === "delivered").reduce((sum, order) => sum + order.amount, 0);
// }
// Cách 2. Dùng loop theo đúng yêu cầu đề bài
function calculateTotal(orders) {
    let total = 0;
    for (let i = 0; i < orders.length; i++) {
        if (orders[i].status === "delivered") {
            total += orders[i].amount;
        }
    }

    return total;
}

calculateTotal(validOrders);

// YÊU CẦU 2: Phân bổ đơn hàng 
function driverAllocation(orders) {
    const pendingList = orders.filter(order => order.status === "pending");
    let i = 0;
    while (driversAvailable > 0 && i < pendingList.length) {
        pendingList[i].status = "processing";
        driversAvailable -= 1;
        i++;
    }
}

driverAllocation(validOrders);

// YÊU CẦU 3: Thử lại (Retry) khi lấy mảng dữ liệu thất bại
async function retry() {
    let retryCount = 0;
    do {
        try {
            fetchedData = await fetchData();
        } catch (error) {
            console.error("Failed to fetch:", error);
            fetchedData = [];
        }

        if (fetchedData.length === 0) {
            retryCount++;
        }

    } while (fetchedData.length === 0 && retryCount < 3);

    if (fetchedData.length === 0) {
        console.error("Failed to fetch data after 3 attempts");
    }

    validateOrder(fetchedData);
    totalRevenue = calculateTotal(validOrders);
    driverAllocation(validOrders);

    console.log("Valid orders:", validOrders);
    console.log("Total revenue:", totalRevenue);
}

retry();



