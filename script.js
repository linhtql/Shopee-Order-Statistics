const API_URL = 'https://shopee.vn/api/v4/order/get_order_list';
const PAGE_SIZE = 20;
const PRICE_UNIT = 100000;

let offset = 0;
let hasMore = true;

const stats = {
  totalOrders: 0,
  totalPaid: 0,
  totalBeforeDiscount: 0,
  totalProducts: 0
};

async function xemBaoCaoThongKe() {
  while (hasMore) {
    const orders = await fetchOrders(offset, PAGE_SIZE);

    stats.totalOrders += orders.length;
    hasMore = orders.length >= PAGE_SIZE;

    orders.forEach(processOrder);

    offset += PAGE_SIZE;

    if (hasMore) {
      console.log(`Đã thống kê ${stats.totalOrders} đơn. Đang lấy thêm dữ liệu...`);
    }
  }

  printReport();
}

async function fetchOrders(offset, limit) {
  const res = await fetch(`${API_URL}?list_type=3&offset=${offset}&limit=${limit}`);
  const json = await res.json();
  return json?.data?.details_list || [];
}

function processOrder(order) {
  stats.totalPaid += order.info_card.final_total / PRICE_UNIT;

  order.info_card.order_list_cards.forEach(card => {
    card.product_info.item_groups.forEach(group => {
      group.items.forEach(item => {
        stats.totalProducts += item.amount;
        stats.totalBeforeDiscount += item.order_price / PRICE_UNIT;
      });
    });
  });
}

function printReport() {
  const savedMoney = stats.totalBeforeDiscount - stats.totalPaid;

  console.log("================================");
  console.log(`%c${PXGCert(stats.totalPaid)}`, "font-size:26px;");
  console.log(
    "%c(1) Số tiền bạn ĐÃ ĐỐT vào Shopee: %c" + pxgPrice(stats.totalPaid) + " vnđ",
    "font-size:20px;",
    "font-size:26px;color:orange;font-weight:700"
  );
  console.log(
    "%c(2) Tổng đơn hàng đã giao: %c" + pxgPrice(stats.totalOrders) + " đơn",
    "font-size:20px;",
    "color:green"
  );
  console.log(
    "%c(3) Số lượng sản phẩm đã đặt: %c" + pxgPrice(stats.totalProducts) + " sản phẩm",
    "font-size:20px;",
    "color:#fc0000"
  );
  console.log(
    "%c(4) Tiết kiệm nhờ mã giảm giá: %c" + pxgPrice(savedMoney) + " vnđ",
    "font-size:18px;",
    "color:green"
  );
  console.log(
    "%c💰 TỔNG TIẾT KIỆM: %c" + pxgPrice(savedMoney) + " vnđ",
    "font-size:24px;",
    "font-size:24px;color:orange;font-weight:700"
  );
  console.log("================================");
}

/* ===== Utils ===== */

function PXGCert(total) {
  if (total <= 10_000_000) return "HÊN QUÁ! BẠN CHƯA BỊ SHOPEE GÂY NGHIỆN 😍";
  if (total <= 50_000_000) return "THÔI XONG! BẠN BẮT ĐẦU NGHIỆN SHOPEE RỒI 😂";
  if (total < 80_000_000) return "ỐI GIỜI ƠI! BẠN LÀ CON NGHIỆN SHOPEE CHÍNH HIỆU 😱";
  return "XÓA APP SHOPEE THÔI! BẠN NGHIỆN SHOPEE NẶNG QUÁ RỒI 😝";
}

function pxgPrice(number, fixed = 0) {
  if (isNaN(number)) return 0;
  return number.toFixed(fixed).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

xemBaoCaoThongKe();