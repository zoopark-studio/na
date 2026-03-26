export interface Location {
  name: string;
  lat: number;
  lng: number;
}

export const LOCATIONS: Location[] = [
  { name: "서울", lat: 37.5665, lng: 126.978 },
  { name: "부산", lat: 35.1796, lng: 129.0756 },
  { name: "인천", lat: 37.4563, lng: 126.7052 },
  { name: "대구", lat: 35.8714, lng: 128.6014 },
  { name: "대전", lat: 36.3504, lng: 127.3845 },
  { name: "광주", lat: 35.1595, lng: 126.8526 },
  { name: "울산", lat: 35.5384, lng: 129.3114 },
  { name: "수원", lat: 37.2636, lng: 127.0286 },
  { name: "성남", lat: 37.4201, lng: 127.1265 },
  { name: "고양", lat: 37.6584, lng: 126.832 },
  { name: "용인", lat: 37.2411, lng: 127.1776 },
  { name: "창원", lat: 35.2281, lng: 128.6811 },
  { name: "청주", lat: 36.6424, lng: 127.489 },
  { name: "전주", lat: 35.8242, lng: 127.148 },
  { name: "천안", lat: 36.8151, lng: 127.1139 },
  { name: "안산", lat: 37.3219, lng: 126.8309 },
  { name: "남양주", lat: 37.636, lng: 127.2165 },
  { name: "화성", lat: 37.1995, lng: 126.8313 },
  { name: "제주", lat: 33.4996, lng: 126.5312 },
  { name: "포항", lat: 36.019, lng: 129.3435 },
  { name: "김해", lat: 35.2285, lng: 128.8894 },
  { name: "평택", lat: 36.9921, lng: 127.1128 },
  { name: "안양", lat: 37.3943, lng: 126.9568 },
  { name: "파주", lat: 37.7599, lng: 126.7802 },
  { name: "시흥", lat: 37.3801, lng: 126.8031 },
  { name: "김포", lat: 37.6153, lng: 126.7156 },
  { name: "광명", lat: 37.4786, lng: 126.8644 },
  { name: "군포", lat: 37.3616, lng: 126.935 },
  { name: "원주", lat: 37.3422, lng: 127.9202 },
  { name: "춘천", lat: 37.8813, lng: 127.7298 },
  { name: "해외", lat: 0, lng: 0 },
];

export const POPULAR_CITIES: string[] = [
  "서울",
  "부산",
  "인천",
  "대구",
  "대전",
  "광주",
  "울산",
  "수원",
];
