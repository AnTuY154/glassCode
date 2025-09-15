"use client";

import Link from "next/link";

interface Brand {
  name: string;
  path: string;
}

const brands: Brand[] = [
  { name: "Chopard", path: "Chopard" },
  { name: "Chrome Hearts", path: "Chrome Hearts" },
  { name: "Crystal", path: "Crystal" },
  { name: "Gentle Monster", path: "Gentle Monster" },
  { name: "Kính Bóng đá", path: "Kính Bóng đá" },
  { name: "Kính lão", path: "Kính lão" },
  { name: "Kính thể thao", path: "Kính thể thao" },
  { name: "Parim", path: "Parim" },
  { name: "Soufiae", path: "Soufiae" },
  { name: "Tommy", path: "Tommy" },
];

// Hardcode tên file ảnh cho từng model (cập nhật theo thực tế thư mục)
// Ví dụ:
export const modelImages: Record<string, Record<string, string[]>> = {
  Parim: {
    K2003: [
      "2743d084414ffa11a35e29.jpg",
      "551758d0c91b72452b0a25.jpg",
      "703aabfd3a368168d82728.jpg",
      "953d63faf231496f102027.jpg",
      "ba3db2fa2331986fc12026.jpg",
      "cf093bceaa05115b481430.jpg",
    ],
    K2004: [
      "1a514391d25a6904304b16.jpg",
      "6e4af28a6341d81f815019.jpg",
      "bb6d70abe1605a3e037118.jpg",
      "bbd8e51874d3cf8d96c215.jpg",
      "c084064297892cd7759817.jpg",
    ],
    K3008: [
      "1003c6c4570fec51b51e34.jpg",
      "127b4ebbdf70642e3d6135.jpg",
      "4b0f8bc81a03a15df81232.jpg",
      "7a498f8e1e45a51bfc5431.jpg",
      "ed1b3adcab171049490633.jpg",
    ],
    K3010: [
      "338cee4b7f80c4de9d9122.jpg",
      "41ce910900c2bb9ce2d321.jpg",
      "54208ae71b2ca072f93d23.jpg",
      "a362ada53c6e8730de7f24.jpg",
      "dfc6b50724cc9f92c6dd20.jpg",
      "HEIC/",
      "IMG_4244.DNG",
      "IMG_4245.DNG",
      "IMG_4254.DNG",
    ],
  },
  Older: {
    "0b267876c52a7e74273b87.jpg": ["0b267876c52a7e74273b87.jpg"],
    "33ec1020aa7c1122486d93.jpg": ["33ec1020aa7c1122486d93.jpg"],
    "3e2b97e62dba96e4cfab92.jpg": ["3e2b97e62dba96e4cfab92.jpg"],
    "634c171caa40111e485190.jpg": ["634c171caa40111e485190.jpg"],
    "88b47ae7c7bb7ce525aa91.jpg": ["88b47ae7c7bb7ce525aa91.jpg"],
    "8b90c546781ac3449a0b81.jpg": ["8b90c546781ac3449a0b81.jpg"],
    "a16a16baabe610b849f786.jpg": ["a16a16baabe610b849f786.jpg"],
    "a4a15f6de5315e6f072095.jpg": ["a4a15f6de5315e6f072095.jpg"],
    "aae4d8b465e8deb687f989.jpg": ["aae4d8b465e8deb687f989.jpg"],
    "b38879dfc4837fdd269288.jpg": ["b38879dfc4837fdd269288.jpg"],
    "be0859dfe4835fdd069284.jpg": ["be0859dfe4835fdd069284.jpg"],
    "c1a538698235396b602496.jpg": ["c1a538698235396b602496.jpg"],
    "c257d48069dcd2828bcd83.jpg": ["c257d48069dcd2828bcd83.jpg"],
    "e079a9af14f3afadf6e282.jpg": ["e079a9af14f3afadf6e282.jpg"],
    "e1a9c3657939c2679b2894.jpg": ["e1a9c3657939c2679b2894.jpg"],
    "ff4a0e9db3c1089f51d085.jpg": ["ff4a0e9db3c1089f51d085.jpg"],
  },
  Soccer: {
    "002c4fa7f0fb4ba512ea73.jpg": ["002c4fa7f0fb4ba512ea73.jpg"],
    "2f3fb9b606eabdb4e4fb67.jpg": ["2f3fb9b606eabdb4e4fb67.jpg"],
    "33ef1a66a53a1e64472b74.jpg": ["33ef1a66a53a1e64472b74.jpg"],
    "3479cdf272aec9f090bf71.jpg": ["3479cdf272aec9f090bf71.jpg"],
    "3bf9c5727a2ec170983f72.jpg": ["3bf9c5727a2ec170983f72.jpg"],
    "5de0f76b4837f369aa2668.jpg": ["5de0f76b4837f369aa2668.jpg"],
    "74dedb556409df57861870.jpg": ["74dedb556409df57861870.jpg"],
    "9513b19a0ec6b598ecd766.jpg": ["9513b19a0ec6b598ecd766.jpg"],
    "babc4e37f16b4a35137a69.jpg": ["babc4e37f16b4a35137a69.jpg"],
  },
  Spot: {
    // Thư mục Spot có thể có các thư mục con như OKLEY, nhưng không có file ảnh trực tiếp
    // Nếu có file ảnh trực tiếp, thêm vào đây tương tự
  },
  Soufiae: {
    LY32: [
      "2117890ce60b5d55041a122.jpg",
      "536c69730674bd2ae465123.jpg",
      "5b1d22294d2ef670af3f119.jpg",
      "783a39345633ed6db422121.jpg",
      "87667f511056ab08f247120.jpg",
    ],
    S16690: [
      "72cc3c065301e85fb110114.jpg",
      "c038cfcfa0c81b9642d9113.jpg",
      "e73c62db0ddcb682efcd112.jpg",
    ],
    S20213: [
      "33fbcddba2dc198240cd116.jpg",
      "4b905cb833bf88e1d1ae115.jpg",
      "9c37e1188e1f35416c0e117.jpg",
      "d5b8d49cbb9b00c5598a118.jpg",
      "IMG_4124.HEIC",
      "IMG_4125.HEIC",
      "IMG_4126.HEIC",
      "IMG_4128.HEIC",
    ],
    S7208: [
      "27fd954dfa4a4114185b107.jpg",
      "293393b0fcb747e91ea6111.jpg",
      "84dd766a196da233fb7c108.jpg",
      "87239aa3f5a44efa17b5110.jpg",
      "c662e6e889ef32b16bfe109.jpg",
      "IMG_4109.HEIC",
      "IMG_4110.HEIC",
      "IMG_4111.HEIC",
      "IMG_4132.HEIC",
    ],
    S7264: [
      "052c3e965191eacfb380106.jpg",
      "IMG_4119.HEIC",
      "IMG_4121.HEIC",
      "IMG_4122.HEIC",
    ],
  },
  Chopard: {
    VCH356S: [
      "3725ed2d94e72fb976f640.jpg",
      "433c2b3752fde9a3b0ec43.jpg",
      "b1d4d9d8a0121b4c420342.jpg",
      "b8ae00be7974c22a9b6541.jpg",
    ],
    VCHS767: [
      "5b3421a4596ee230bb7f37.jpg",
      "718a9117e9dd52830bcc36.jpg",
      "8eac2c3154fbefa5b6ea38.jpg",
      "a44428d6501ceb42b20d39.jpg",
    ],
  },
  Tommy: {
    TH1888: [
      "164d9fc8f6024d5c14134.jpg",
      "844138c5510fea51b31e3.jpg",
      "c966b6e2df2864763d392.jpg",
      "f9fd737a1ab0a1eef8a11.jpg",
    ],
    TH1959: [
      "5279d3fdba370169582612.jpg",
      "880739835049eb17b25814.jpg",
      "af5225d74c1df743ae0c11.jpg",
      "c98b780c11c6aa98f3d713.jpg",
      "d85c5fd836128d4cd40310.jpg",
      "dff27b7612bca9e2f0ad9.jpg",
    ],
    TH2003: [
      "363fffb896722d2c74635.jpg",
      "486934ed5d27e679bf368.jpg",
      "8406e182884833166a596.jpg",
      "fe6042e72b2d9073c93c7.jpg",
    ],
  },
  "Chrome Hearts": {
    "2063": ["69263298f7d44c8a15c544.jpg"],
    "3103": ["611db5997fd5c48b9dc4383.jpg"],
    "3109": ["fc049fb755fbeea5b7ea366.jpg"],
    "3611": ["c8893e34fb784026196945.jpg"],
    "5185": [
      "009ebaf77fbbc4e59daa76.jpg",
      "908457ef92a329fd70b274.jpg",
      "e2cc025fc7137c4d250258.jpg",
      "e4ea1b78de34656a3c2559.jpg",
      "f1837c0ab94602185b5754.jpg",
    ],
    "5190": ["17cfc7bc02f0b9aee0e180.jpg", "f7fed49211deaa80f3cf79.jpg"],
    "5192": [
      "3fa54a368f7a34246d6b57.jpg",
      "508a66eaa3a618f841b771.jpg",
      "c91afe843bc88096d9d967.jpg",
      "d8ee007bc5377e69272663.jpg",
    ],
    "5202": ["68b3cb350179ba27e368381.jpg"],
    "5223": ["d97bbd147858c3069a4977.jpg"],
    "5404": [
      "14e5ad646828d3768a3949.jpg",
      "5508cc8d09c1b29febd048.jpg",
      "59c1d07b1537ae69f72641.jpg",
      "940d61b5a4f91fa746e843.jpg",
      "a5d3f56a30268b78d23742.jpg",
    ],
    "5506": ["4e041fb9d5f56eab37e4376.jpg"],
    "5600": [
      "60463dc5f7894cd71598378.jpg",
      "e9106eaca4e01fbe46f1377.jpg",
      "eb62ede227ae9cf0c5bf379.jpg",
    ],
    "5811": [
      "013ee25527199c47c50875.jpg",
      "033a6a54af1814464d0978.jpg",
      "670b2692e3de588001cf65.jpg",
      "ec74d9ee1ca2a7fcfeb364.jpg",
    ],
    "8083": [
      "150ee58620ca9b94c2db55.jpg",
      "5021b2a477e8ccb695f951.jpg",
      "6586ba1a7f56c4089d4769.jpg",
      "c94fb0d0759ccec2978d66.jpg",
      "f447a8256d69d6378f7870.jpg",
    ],
    "8084": [
      "1b5ab1dc7490cfce968150.jpg",
      "57a3ed2a28669338ca7753.jpg",
      "647a01f9c4b57feb26a446.jpg",
      "c0affb243e688536dc7952.jpg",
    ],
    "8087": [
      "09cca54c6f00d45e8d11380.jpg",
      "0fe7a35c6910d24e8b01372.jpg",
      "14de2260e82c53720a3d375.jpg",
      "42f747488d04365a6f15374.jpg",
    ],
    "8139": [
      "acb89310595ce202bb4d363.jpg",
      "c29bf4353e798527dc68364.jpg",
      "eee6384df201495f1010359.jpg",
    ],
    "8271": [
      "264597ec5da0e6febfb1362.jpg",
      "2c60c5d10f9db4c3ed8c368.jpg",
      "857c7acfb0830bdd5292367.jpg",
      "d290ef3b25779e29c766360.jpg",
    ],
  },
  Crystal: {
    "33361": [
      "5c2ed39a999d22c37b8c130.jpg",
      "8342e4f6aef115af4ce0128.jpg",
      "d32777923d9586cbdf84127.jpg",
    ],
    "33379": [
      "0a6058d412d3a98df0c2126.jpg",
      "51e93f5a755dce03974c125.jpg",
      "c00bd5bf9fb824e67da9124.jpg",
      "f69243270920b27eeb31129.jpg",
    ],
  },
  "Gentle Monster": {
    ALIO: [
      "2d15c09904d5bf8be6c4126.jpg",
      "3ab5457581393a676328124.jpg",
      "4b3c913a5676ed28b467174.jpg",
      "bb48662fa1631a3d4372175.jpg",
      "be36d25d1511ae4ff700177.jpg",
      "IMG_4006.HEIC",
      "IMG_4025.HEIC",
    ],
    BILLY: [
      "166dfd6b3b278079d936243.jpg",
      "80bccbc10d8db6d3ef9c286.jpg",
      "b7868ff849b4f2eaaba5285.jpg",
      "cc38d37b1537ae69f726287.jpg",
      "IMG_3972.HEIC",
      "IMG_3973.HEIC",
      "IMG_3975.HEIC",
      "IMG_4019.HEIC",
    ],
    CATO: [
      "06bcf2aa35e68eb8d7f791.jpg",
      "74bdcf5a0b16b048e907102.jpg",
      "7cc21528d364683a3175351.jpg",
      "e6b67fe4b8a803f65ab9137.jpg",
      "IMG_3990.HEIC",
      "IMG_3991.HEIC",
      "IMG_3994.HEIC",
      "IMG_4017.HEIC",
    ],
    CLOUDY: [
      "59302d4aea0651580817189.jpg",
      "6c2db5587214c94a9005187.jpg",
      "79d9aaa66dead6b48ffb190.jpg",
      "859571eeb6a20dfc54b3188.jpg",
      "IMG_4007.HEIC",
      "IMG_4009.HEIC",
      "IMG_4014.HEIC",
    ],
    DAY: [
      "0f0e2ad1ed9d56c30f8c214.jpg",
      "HEIC/",
      "IMG_4242.DNG",
      "IMG_4250.DNG",
    ],
    DEAR: [
      "9af396ef5fa3e4fdbdb2344.jpg",
      "bb14fe0a37468c18d557343.jpg",
      "c4eeb6f17fbdc4e39dac342.jpg",
      "d36ec38c05c0be9ee7d1345.jpg",
      "IMG_3905.HEIC",
      "IMG_3908.HEIC",
      "IMG_3909.HEIC",
      "IMG_3948.HEIC",
    ],
    EDDY: [
      "43ec05dec29279cc2083160.jpg",
      "4a1626cfe0835bdd0292336.jpg",
      "6a3f2deaeba650f809b7333.jpg",
      "98c6921c5450ef0eb641335.jpg",
      "IMG_3937.HEIC",
      "IMG_3939.HEIC",
      "IMG_3940.HEIC",
      "IMG_3942.HEIC",
    ],
    EVAN: [
      "0e0ddbea1da6a6f8ffb7348.jpg",
      "748ec9d10e9db5c3ec8c145.jpg",
      "86535f46980a23547a1b92.jpg",
      "d5d7ce8d09c1b29febd0143.jpg",
    ],
  },
  // Có thể bổ sung thêm các brand/model khác tương tự
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              🕶️ Glass Collection
            </h1>
            <p className="text-lg text-gray-600">
              Khám phá bộ sưu tập kính mắt cao cấp từ các thương hiệu hàng đầu
            </p>
          </div>
        </div>
      </header>

      {/* Brands Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              href={`/brand/${encodeURIComponent(brand.name)}`}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden flex flex-col items-center justify-center p-8">
                <div className="text-5xl mb-4">👓</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {brand.name}
                </h2>
                <span className="text-sm text-gray-500">Xem các mẫu kính</span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
