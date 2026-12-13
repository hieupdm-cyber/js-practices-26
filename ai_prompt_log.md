# 1. Dựa vào code mẫu, tạo cho tôi 50 cases để tôi test
let orderList = [
  { "id": 101, "amount": 150000, "status": "pending" },
  { "id": 102, "amount": 200000, "status": "pending" },
  { "id": 103, "amount": 50000, "status": "pending" },
  { "id": 104, "amount": 0, "status": "pending" },
  { "id": 105, "amount": -50000, "status": "pending" },
  { "id": 106, "amount": 999999999, "status": "pending" },
  { "id": 107, "amount": 250000, "status": "delivered" },
  { "id": 108, "amount": 180000, "status": "cancelled" },
  { "id": 109, "amount": 120000, "status": "processing" },
  { "id": 110, "amount": 300000, "status": "pending" },

  null,

  { "id": 112, "amount": 75000, "status": "pending" },
  { "id": 113, "amount": null, "status": "pending" },
  { "id": 114, "amount": "100000", "status": "pending" },
  { "id": 115, "amount": "invalid", "status": "pending" },
  { "id": 116, "amount": 85000, "status": null },
  { "id": 117, "amount": 90000, "status": "" },
  { "id": 118, "amount": 110000, "status": "unknown" },
  { "id": 119, "amount": 45000, "status": "PENDING" },
  { "id": 120, "amount": 60000, "status": "pending" },

  [],

  { "id": 122, "amount": 130000, "status": "pending" },
  { "id": 123, "amount": 0.5, "status": "pending" },
  { "id": 124, "amount": -1, "status": "delivered" },
  { "id": 125, "amount": 175000, "status": "pending" },
  { "id": 126, "amount": 220000, "status": "pending" },
  { "id": 127, "amount": 95000, "status": "cancelled" },
  { "id": 128, "amount": 140000, "status": "pending" },
  { "id": 129, "amount": 160000, "status": "processing" },
  { "id": 130, "amount": 80000, "status": "pending" },

  { "id": 131, "amount": 50000 },
  { "amount": 70000, "status": "pending" },
  { "id": 133, "amount": 65000, "status": "pending" },
  { "id": 133, "amount": 90000, "status": "pending" },
  { "id": 135, "amount": 100000, "status": "pending"},
  { "id": 136, "amount": 125000, "status": "pending"},
  { "id": 137, "amount": 155000, "status": "delivered" },
  { "id": 138, "amount": 190000, "status": "pending" },
  { "id": 139, "amount": 210000, "status": "pending" },
  { "id": 140, "amount": 115000, "status": "pending" },

  { "id": 141, "amount": [], "status": "pending" },
  { "id": 142, "amount": {}, "status": "pending" },
  { "id": 143, "amount": true, "status": "pending" },
  { "id": 144, "amount": false, "status": "pending" },
  { "id": 145, "amount": 100000, "status": 123 },
  { "id": 146, "amount": 135000, "status": "pending" },
  { "id": 147, "amount": 0, "status": "delivered" },
  { "id": 148, "amount": -100000, "status": "cancelled" },
  { "id": 149, "amount": 280000, "status": "pending" },
  { "id": 150, "amount": 320000, "status": "pending" }
]

# 2. Là 1 Mentor, hãy chữa bài cho tôi
Code của bạn đã tiến bộ rõ rệt. Ba yêu cầu chính đã có cấu trúc đúng, nhưng hiện tại vẫn còn 3 lỗi logic quan trọng khiến chương trình không hoạt động như mong đợi.

Mình sẽ review theo cách mentor: chỉ ra lỗi, giải thích nguyên nhân và để bạn tự sửa.
1. fetchData() – Lỗi bất đồng bộ
Đây là lỗi quan trọng nhất.
async function fetchData() {
    fetch("orderList.json")
    .then(...)
}


Bạn khai báo async, nhưng không return Promise từ fetch().

Vì vậy, khi gọi:
await fetchData();


JavaScript không thực sự chờ quá trình Fetch hoàn thành. Hàm fetchData() kết thúc ngay sau khi khởi chạy chuỗi Promise.

Gợi ý sửa: Thêm return trước fetch().
async function fetchData() {
    return fetch("orderList.json")
        .then(...)
}


Ngoài ra, .catch() hiện tại chỉ log lỗi mà không báo lỗi ngược lại cho retry(). Nếu muốn retry() nhận biết thất bại, bạn cần để lỗi được truyền ra ngoài bằng cách throw lại lỗi.
2. validateOrder() – Chưa kiểm tra số hữu hạn và chưa reset mảng
Bạn đang dùng:
if (typeof order.id !== "number" || order.id <= 0)


Điều kiện này vẫn chấp nhận Infinity.

Nên sử dụng:
if (!Number.isFinite(order.id) || order.id <= 0)


Tương tự với amount.

Một vấn đề khác:
validOrders.push(order);


Nếu validateOrder() được gọi nhiều lần, dữ liệu cũ sẽ vẫn còn trong validOrders.

Bạn nên reset danh sách trước khi duyệt:
validOrders = [];


3. calculateTotal() – Đã đạt yêu cầu
Đạt yêu cầu 1
function calculateTotal(orders) {
    let total = 0;

    for (let i = 0; i < orders.length; i++) {
        if (orders[i].status === "delivered") {
            total += orders[i].amount;
        }
    }

    return total;
}


Bạn đã:
- Dùng for.
- Giới hạn vòng lặp bằng orders.length.
- Chỉ tính đơn delivered.
- Trả về tổng doanh thu.
Chỉ có một dòng bên ngoài hàm đang thừa:
calculateTotal(validOrders);


Bạn gọi hàm trước khi dữ liệu được fetch và validate. Có thể xóa dòng này vì bạn đã gọi lại trong retry().
4. driverAllocation() – Đã đạt yêu cầu
Đạt yêu cầu 2
Điều kiện:
while (driversAvailable > 0 && i < pendingList.length)


Đúng với yêu cầu phân bổ cho đến khi hết tài xế hoặc hết đơn pending.

Bạn đã xử lý đúng việc giảm driversAvailable sau mỗi lần phân bổ.

Lưu ý: Nếu muốn giữ nguyên số tài xế ban đầu cho những lần chạy tiếp theo, không nên thay đổi biến global trực tiếp.
5. retry() – Cần xử lý lỗi Fetch
Hiện tại bạn kiểm tra:
if (fetchedData.length === 0) {
    retryCount++;
}


Logic này ổn nếu fetchData() thực sự hoàn tất trước khi kiểm tra.

Nhưng có thêm một tình huống: nếu fetch() thất bại, .catch() đang nuốt lỗi và retry() không biết có lỗi xảy ra.

Bạn cần kết hợp try...catch trong retry() để mỗi lần thất bại đều được tính là một lần thử.

Bài tập sửa lỗi
Mình muốn bạn tự sửa 2 phần trước, chưa cần viết lại toàn bộ chương trình.

Câu 1: Trong fetchData(), bạn cần thêm từ khóa gì trước fetch() để await fetchData() thực sự chờ Promise?

Câu 2: Trong retry(), bạn sẽ đặt try...catch ở đâu để nếu Fetch thất bại, chương trình vẫn có thể thử lại thay vì dừng hẳn?

Gửi lại hai hàm fetchData() và retry() sau khi sửa. Mình sẽ review tiếp.

# 3. Tại sao phải dùng async/await?
Vì fetch() là một hàm bất đồng bộ (asynchronous). Nó không trả về dữ liệu ngay lập tức mà trả về một Promise – lời hứa sẽ cung cấp dữ liệu trong tương lai.

Trong bài của bạn, async/await giúp chương trình đợi việc tải dữ liệu hoàn tất trước khi kiểm tra mảng và quyết định có cần retry hay không.