# 1. Tại sao em dùng for thay vì sửa while? Sự khác nhau về tư duy là gì?
Em dùng for vì yêu cầu 1 là duyệt toàn bộ mảng đơn hàng để tính doanh thu. Số lần lặp đã xác định được dựa trên orders.length.
- for: Phù hợp khi biết trước số lần lặp, thường dùng để duyệt mảng theo chỉ số.
- while: Phù hợp khi chưa biết trước số lần lặp, tiếp tục thực hiện cho đến khi điều kiện không còn đúng.
Vì vậy, em dùng for để duyệt mảng có giới hạn rõ ràng, còn while ở yêu cầu 2 để phân bổ đơn hàng cho đến khi hết tài xế hoặc hết đơn pending.
# 2. Điều kiện dừng của do-while nằm ở đâu? Server sập luôn thì code có bị treo không?
Điều kiện dừng nằm ở phần while:
} while (fetchedData.length === 0 && retryCount < 3);


Vòng lặp tiếp tục khi dữ liệu rỗng và số lần thử vẫn nhỏ hơn 3.

Nếu server sập, mỗi lần request thất bại sẽ đi vào catch, gán fetchedData = [] và tăng retryCount. Khi đủ 3 lần thử, điều kiện không còn đúng nên vòng lặp kết thúc.

Do đó, code không bị lặp vô hạn mà dừng sau tối đa 3 lần thử. Tuy nhiên, nếu server phản hồi quá chậm hoặc không phản hồi, request có thể chờ lâu; muốn giới hạn thời gian chờ cần bổ sung cơ chế timeout.