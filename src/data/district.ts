import { localized } from "../translations/discovery.ts";

export const districtResource = {
  id: "resident:district",
  name: localized("Find My District", "Encuentre su distrito", "查找我的选区", "Tìm khu vực của tôi", "내 선거구 찾기", "Encontre seu distrito"),
  description: localized(
    "Use the official City's map to check your Council district and representative. Enter your address on that official site, not in this app.",
    "Use el mapa oficial para consultar su distrito y representante. Ingrese su dirección en el sitio oficial, no en esta aplicación.",
    "使用市政府官方地图查询您的选区和代表。请在官方网站输入地址，而非此应用。",
    "Dùng bản đồ chính thức để tra khu vực và đại diện. Nhập địa chỉ trên trang chính thức, không trong ứng dụng này.",
    "시 공식 지도에서 선거구와 의원을 확인하세요. 주소는 이 앱이 아닌 공식 사이트에 입력하세요.",
    "Use o mapa oficial para consultar seu distrito e representante. Digite o endereço no site oficial, não neste aplicativo.",
  ),
  sourceUrl: "https://www.mableton.gov/1247/Find-My-District",
  checkedAt: "2026-10-29",
};
