"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { modelImages } from "@/app/page";

export default function ModelDetailsPage() {
  const params = useParams();
  const brandName = decodeURIComponent(params.brand as string);
  const modelName = decodeURIComponent(params.model as string);

  const images =
    modelImages[brandName] && modelImages[brandName][modelName]
      ? modelImages[brandName][modelName].map(
          (file) =>
            `/Glass/${encodeURIComponent(brandName)}/${encodeURIComponent(
              modelName
            )}/${file}`
        )
      : [];

  // Kiểm tra ảnh tồn tại bằng cách lazy load, nếu lỗi thì ẩn ảnh
  // (có thể dùng onError để ẩn ảnh không tồn tại)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Breadcrumb Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-gray-700 transition-colors">
              Trang chủ
            </Link>
            <svg
              className="w-4 h-4 mx-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <Link
              href={`/brand/${encodeURIComponent(brandName)}`}
              className="hover:text-gray-700 transition-colors"
            >
              {brandName}
            </Link>
            <svg
              className="w-4 h-4 mx-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-gray-900 font-medium">{modelName}</span>
          </nav>
          {/* Page Title */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              🕶️ {brandName} {modelName}
            </h1>
          </div>
        </div>
      </header>

      {/* Images Gallery */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {images.map((src, idx) => (
            <div
              key={src}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              <div className="aspect-square relative overflow-hidden">
                <img
                  src={src}
                  alt={`${brandName} ${modelName} ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  loading={idx < 8 ? "eager" : "lazy"}
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
